import { site } from './site.js'

const siteName = site.companyName || site.shortName

function setTag(attribute, key, content) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

/** 更新标题、描述与 OG 信息。路由切换时自动调用；详情页可传入条目自己的标题和简介。 */
export function setPageMeta({ title = '', description = '' } = {}) {
  const fullTitle = title ? `${title} · ${siteName}` : siteName
  document.title = fullTitle
  setTag('property', 'og:title', fullTitle)
  setTag('property', 'og:site_name', siteName)
  if (description) {
    setTag('name', 'description', description)
    setTag('property', 'og:description', description)
  }
  // 取得正式域名（site.siteUrl）后才输出 canonical，避免写入预览地址。
  if (site.siteUrl) {
    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = new URL(window.location.pathname, site.siteUrl).href
  }
}
