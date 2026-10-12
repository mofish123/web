<template>
  <main class="article-module journal-page">
    <header class="catalog-header pd-hero article-hero"><div class="container-custom"><div><span class="article-kicker pd-eyebrow">LEEPM JOURNAL</span><h1>{{ l('文章与记录', 'Articles & notes') }}</h1><p>{{ l('关于 AI、开源与产品，把实践中的发现写下来。', 'Ideas and discoveries from building with AI, open source and products.') }}</p></div><router-link to="/about" class="article-text-link">{{ l('认识作者', 'Meet the author') }}<ArrowUpRight :size="17"/></router-link></div></header>
    <section class="container-custom catalog-content">
      <div class="catalog-toolbar"><h2>{{ query || category ? l('筛选结果', 'Search results') : l('全部文章', 'All articles') }}<span v-if="!loading && !error">{{ total }}</span></h2><form action="/articles" method="get" class="journal-search" @submit.prevent="$emit('search', draft)"><Search :size="18"/><input v-model="draft" name="q" type="search" maxlength="200" :placeholder="l('搜索标题、摘要或正文', 'Search titles, summaries or stories')" :aria-label="l('搜索文章', 'Search articles')"/><input v-if="category" type="hidden" name="category" :value="category"/><button type="submit">{{ l('搜索', 'Search') }}</button></form></div>
      <nav class="catalog-filters" :aria-label="l('文章分类', 'Article categories')"><router-link :to="link({ category: '' })" :aria-current="!category ? 'page' : undefined" :class="{ selected: !category }">{{ l('全部', 'All') }}</router-link><router-link v-for="item in categories" :key="item.category" :to="link({ category: item.category })" :aria-current="category === item.category ? 'page' : undefined" :class="{ selected: category === item.category }">{{ item.category }}</router-link><span>{{ l('最新发布优先', 'Newest first') }}</span></nav>
      <div v-if="query || category" class="catalog-active-filters"><span>{{ l('当前筛选', 'Filters') }}：{{ [query, category].filter(Boolean).join(' · ') }}</span><router-link to="/articles">{{ l('清除筛选', 'Clear filters') }}</router-link></div>
      <div v-if="loading" class="article-state" role="status"><LoaderCircle class="animate-spin" :size="28"/><p>{{ l('正在加载文章…', 'Loading articles…') }}</p></div>
      <div v-else-if="error" class="article-state" role="alert"><BookOpen :size="36"/><h2>{{ l('文章暂时无法加载', 'Articles are unavailable') }}</h2><p>{{ error }}</p><button class="btn btn-primary" @click="$emit('retry')">{{ l('重试', 'Retry') }}</button></div>
      <div v-else-if="!items.length" class="journal-empty"><div class="journal-empty-icon"><BookOpen :size="28"/></div><h3>{{ query || category ? l('没有找到匹配文章', 'No matching articles') : l('新的思考，正在路上', 'A new chapter is on its way') }}</h3><p>{{ query || category ? l('试试更简短的关键词，或清除筛选。', 'Try a shorter keyword or clear your filters.') : l('文章发布后会出现在这里，欢迎稍后回来阅读。', 'Published stories will appear here. Come back for a read soon.') }}</p><router-link v-if="query || category" to="/articles" class="btn btn-outline">{{ l('查看全部文章', 'View all articles') }}</router-link></div>
      <div v-else class="catalog-list"><article v-for="article in items" :key="article.id" class="catalog-row"><router-link :to="`/articles/${article.slug}`" class="catalog-row-link"><div class="catalog-row-copy"><div class="catalog-row-meta"><span class="article-category">{{ article.category || l('随笔', 'Journal') }}</span><time :datetime="article.published_at">{{ date(article.published_at) }}</time></div><h2>{{ article.title }}</h2><p>{{ article.summary }}</p><div class="catalog-row-bottom"><span>{{ article.author_name }}</span><span class="article-text-link">{{ l('阅读全文', 'Read article') }}<ArrowUpRight :size="16"/></span></div></div><img v-if="safeUrl(article.cover_url, true)" :src="article.cover_url" alt="" loading="lazy" class="catalog-thumbnail"/></router-link></article></div>
      <nav v-if="total > 9" class="journal-pagination" :aria-label="l('文章分页', 'Pagination')"><router-link v-if="page > 1" :to="link({ page: page - 1 })" class="btn btn-outline">{{ l('上一页', 'Previous') }}</router-link><span>{{ page }} / {{ Math.ceil(total / 9) }}</span><router-link v-if="page * 9 < total" :to="link({ page: page + 1 })" class="btn btn-outline">{{ l('下一页', 'Next') }}</router-link></nav>
      <p class="catalog-endnote">{{ l('记录真实实践，分享有用经验。', 'Real practice. Useful lessons.') }}</p>
    </section>
  </main>
</template>
<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { BookOpen, Search, ArrowUpRight, LoaderCircle } from 'lucide-vue-next'
import { safeUrl } from '../../lib/articleContent'
const props = defineProps({ items: { type: Array, default: () => [] }, categories: { type: Array, default: () => [] }, total: { type: Number, default: 0 }, query: { type: String, default: '' }, category: { type: String, default: '' }, page: { type: Number, default: 1 }, loading: Boolean, error: String })
defineEmits(['search', 'retry'])
const { locale } = useI18n(), l = (zh, en) => locale.value === 'en' ? en : zh
const draft = ref(props.query)
watch(() => props.query, value => { draft.value = value })
const date = value => value ? new Date(value).toLocaleDateString(locale.value, { year: 'numeric', month: 'short', day: 'numeric' }) : ''
function link(overrides) {
  const values = { q: props.query, category: props.category, page: 1, ...overrides }
  const query = new URLSearchParams()
  if (values.q) query.set('q', values.q)
  if (values.category) query.set('category', values.category)
  if (values.page > 1) query.set('page', String(values.page))
  return `/articles${query.size ? `?${query}` : ''}`
}
</script>
