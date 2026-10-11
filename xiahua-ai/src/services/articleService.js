import { requireSupabase } from '../lib/supabase'

const fields = 'id,slug,title,summary,cover_url,category,tags,author_name,published_at,updated_at,status'
const unwrap = ({ data, error }) => { if (error) throw error; return data }

export async function listArticles({ search = '', category = '', page = 1 } = {}) {
  return unwrap(await requireSupabase().rpc('search_articles', {
    search_term: search.trim(), category_filter: category, page_number: page, page_size: 9
  }))
}
export async function listCategories() {
  return unwrap(await requireSupabase().rpc('article_categories'))
}
export async function getArticle(slug) {
  return unwrap(await requireSupabase().from('articles').select('*').eq('status', 'published').eq('slug', slug).maybeSingle())
}
export async function isEditor() {
  return unwrap(await requireSupabase().rpc('is_article_editor')) === true
}
export async function listOwnArticles() {
  const items = []
  for (let offset = 0; ; offset += 500) {
    const batch = unwrap(await requireSupabase().from('articles').select(fields).order('updated_at', { ascending: false }).order('id').range(offset, offset + 499))
    items.push(...batch)
    if (batch.length < 500) return items
  }
}
export async function getEditableArticle(id) {
  return unwrap(await requireSupabase().from('articles').select('*').eq('id', id).single())
}
export async function saveArticle(article) {
  const { id, ...values } = article
  let query = requireSupabase().from('articles')
  query = id ? query.update(values).eq('id', id) : query.insert(values)
  return unwrap(await query.select().single())
}
export async function uploadArticleImage(file) {
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file?.type) || file.size > 5 * 1024 * 1024) {
    throw new Error('请选择小于 5 MB 的 JPG、PNG、WebP 或 GIF 图片。')
  }
  const client = requireSupabase()
  const { data: { user } } = await client.auth.getUser()
  if (!user) throw new Error('请先登录。')
  const extension = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' }[file.type]
  const path = `${user.id}/${crypto.randomUUID()}.${extension}`
  unwrap(await client.storage.from('article-images').upload(path, file))
  return client.storage.from('article-images').getPublicUrl(path).data.publicUrl
}
