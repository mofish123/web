<template>
  <main class="article-module min-h-[70vh]">
    <p v-if="designPreview" class="design-preview-banner">{{ l('排版预览 · 示例内容，仅本地可见，未发布', 'Design preview · Local sample, not published') }}</p>
    <div v-if="loading" class="article-state container-custom" role="status"><LoaderCircle class="animate-spin" :size="32"/><h1>{{ l('正在准备文章', 'Loading article') }}</h1></div>
    <div v-else-if="error" role="alert" class="article-state container-custom"><BookOpen :size="40"/><h1>{{ l('暂时无法打开文章', 'Unable to open article') }}</h1><p>{{ error }}</p><button @click="load" class="btn btn-primary">{{ l('重新加载', 'Try again') }}</button></div>
    <div v-else-if="!article" class="article-state container-custom"><BookOpen :size="40"/><h1>{{ l('这篇文章还不在这里', 'Article not found') }}</h1><p>{{ l('文章可能尚未发布，或已经下架。', 'It may be unpublished or no longer available.') }}</p><router-link to="/articles" class="btn btn-primary">{{ l('浏览其他文章', 'Browse articles') }}</router-link></div>
    <ArticleReading v-else :article="article" />
  </main>
</template>
<script setup>
import { computed, ref, watch, onBeforeUnmount, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getArticle } from '../services/articleService'
import { safeUrl, articleSchema } from '../lib/articleContent'
import { BookOpen, LoaderCircle } from 'lucide-vue-next'
import ArticleReading from '../components/articles/ArticleReading.vue'
import { takeArticleBootstrap } from '../lib/articleBootstrap'
const route = useRoute(), { locale } = useI18n()
const l = (zh, en) => locale.value === 'en' ? en : zh
const article = ref(null), loading = ref(true), error = ref('')
const designPreview = computed(() => import.meta.env.DEV && route.name === 'article-design-preview')
let request = 0
function metadata() {
  if (!article.value || designPreview.value) return
  document.title = `${article.value.title} - leepm`
  document.querySelector('meta[name="robots"]')?.setAttribute('content', 'index, follow')
  document.querySelector('meta[name="googlebot"]')?.setAttribute('content', 'index, follow')
  const values = { 'description': article.value.summary, 'og:title': document.title, 'og:description': article.value.summary, 'og:type': 'article', 'twitter:title': document.title, 'twitter:description': article.value.summary }
  if (safeUrl(article.value.cover_url, true)) { values['og:image'] = article.value.cover_url; values['twitter:image'] = article.value.cover_url }
  for (const [name, value] of Object.entries(values)) document.querySelector(`meta[name="${name}"],meta[property="${name}"]`)?.setAttribute('content', value)
  let script = document.getElementById('article-schema')
  if (!script) { script = document.createElement('script'); script.id = 'article-schema'; script.type = 'application/ld+json'; document.head.append(script) }
  script.textContent = JSON.stringify(articleSchema(article.value))
}
async function load() {
  const id = ++request; loading.value = true; error.value = ''; article.value = null
  document.getElementById('article-schema')?.remove()
  if (designPreview.value) { const sample = (await import('../content/articleDesignPreview')).default; if (id === request) { article.value = sample; loading.value = false; document.title = '文章排版预览 - leepm' }; return }
  const initial = takeArticleBootstrap(route.fullPath, 'detail')
  if (initial) { article.value = initial.article; loading.value = false; nextTick(metadata); return }
  try { const result = await getArticle(route.params.slug); if (id === request) { article.value = result; metadata(); if (!result) { document.title = l('文章不存在 - leepm', 'Article not found - leepm'); document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex'); document.querySelector('meta[name="googlebot"]')?.setAttribute('content', 'noindex') } } }
  catch { if (id === request) error.value = l('文章暂时无法加载。', 'Unable to load this article.') }
  finally { if (id === request) loading.value = false }
}
watch(() => [route.name, route.params.slug], load, { immediate: true })
watch(locale, () => nextTick(metadata), { flush: 'post' })
onBeforeUnmount(() => { request++; document.getElementById('article-schema')?.remove() })
</script>
