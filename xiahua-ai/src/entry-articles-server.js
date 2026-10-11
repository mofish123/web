import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createI18n } from 'vue-i18n'
import Header from './components/layout/TheHeader.vue'
import Footer from './components/layout/TheFooter.vue'
import ArticleReading from './components/articles/ArticleReading.vue'
import ArticleCatalog from './components/articles/ArticleCatalog.vue'
import zh from './locales/zh-CN/index.js'
import en from './locales/en/index.js'

// Each request owns its router and locale; no session or user data is shared.
export async function renderArticlePage(data) {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:pathMatch(.*)*', component: { render: () => null } }] })
  await router.push(data.path)
  await router.isReady()
  const app = createSSRApp({ render: () => h('div', { class: 'app' }, [h(Header), data.kind === 'detail' ? h('main', { class: 'article-module' }, [h(ArticleReading, { article: data.article })]) : data.kind === 'list' ? h(ArticleCatalog, data) : h('main', { class: 'article-module article-state container-custom' }, [h('h1', data.title), h('p', data.description), h('a', { href: '/articles', class: 'btn btn-primary' }, '返回文章列表')]), h(Footer)]) })
  app.use(router)
  app.use(createI18n({ legacy: false, locale: 'zh-CN', fallbackLocale: 'en', messages: { 'zh-CN': zh, en } }))
  return renderToString(app)
}
