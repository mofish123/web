export const emptyContent = () => ({ type: 'doc', content: [{ type: 'paragraph' }] })
export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

export function safeUrl(value, image = false) {
  if (typeof value !== 'string') return ''
  try {
    const url = new URL(value)
    return (image ? ['https:'] : ['https:', 'http:', 'mailto:']).includes(url.protocol) ? url.href : ''
  } catch { return '' }
}

// One allowlisted renderer for the browser and request-time HTML; raw HTML is never accepted.
export function renderArticle(content) {
  let count = 0
  let headingIndex = 0
  const render = (node, depth = 0) => {
    if (!node || depth > 40 || ++count > 50000) return ''
    if (node.type === 'text') {
      let text = escapeHtml(node.text)
      for (const mark of node.marks || []) {
        if (mark.type === 'bold') text = `<strong>${text}</strong>`
        if (mark.type === 'italic') text = `<em>${text}</em>`
        if (mark.type === 'strike') text = `<s>${text}</s>`
        if (mark.type === 'underline') text = `<u>${text}</u>`
        if (mark.type === 'code') text = `<code>${text}</code>`
        if (mark.type === 'link') {
          const href = safeUrl(mark.attrs?.href)
          if (href) text = `<a href="${escapeHtml(href)}" rel="noopener noreferrer">${text}</a>`
        }
      }
      return text
    }
    const children = (Array.isArray(node.content) ? node.content : []).map(child => render(child, depth + 1)).join('')
    switch (node.type) {
      case 'doc': return children
      case 'paragraph': return `<p>${children}</p>`
      case 'heading': return `<h${[2, 3, 4].includes(node.attrs?.level) ? node.attrs.level : 2} id="section-${++headingIndex}">${children}</h${[2, 3, 4].includes(node.attrs?.level) ? node.attrs.level : 2}>`
      case 'bulletList': return `<ul>${children}</ul>`
      case 'orderedList': return `<ol>${children}</ol>`
      case 'listItem': return `<li>${children}</li>`
      case 'blockquote': return `<blockquote>${children}</blockquote>`
      case 'codeBlock': return `<pre><code>${escapeHtml((node.content || []).map(n => n.text || '').join(''))}</code></pre>`
      case 'hardBreak': return '<br>'
      case 'horizontalRule': return '<hr>'
      case 'image': {
        const src = safeUrl(node.attrs?.src, true)
        return src ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(node.attrs?.alt || '')}" loading="lazy">` : ''
      }
      default: return children
    }
  }
  return render(content)
}

export function articleHeadings(content) {
  const headings = []
  const visit = node => {
    if (!node) return
    if (node.type === 'heading') headings.push({ id: `section-${headings.length + 1}`, title: articleText(node), level: node.attrs?.level || 2 })
    for (const child of node.content || []) visit(child)
  }
  visit(content)
  return headings
}

export function articleText(node) {
  if (!node) return ''
  if (node.type === 'text') return node.text || ''
  return (node.content || []).map(articleText).join(['doc', 'bulletList', 'orderedList'].includes(node.type) ? '\n' : '')
}

export function articleSchema(article) {
  return {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: article.title, description: article.summary,
    author: { '@type': 'Person', name: article.author_name },
    datePublished: article.published_at, dateModified: article.updated_at,
    mainEntityOfPage: `https://leepm.com/articles/${article.slug}`,
    ...(safeUrl(article.cover_url, true) ? { image: [safeUrl(article.cover_url, true)] } : {}),
    publisher: { '@type': 'Organization', name: 'leepm', url: 'https://leepm.com/' }
  }
}
