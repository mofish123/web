export function takeArticleBootstrap(path, kind) {
  if (typeof document === 'undefined') return null
  const node = document.getElementById('article-bootstrap')
  if (!node) return null
  node.remove()
  try {
    const data = JSON.parse(node.textContent)
    return data.path === path && data.kind === kind ? data : null
  } catch { return null }
}
