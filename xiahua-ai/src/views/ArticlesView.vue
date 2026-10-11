<template><ArticleCatalog :items="items" :total="total" :categories="categories" :query="query" :category="category" :page="page" :loading="loading" :error="error" @search="search" @retry="load"/></template>
<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ArticleCatalog from '../components/articles/ArticleCatalog.vue'
import { listArticles, listCategories } from '../services/articleService'
import { takeArticleBootstrap } from '../lib/articleBootstrap'
const { locale } = useI18n(), route = useRoute(), router = useRouter()
const query = ref(''), category = ref(''), page = ref(1), items = ref([]), categories = ref([]), total = ref(0), loading = ref(false), error = ref('')
let request = 0
async function load() {
  const id = ++request
  query.value = String(route.query.q || '').trim().slice(0, 200); category.value = String(route.query.category || '').slice(0, 80)
  page.value = Math.max(1, Math.min(10000, parseInt(route.query.page) || 1))
  error.value = ''
  const initial = takeArticleBootstrap(route.fullPath, 'list')
  if (initial) { items.value = initial.items; total.value = initial.total; categories.value = initial.categories; loading.value = false; return }
  loading.value = true
  try {
    const [data, cats] = await Promise.all([listArticles({ search: query.value, category: category.value, page: page.value }), listCategories()])
    if (id === request) { items.value = data.items; total.value = data.total; categories.value = cats }
  } catch { if (id === request) error.value = locale.value === 'en' ? 'Could not load articles. Please retry.' : '文章加载失败，请稍后重试。' }
  finally { if (id === request) loading.value = false }
}
function search(value) { const target = { path: '/articles', query: { ...(value.trim() ? { q: value.trim() } : {}), ...(category.value ? { category: category.value } : {}) } }; if (value.trim() === query.value && page.value === 1) load(); else router.push(target) }
watch(() => route.fullPath, load, { immediate: true })
</script>
