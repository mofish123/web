<template>
  <section class="article-manager" :aria-label="l('文章管理', 'Article management')">
    <div class="manager-overview"><button v-for="tab in tabs" :key="tab.key" :class="{ selected: status === tab.key }" :aria-pressed="status === tab.key" @click="status = tab.key; page = 1"><span>{{ tab.label }}</span><strong>{{ tab.count }}</strong><small>{{ tab.key === 'published' ? l('读者可见', 'Public') : tab.key === 'draft' ? l('仅编辑可见', 'Editors only') : l('全部内容', 'All content') }}</small></button></div>
    <div class="manager-panel"><header class="manager-toolbar"><div><h2>{{ l('文章管理', 'Manage articles') }}</h2><p>{{ l('按状态整理内容，选择一篇文章继续编辑。', 'Filter by status and pick up where you left off.') }}</p></div><button class="btn btn-primary" :disabled="busy" @click="$emit('create')"><Plus :size="17"/>{{ l('写文章', 'Write an article') }}</button></header>
      <div class="manager-filterbar"><label class="manager-search"><Search :size="17"/><input v-model="query" type="search" :aria-label="l('搜索后台文章', 'Search managed articles')" :placeholder="l('搜索标题、摘要、分类或作者', 'Search title, summary, category or author')" @input="page = 1"/></label><span>{{ l('共', '') }} {{ filtered.length }} {{ l('篇 · 最近更新优先', 'articles · recently updated first') }}</span><button :disabled="busy" class="manager-refresh" @click="$emit('refresh')"><RefreshCw :size="16"/>{{ l('刷新', 'Refresh') }}</button></div>
      <div v-if="!filtered.length" class="manager-empty"><FileText :size="32"/><h3>{{ articles.length ? l('没有匹配的文章', 'No matching articles') : l('开始你的第一篇文章', 'Write your first article') }}</h3><p>{{ articles.length ? l('调整状态筛选或换个关键词。', 'Change the status or search term.') : l('先记录一个想法，随时保存草稿，准备好后再发布。', 'Capture an idea, save a draft and publish when ready.') }}</p><button v-if="articles.length" class="btn btn-outline" @click="query = ''; status = 'all'; page = 1">{{ l('清除筛选', 'Clear filters') }}</button><button v-else class="btn btn-primary" @click="$emit('create')">{{ l('新建文章', 'New article') }}</button></div>
      <table v-else class="manager-table"><thead><tr><th>{{ l('文章', 'Article') }}</th><th>{{ l('状态', 'Status') }}</th><th>{{ l('最近更新', 'Updated') }}</th><th>{{ l('操作', 'Actions') }}</th></tr></thead><tbody><tr v-for="article in visible" :key="article.id"><td><button class="manager-title" :disabled="busy" @click="$emit('edit', article.id)">{{ article.title }}</button><p>{{ article.category || l('未分类', 'Uncategorized') }} <span>·</span> {{ article.author_name }}</p></td><td><span class="manager-status" :class="article.status">{{ article.status === 'published' ? l('已发布', 'Published') : l('草稿', 'Draft') }}</span></td><td class="manager-date">{{ date(article.updated_at) }}</td><td><div class="manager-actions"><button :disabled="busy" @click="$emit('edit', article.id)"><PenLine :size="15"/>{{ l('编辑', 'Edit') }}</button><router-link v-if="article.status === 'published'" :to="preview ? '/dev/article-preview' : `/articles/${article.slug}`" target="_blank" rel="noopener">{{ l('查看', 'View') }}<ArrowUpRight :size="14"/></router-link></div></td></tr></tbody></table>
      <footer class="manager-pagination" v-if="filtered.length > size"><button :disabled="page <= 1" @click="page--">{{ l('上一页', 'Previous') }}</button><span>{{ page }} / {{ Math.ceil(filtered.length / size) }}</span><button :disabled="page * size >= filtered.length" @click="page++">{{ l('下一页', 'Next') }}</button></footer>
    </div>
    <p class="manager-note"><ShieldCheck :size="15"/>{{ l('发布后直接对外可见；保存草稿不公开。无需生成文件或同步网站。', 'Published articles are visible immediately; drafts stay private. No rebuild or sync required.') }}</p>
  </section>
</template>
<script setup>
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { Plus, Search, RefreshCw, FileText, PenLine, ArrowUpRight, ShieldCheck } from 'lucide-vue-next'
const props = defineProps({ articles: { type: Array, default: () => [] }, busy: Boolean, preview: Boolean })
defineEmits(['create', 'edit', 'refresh'])
const { locale } = useI18n(), l = (zh, en) => locale.value === 'en' ? en : zh
const query = ref(''), status = ref('all'), page = ref(1), size = 12
const tabs = computed(() => [{ key: 'all', label: l('全部文章', 'All articles'), count: props.articles.length }, { key: 'published', label: l('已发布', 'Published'), count: props.articles.filter(a => a.status === 'published').length }, { key: 'draft', label: l('草稿箱', 'Drafts'), count: props.articles.filter(a => a.status === 'draft').length }])
const filtered = computed(() => props.articles.filter(a => (status.value === 'all' || a.status === status.value) && [a.title, a.summary, a.category, a.author_name].join(' ').toLocaleLowerCase().includes(query.value.trim().toLocaleLowerCase())).sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at))))
const visible = computed(() => filtered.value.slice((page.value - 1) * size, page.value * size))
watch(() => filtered.value.length, length => { page.value = Math.min(page.value, Math.max(1, Math.ceil(length / size))) })
const date = value => value ? new Date(value).toLocaleString(locale.value, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'
</script>
