import { articleResponse } from '../../server/article-response.mjs'
import { renderArticlePage } from '../../dist-ssr/entry-articles-server.js'
import { template, sitemap } from '../../dist-ssr/runtime-assets.js'

export async function handler(event) {
  const url = new URL(event.rawUrl || `https://leepm.com${event.path}`)
  for (const [key, value] of Object.entries(event.queryStringParameters || {})) url.searchParams.set(key, value)
  return articleResponse({ url: url.href, method: event.httpMethod, template, sitemap, render: renderArticlePage })
}
