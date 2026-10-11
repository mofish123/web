<template>
  <div class="bg-gray-50 min-h-full">
    <section class="bg-gradient-to-br from-primary-800 to-primary-600 text-white py-16 md:py-20">
      <div class="container-custom">
        <p class="text-primary-100 font-medium mb-3">leepm</p>
        <h1 class="text-white mb-4">{{ t('sitemapPage.title') }}</h1>
        <p class="max-w-2xl text-lg text-primary-100">{{ t('sitemapPage.description') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container-custom grid gap-8 lg:grid-cols-3">
        <article class="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
          <h2 class="text-2xl mb-5">{{ t('sitemapPage.mainPages') }}</h2>
          <ul class="space-y-3">
            <li v-for="page in mainPages" :key="page.path">
              <router-link :to="page.path" class="inline-flex items-center text-gray-700 hover:text-primary-600">
                <span class="mr-2 text-primary-500">→</span>{{ t(page.label) }}
              </router-link>
            </li>
          </ul>
        </article>

        <article class="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm lg:col-span-2">
          <h2 class="text-2xl mb-5">{{ t('sitemapPage.freeProducts') }}</h2>
          <div class="grid gap-4 sm:grid-cols-2">
            <router-link
              v-for="product in products"
              :key="product.id"
              :to="`/products/${product.id}`"
              class="rounded-xl border border-gray-100 bg-gray-50 p-4 transition hover:border-primary-200 hover:bg-primary-50"
            >
              <span class="block font-semibold text-gray-900">{{ product.title }}</span>
              <span class="mt-1 block text-sm leading-6 text-gray-500">{{ product.shortDescription }}</span>
            </router-link>
          </div>
        </article>

        <article class="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
          <h2 class="text-2xl mb-5">{{ t('sitemapPage.legalPages') }}</h2>
          <ul class="space-y-3">
            <li v-for="page in legalPages" :key="page.path">
              <router-link :to="page.path" class="inline-flex items-center text-gray-700 hover:text-primary-600">
                <span class="mr-2 text-primary-500">→</span>{{ t(page.label) }}
              </router-link>
            </li>
          </ul>
        </article>

        <article class="rounded-2xl border border-primary-100 bg-primary-50 p-7 lg:col-span-2">
          <h2 class="text-2xl mb-3">XML Sitemap</h2>
          <p class="mb-5 text-gray-600">{{ t('sitemapPage.xmlDescription') }}</p>
          <a href="/sitemap.xml" target="_blank" rel="noopener" class="btn btn-primary">
            {{ t('sitemapPage.viewXml') }}
          </a>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { getAllProducts } from '@/services/productService'

const { locale, t } = useI18n()

const mainPages = [
  { path: '/', label: 'nav.home' },
  { path: '/products', label: 'nav.products' },
  { path: '/articles', label: 'nav.articles' },
  { path: '/projects', label: 'nav.projects' },
  { path: '/about', label: 'nav.about' }
]

const legalPages = [
  { path: '/privacy', label: 'footer.privacyPolicy' },
  { path: '/terms', label: 'footer.termsOfService' }
]

const products = computed(() => getAllProducts(locale.value === 'en' ? 'en' : 'zh-CN'))
const structuredDataId = 'sitemap-structured-data'

const updateStructuredData = () => {
  const pages = [
    ...mainPages.map(page => ({ path: page.path, name: t(page.label) })),
    ...products.value.map(product => ({ path: `/products/${product.id}`, name: product.title })),
    ...legalPages.map(page => ({ path: page.path, name: t(page.label) }))
  ]
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: t('sitemapPage.title'),
    itemListElement: pages.map((page, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: page.name,
      url: `https://leepm.com${page.path}`
    }))
  }

  let script = document.getElementById(structuredDataId)
  if (!script) {
    script = document.createElement('script')
    script.id = structuredDataId
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(schema)
}

onMounted(updateStructuredData)
watch(locale, updateStructuredData)
onBeforeUnmount(() => document.getElementById(structuredDataId)?.remove())
</script>
