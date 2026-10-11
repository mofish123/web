import { createRouter, createWebHistory } from 'vue-router'
import { nextTick, watch } from 'vue'
import i18n from '../i18n'

const { t } = i18n.global

const setMeta = (selector, attribute, value) => {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    const [key, name] = attribute === 'property'
      ? ['property', selector.match(/property="([^"]+)"/)?.[1]]
      : ['name', selector.match(/name="([^"]+)"/)?.[1]]
    if (name) element.setAttribute(key, name)
    document.head.appendChild(element)
  }
  element.setAttribute('content', value)
}

// 添加updateMetaInfo方法，用于动态更新路由元信息
const updateMetaInfo = (to) => {
  // 根据路由名称和当前语言获取标题和描述
  if (to.name) {
    let title = '', description = ''
    
    switch (to.name) {
      case 'home':
        title = t('home.metaTitle')
        description = t('home.metaDescription')
        break
      case 'products':
        title = `${t('nav.products')} - ${t('products.subtitle')}`
        description = t('products.description')
        break
      case 'product-detail':
        // 产品详情页，标题需要结合动态参数
        title = `${t('productDetail.overview')} - ${to.params.id}`
        description = t('products.description')
        break
      case 'projects':
        title = `${t('nav.projects')} - ${t('projects.subtitle')}`
        description = t('projects.description')
        break
      case 'articles':
      case 'article-detail':
        title = `${t('nav.articles')} - leepm`
        description = i18n.global.locale.value === 'en' ? 'AI discoveries, open-source practice, and product ideas.' : '记录 AI 探索、开源实践与产品思考。'
        break
      case 'article-admin':
        title = 'Article Studio - leepm'
        break
      case 'about':
        title = `${t('nav.about')} - ${t('about.subtitle')}`
        description = t('about.description')
        break
      case 'sitemap':
        title = `${t('sitemapPage.title')} - leepm`
        description = t('sitemapPage.description')
        break
      case 'privacy':
        title = `${t('privacy.title')}`
        break
      case 'terms':
        title = `${t('terms.title')}`
        break
      case 'not-found':
        title = t('notFound.title')
        description = t('notFound.description')
        break
      default:
        title = 'leepm'
    }
    
    nextTick(() => {
      document.title = title
      
      // 更新描述元标签
      const metaDescription = description || title
      let descriptionMeta = document.querySelector('meta[name="description"]')
      if (descriptionMeta) {
        descriptionMeta.setAttribute('content', metaDescription)
      } else {
        descriptionMeta = document.createElement('meta')
        descriptionMeta.setAttribute('name', 'description')
        descriptionMeta.setAttribute('content', metaDescription)
        document.head.appendChild(descriptionMeta)
      }

      const articlePage = to.name === 'articles' ? Math.max(1, Math.min(10000, parseInt(to.query.page) || 1)) : 1
      const canonicalUrl = `https://leepm.com${to.path === '/' ? '/' : to.path}${articlePage > 1 ? `?page=${articlePage}` : ''}`
      let canonical = document.head.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', canonicalUrl)

      setMeta('meta[property="og:title"]', 'property', title)
      setMeta('meta[property="og:description"]', 'property', metaDescription)
      setMeta('meta[property="og:url"]', 'property', canonicalUrl)
      setMeta('meta[name="twitter:title"]', 'name', title)
      setMeta('meta[name="twitter:description"]', 'name', metaDescription)
      const robots = to.name === 'article-admin' || to.name === 'not-found' || to.path.startsWith('/dev/') ? 'noindex, nofollow' : to.name === 'articles' && (to.query.q || to.query.category) ? 'noindex, follow' : 'index, follow'
      setMeta('meta[name="robots"]', 'name', robots)
      setMeta('meta[name="googlebot"]', 'name', robots)
      setMeta('meta[property="og:type"]', 'property', to.name === 'article-detail' ? 'article' : 'website')
      setMeta('meta[property="og:image"]', 'property', 'https://leepm.com/images/screenshots/homepage.png')
      setMeta('meta[name="twitter:image"]', 'name', 'https://leepm.com/images/screenshots/homepage.png')
    })
  }
}

const routes = [
  ...(import.meta.env.DEV ? [
    { path: '/dev/article-preview', name: 'article-design-preview', component: () => import('../views/ArticleDetailView.vue') },
    { path: '/dev/studio-preview', name: 'article-studio-preview', component: () => import('../views/ArticleAdminView.vue') }
  ] : []),
  { path: '/articles', name: 'articles', component: () => import('../views/ArticlesView.vue') },
  { path: '/articles/:slug', name: 'article-detail', component: () => import('../views/ArticleDetailView.vue') },
  { path: '/admin/articles', name: 'article-admin', component: () => import('../views/ArticleAdminView.vue') },
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: { 
      title: '', // Will be set dynamically by updateMetaInfo
      description: '' // Will be set dynamically by updateMetaInfo
    }
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('../views/ProductsView.vue'),
    meta: { 
      title: '', // Will be set dynamically by updateMetaInfo
      description: '' // Will be set dynamically by updateMetaInfo
    }
  },
  {
    path: '/products/:id',
    name: 'product-detail',
    component: () => import('../views/ProductDetailView.vue'),
    meta: { 
      title: '', // Will be set dynamically by updateMetaInfo
      description: '' // Will be set dynamically by updateMetaInfo
    }
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('../views/ProjectsView.vue'),
    meta: { 
      title: '', // Will be set dynamically by updateMetaInfo
      description: '' // Will be set dynamically by updateMetaInfo
    }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: { 
      title: '', // Will be set dynamically by updateMetaInfo
      description: '' // Will be set dynamically by updateMetaInfo
    }
  },
  {
    path: '/sitemap',
    name: 'sitemap',
    component: () => import('../views/SitemapView.vue'),
    meta: {
      title: '',
      description: ''
    }
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('../views/PrivacyView.vue'),
    meta: { 
      title: '', // Will be set dynamically by updateMetaInfo
      description: '' // Will be set dynamically by updateMetaInfo
    }
  },
  {
    path: '/terms',
    name: 'terms',
    component: () => import('../views/TermsView.vue'),
    meta: { 
      title: '', // Will be set dynamically by updateMetaInfo
      description: '' // Will be set dynamically by updateMetaInfo
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { 
      title: '', // Will be set dynamically by updateMetaInfo
      description: '' // Will be set dynamically by updateMetaInfo
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (to.hash) {
      return { el: to.hash, top: 96, behavior: 'smooth' }
    } else {
      return { top: 0 }
    }
  }
})

// 路由导航守卫
router.beforeEach((to, from, next) => {
  next()
})

// 路由变化后更新元数据
router.afterEach((to) => {
  document.querySelectorAll('script[data-prerender-schema]').forEach(script => script.remove())
  updateMetaInfo(to)
})

// 切换语言时路由没有变化，需要主动刷新标题和 SEO 元信息
watch(i18n.global.locale, () => {
  updateMetaInfo(router.currentRoute.value)
})

export default router
