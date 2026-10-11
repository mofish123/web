import { createClient } from '@supabase/supabase-js'
import { articleSchema, escapeHtml, safeUrl } from '../src/lib/articleContent.js'

const site = 'https://leepm.com'
const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/
const json = value => JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')
const unwrap = ({ data, error }) => { if (error) throw error; return data }
export function publicArticleClient(env) {
  const url = env.VITE_SUPABASE_URL
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) throw new Error('Public Supabase configuration is missing')
  // Never use a service-role key or an editor session to render public pages.
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (url, options) => fetch(url, { ...options, signal: AbortSignal.timeout(12000) }) } })
}

export function renderDocument(template, data, body) {
  let html = template.replace(/<html lang="[^"]*">/, '<html lang="zh-CN">')
  const canonical = `${site}${data.canonical || data.path.split('?')[0]}`
  const title = data.title || (data.kind === 'detail' ? `${data.article.title} - leepm` : '文章与记录 - leepm')
  const description = data.description || data.article?.summary || '关于 AI、开源与产品的实践记录。'
  const values = { description, 'og:title': title, 'og:description': description, 'og:url': canonical, 'og:type': data.kind === 'detail' ? 'article' : 'website', 'twitter:title': title, 'twitter:description': description, robots: data.noindex ? 'noindex, follow' : 'index, follow', googlebot: data.noindex ? 'noindex, follow' : 'index, follow' }
  if (safeUrl(data.article?.cover_url, true)) values['og:image'] = values['twitter:image'] = data.article.cover_url
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, () => `<link rel="canonical" href="${escapeHtml(canonical)}">`)
    .replace(/<meta (name|property)="([^"]+)" content="[^"]*"\s*\/?>/g, (match, attr, name) => name in values ? `<meta ${attr}="${name}" content="${escapeHtml(values[name])}">` : match)
    .replace(/<div id="app">[\s\S]*?<\/div>/, () => `<div id="app">${body}</div>`)
  const schema = data.kind === 'detail' ? articleSchema(data.article) : data.kind === 'list' ? { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, url: canonical, hasPart: data.items.map(a => ({ '@type': 'Article', headline: a.title, url: `${site}/articles/${a.slug}` })) } : null
  return html.replace('</head>', () => `${schema ? `<script data-prerender-schema type="application/ld+json">${json(schema)}</script>` : ''}<script id="article-bootstrap" type="application/json">${json(data)}</script></head>`)
}

export async function articleResponse({ url, method = 'GET', template, sitemap, render, client, env = process.env }) {
  const headers = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Netlify-CDN-Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
  if (!['GET', 'HEAD'].includes(method)) return { statusCode: 405, headers: { ...headers, Allow: 'GET, HEAD' }, body: 'Method not allowed' }
  const request = new URL(url, site)
  const path = (request.searchParams.get('__article_path') || request.pathname).replace(/\/$/, '') || '/'
  request.searchParams.delete('__article_path')
  const fullPath = path + (request.searchParams.size ? `?${request.searchParams}` : '')
  let data, statusCode = 200
  try {
    client ||= publicArticleClient(env)
    if (path === '/sitemap.xml') {
      const articles = []
      for (let offset = 0; ; offset += 500) {
        const batch = unwrap(await client.from('articles').select('slug,updated_at').eq('status', 'published').order('id').range(offset, offset + 499))
        articles.push(...batch)
        if (batch.length < 500) break
        if (articles.length >= 49000) throw new Error('Sitemap requires sharding')
      }
      const base = sitemap.replace(/\s*<url>\s*<loc>https:\/\/leepm.com\/articles(?:\/[^<]*)?<\/loc>[\s\S]*?<\/url>/g, '')
      const entries = [{ slug: '' }, ...articles.filter(a => slugPattern.test(a.slug))].map(a => `<url><loc>${site}/articles${a.slug ? `/${escapeHtml(a.slug)}` : ''}</loc>${a.updated_at ? `<lastmod>${escapeHtml(a.updated_at)}</lastmod>` : ''}</url>`).join('')
      return { statusCode: 200, headers: { ...headers, 'Content-Type': 'application/xml; charset=utf-8' }, body: method === 'HEAD' ? '' : base.replace('</urlset>', () => `${entries}</urlset>`) }
    }
    if (path === '/articles') {
      const query = (request.searchParams.get('q') || '').trim().slice(0, 200)
      const category = (request.searchParams.get('category') || '').slice(0, 80)
      const page = Math.max(1, Math.min(10000, parseInt(request.searchParams.get('page')) || 1))
      const [result, cats] = await Promise.all([client.rpc('search_articles', { search_term: query, category_filter: category, page_number: page, page_size: 9 }), client.rpc('article_categories')])
      const list = unwrap(result)
      data = { kind: 'list', path: fullPath, query, category, page, items: list.items, total: list.total, categories: unwrap(cats), canonical: `/articles${page > 1 ? `?page=${page}` : ''}`, noindex: Boolean(query || category) }
      if (page > 1 && !list.items.length) { statusCode = 404; data.noindex = true }
    } else {
      const slug = path.startsWith('/articles/') ? path.slice('/articles/'.length) : ''
      const article = slug.length <= 120 && slugPattern.test(slug) ? unwrap(await client.from('articles').select('id,slug,title,summary,author_name,category,tags,cover_url,content,published_at,updated_at').eq('status', 'published').eq('slug', slug).maybeSingle()) : null
      if (article) data = { kind: 'detail', path: fullPath, article }
      else { statusCode = 404; data = { kind: 'missing', path: fullPath, noindex: true, title: '文章不存在 - leepm', description: '这篇文章尚未发布或已经下架。' } }
    }
  } catch {
    statusCode = 503
    headers['Retry-After'] = '30'
    data = { kind: 'error', path: fullPath, noindex: true, title: '文章暂时无法加载 - leepm', description: '内容服务暂时不可用，请稍后重试。' }
  }
  if (data.noindex) headers['X-Robots-Tag'] = 'noindex, follow'
  return { statusCode, headers, body: method === 'HEAD' ? '' : renderDocument(template, data, await render(data)) }
}
