import { articleText } from './articleContent.js'

export const createArticleSlug = () => `article-${crypto.randomUUID()}`
export function defaultArticleAuthor(user) {
  const metadata = user?.user_metadata || {}
  return String(metadata.display_name || metadata.full_name || metadata.name || 'leepm').trim().slice(0, 100) || 'leepm'
}
export function articleSummary(content) {
  return Array.from(articleText(content).replace(/\s+/g, ' ').trim()).slice(0, 160).join('')
}
export function prepareArticleForm(form, status, user) {
  const article = { ...form, title: form.title.trim(), author_name: form.author_name.trim() || defaultArticleAuthor(user), slug: form.slug.trim() || createArticleSlug(), summary: form.summary.trim() || articleSummary(form.content) }
  const errors = []
  if (!article.title) errors.push('title')
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(article.slug) || article.slug.length > 120) errors.push('slug')
  if (status === 'published' && !articleText(article.content).trim()) errors.push('content')
  return { article, errors }
}
