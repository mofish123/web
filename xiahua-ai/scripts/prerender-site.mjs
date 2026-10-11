import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { basename, join, resolve } from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

const distDir = resolve(process.argv[2] || 'dist')
const sourceIndexPath = join(distDir, 'index.html')
const productContentDir = resolve('src/content/products')
const siteUrl = 'https://leepm.com'

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[character])

const replaceMeta = (html, selectorPattern, content) => html.replace(
  selectorPattern,
  match => match.replace(/content="[^"]*"/, () => `content="${escapeHtml(content)}"`)
)

const renderPage = (baseHtml, { path, title, description, body, schema }) => {
  const canonicalUrl = `${siteUrl}${path}`
  let html = baseHtml
    .replace(/<html lang="[^"]*">/, '<html lang="zh-CN">')
    .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonicalUrl}" />`)

  html = replaceMeta(html, /<meta name="description" content="[^"]*"\s*\/?>/, description)
  html = replaceMeta(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, title)
  html = replaceMeta(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, description)
  html = replaceMeta(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, canonicalUrl)
  html = replaceMeta(html, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, title)
  html = replaceMeta(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, description)
  html = html.replace(/<div id="app">[\s\S]*?<\/div>/, () => `<div id="app">${body}</div>`)

  if (schema) {
    const json = JSON.stringify(schema).replace(/</g, '\\u003c')
    html = html.replace('</head>', () => `    <script data-prerender-schema type="application/ld+json">${json}</script>\n  </head>`)
  }

  return html
}

const writeRoute = async (baseHtml, page) => {
  const outputDir = join(distDir, page.path.replace(/^\//, ''))
  await mkdir(outputDir, { recursive: true })
  await writeFile(join(outputDir, 'index.html'), renderPage(baseHtml, page))
}

const loadProducts = async () => {
  const fileNames = (await readdir(productContentDir)).filter(fileName => fileName.endsWith('.md'))
  const products = []

  for (const fileName of fileNames) {
    const source = await readFile(join(productContentDir, fileName), 'utf8')
    const { data, content } = matter(source)
    if (!data.isFree) continue

    const localized = data.i18n?.['zh-CN'] || {}
    products.push({
      id: data.id || basename(fileName, '.md'),
      title: localized.title || data.id,
      description: localized.description || localized.shortDescription || '',
      image: data.image,
      features: (data.features || []).map(feature => typeof feature === 'string' ? feature : feature['zh-CN']).filter(Boolean),
      content
    })
  }

  return products.sort((left, right) => left.title.localeCompare(right.title, 'zh-CN'))
}

const baseHtml = await readFile(sourceIndexPath, 'utf8')
const products = await loadProducts()

const productList = products.map(product => `
  <li>
    <h2><a href="/products/${escapeHtml(product.id)}">${escapeHtml(product.title)}</a></h2>
    <p>${escapeHtml(product.description)}</p>
  </li>`).join('')

await writeRoute(baseHtml, {
  path: '/products',
  title: '免费AI产品 - leepm',
  description: '浏览小华同学AI提供的免费AI应用，包括法眼AI、证件水印、证件照、MCP Hub、代码助手与创意灵感工具。',
  body: `<main><article><h1>免费AI产品</h1><p>这里收录小华同学AI提供的免费AI应用和实用工具。</p><ul>${productList}</ul></article></main>`,
  schema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '小华同学AI免费产品',
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${siteUrl}/products/${product.id}`,
      name: product.title
    }))
  }
})

for (const product of products) {
  const features = product.features.length
    ? `<h2>核心功能</h2><ul>${product.features.map(feature => `<li>${escapeHtml(feature)}</li>`).join('')}</ul>`
    : ''
  const articleContent = marked.parse(product.content)

  await writeRoute(baseHtml, {
    path: `/products/${product.id}`,
    title: `${product.title} - leepm`,
    description: product.description,
    body: `<main><article><p><a href="/products">返回产品列表</a></p><h1>${escapeHtml(product.title)}</h1><p>${escapeHtml(product.description)}</p>${features}${articleContent}</article></main>`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.title,
      description: product.description,
      image: product.image,
      url: `${siteUrl}/products/${product.id}`,
      brand: { '@type': 'Organization', name: '小华同学AI' },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'CNY',
        availability: 'https://schema.org/InStock',
        url: `${siteUrl}/products/${product.id}`
      }
    }
  })
}

const staticPages = [
  {
    path: '/sitemap',
    title: '网站地图 - leepm',
    description: '浏览 leepm 的主要页面、免费AI产品、开源项目与站点政策。',
    body: `<main><article><h1>网站地图</h1><h2>主要页面</h2><ul><li><a href="/">首页</a></li><li><a href="/products">免费AI产品</a></li><li><a href="/projects">开源项目</a></li><li><a href="/about">关于我们</a></li></ul><h2>免费AI产品</h2><ul>${productList}</ul><h2>政策与条款</h2><ul><li><a href="/privacy">隐私政策</a></li><li><a href="/terms">服务条款</a></li></ul><p><a href="/sitemap.xml">XML 站点地图</a></p></article></main>`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'leepm 网站地图',
      itemListElement: [
        { name: '首页', path: '/' },
        { name: '免费AI产品', path: '/products' },
        ...products.map(product => ({ name: product.title, path: `/products/${product.id}` })),
        { name: '开源项目', path: '/projects' },
        { name: '关于我们', path: '/about' },
        { name: '隐私政策', path: '/privacy' },
        { name: '服务条款', path: '/terms' }
      ].map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: `${siteUrl}${item.path}`
      }))
    }
  },
  {
    path: '/projects',
    title: '开源项目 - leepm',
    description: '查看小华同学AI参与和维护的开源项目、代码仓库与技术实践。',
    body: `<main><article><h1>开源项目</h1><p>小华同学AI持续分享可复用的代码、工具和工程实践。</p><ul><li><a href="https://github.com/freeleepm/LiteMES">LiteMES</a></li><li><a href="https://github.com/freeleepm/freesign">Freesign</a></li><li><a href="https://github.com/freeleepm/mini-contract">Mini-Contract</a></li></ul></article></main>`
  },
  {
    path: '/about',
    title: '关于我们 - leepm',
    description: '了解小华同学AI的AI应用、开源技术、产品实践与联系方式。',
    body: `<main><article><h1>关于小华同学AI</h1><p>小华同学AI专注于AI应用开发、开源技术与实用工具，希望让复杂技术变得简单易用。</p><p>联系邮箱：<a href="mailto:shawn@leepm.com">shawn@leepm.com</a></p><p><a href="https://github.com/freeleepm">GitHub</a> · <a href="https://gitee.com/leepm">Gitee</a></p></article></main>`
  },
  {
    path: '/privacy',
    title: '隐私政策 - leepm',
    description: '小华同学AI隐私政策。',
    body: '<main><article><h1>隐私政策</h1><p>了解小华同学AI如何收集、使用、存储和保护用户信息。</p></article></main>'
  },
  {
    path: '/terms',
    title: '服务条款 - leepm',
    description: '小华同学AI服务条款。',
    body: '<main><article><h1>服务条款</h1><p>了解使用小华同学AI产品和内容时适用的服务条款。</p></article></main>'
  }
]

for (const page of staticPages) {
  await writeRoute(baseHtml, page)
}

console.log(`Prerendered ${products.length + staticPages.length + 1} site routes in ${distDir}`)
const noindexBase = baseHtml.replace(/(<meta name="(?:robots|googlebot)" content=")[^"]*/g, '$1noindex, nofollow')
await writeRoute(noindexBase, { path: '/admin/articles', title: '文章工作台 - leepm', description: '管理员登录', body: '<main><h1>文章工作台</h1><p>请登录编辑账号。</p></main>' })
await writeFile(join(distDir, '404.html'), renderPage(noindexBase, { path: '/404', title: '页面不存在 - leepm', description: '页面不存在。', body: '<main><h1>页面不存在</h1><a href="/articles">浏览文章</a></main>' }))
