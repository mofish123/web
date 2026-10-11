-- Run once in Supabase SQL Editor. No public sign-up grants editorial access.
create extension if not exists pg_trgm with schema extensions;

create table public.article_editors (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.article_editors enable row level security;
revoke all on public.article_editors from anon, authenticated;
grant select on public.article_editors to authenticated;
create policy "Editors see own membership" on public.article_editors
  for select to authenticated using (user_id = (select auth.uid()));

create function public.is_article_editor() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.article_editors where user_id = (select auth.uid()));
$$;
revoke all on function public.is_article_editor() from public;
grant execute on function public.is_article_editor() to authenticated;

create function public.article_plain_text(document jsonb) returns text
language sql immutable strict set search_path = '' as $$
  select coalesce(string_agg(value #>> '{}', ' '), '')
  from jsonb_path_query(document, '$.** ? (@.type == "text").text') as value;
$$;

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) <= 120),
  title text not null check (length(trim(title)) between 1 and 200),
  summary text not null default '' check (length(summary) <= 500),
  cover_url text not null default '' check (cover_url = '' or cover_url ~ '^https://'),
  author_name text not null default 'shawn' check (length(trim(author_name)) between 1 and 100),
  category text not null default '' check (length(category) <= 80),
  tags text[] not null default '{}' check (cardinality(tags) <= 20),
  content jsonb not null default '{"type":"doc","content":[{"type":"paragraph"}]}'
    check (content->>'type' = 'doc' and jsonb_typeof(content->'content') = 'array' and octet_length(content::text) <= 1000000),
  content_text text generated always as (public.article_plain_text(content)) stored,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_by uuid not null default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  check (status <> 'published' or (published_at is not null and length(trim(summary)) > 0))
);
create index articles_published_date on public.articles(published_at desc) where status = 'published';
create index articles_search on public.articles using gin ((title || ' ' || summary || ' ' || content_text) extensions.gin_trgm_ops);

create function public.prepare_article() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  if TG_OP = 'UPDATE' then
    new.created_at := old.created_at;
    new.created_by := old.created_by;
    if old.published_at is not null and new.slug <> old.slug then
      raise exception '已发布文章的网址不可更改';
    end if;
    new.published_at := old.published_at;
  else
    new.created_by := auth.uid();
    new.created_at := now();
    new.published_at := null;
  end if;
  if new.status = 'published' then
    new.published_at := coalesce(new.published_at, now());
    if length(trim(public.article_plain_text(new.content))) = 0 then
      raise exception '文章正文不能为空';
    end if;
  end if;
  return new;
end;
$$;
create trigger prepare_article before insert or update on public.articles
for each row execute function public.prepare_article();

alter table public.articles enable row level security;
revoke all on public.articles from anon, authenticated;
grant select on public.articles to anon, authenticated;
grant insert, update on public.articles to authenticated;
create policy "Read published articles" on public.articles for select to anon, authenticated using (status = 'published');
create policy "Editors read all articles" on public.articles for select to authenticated using ((select public.is_article_editor()));
create policy "Editors create articles" on public.articles for insert to authenticated with check ((select public.is_article_editor()) and created_by = auth.uid());
create policy "Editors update articles" on public.articles for update to authenticated using ((select public.is_article_editor())) with check ((select public.is_article_editor()));

-- Literal substring search supports Chinese without relying on an English tokenizer.
create function public.search_articles(search_term text default '', category_filter text default '', page_number integer default 1, page_size integer default 9)
returns jsonb language plpgsql stable security invoker set search_path = '' as $$
declare result jsonb; needle text; take_count integer; skip_count integer;
begin
  needle := '%' || replace(replace(replace(left(trim(search_term), 200), '\', '\\'), '%', '\%'), '_', '\_') || '%';
  take_count := least(greatest(page_size, 1), 30);
  skip_count := (least(greatest(page_number, 1), 10000) - 1) * take_count;
  with matched as (
    select id, slug, title, summary, cover_url, category, tags, author_name, published_at, updated_at
    from public.articles where status = 'published'
    and (category_filter = '' or category = category_filter)
    and (search_term = '' or (title || ' ' || summary || ' ' || content_text) ilike needle)
  ), paged as (
    select * from matched order by published_at desc, id desc limit take_count offset skip_count
  ) select jsonb_build_object('items', coalesce((select jsonb_agg(paged) from paged), '[]'::jsonb), 'total', (select count(*) from matched)) into result;
  return result;
end;
$$;
create function public.article_categories() returns table(category text)
language sql stable security invoker set search_path = '' as $$
  select distinct category from public.articles where status = 'published' and category <> '' order by category;
$$;
revoke all on function public.search_articles(text,text,integer,integer), public.article_categories() from public;
grant execute on function public.search_articles(text,text,integer,integer), public.article_categories() to anon, authenticated;

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('article-images', 'article-images', true, 5242880, array['image/jpeg','image/png','image/webp','image/gif']);
create policy "Editors upload article images" on storage.objects for insert to authenticated
with check (bucket_id = 'article-images' and (select public.is_article_editor()) and (storage.foldername(name))[1] = auth.uid()::text);
-- Images in this public bucket are public by design; do not upload confidential draft assets.
