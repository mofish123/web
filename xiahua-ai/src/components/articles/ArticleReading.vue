<template>
  <div class="article-reading" :class="{ 'reading-compact': compact }">
    <header class="reading-header" :class="{ 'pd-hero article-hero': !compact }">
      <div class="container-custom">
        <nav v-if="!compact" class="article-breadcrumb" :aria-label="l('面包屑导航', 'Breadcrumb')"><router-link to="/">{{ l('首页', 'Home') }}</router-link><ChevronRight :size="14"/><router-link to="/articles">{{ l('文章', 'Articles') }}</router-link><ChevronRight :size="14"/><span>{{ article.category || l('阅读', 'Read') }}</span></nav>
        <div class="reading-heading">
          <span class="article-eyebrow"><BookOpen :size="14"/>{{ article.category || l('思考与记录', 'Ideas & notes') }}</span>
          <h1>{{ article.title || l('未命名文章', 'Untitled article') }}</h1>
          <p class="reading-summary">{{ article.summary }}</p>
          <div class="reading-meta"><span class="author-initial">{{ (article.author_name || 'L').slice(0, 1).toUpperCase() }}</span><div><strong>{{ article.author_name || 'leepm' }}</strong><span>{{ article.published_at ? formatDate(article.published_at) : l('尚未发布', 'Unpublished') }}</span></div><span class="reading-time"><Clock3 :size="15"/>{{ minutes }} {{ l('分钟阅读', 'min read') }}</span></div>
        </div>
      </div>
    </header>
    <div class="container-custom reading-layout">
      <article class="reading-paper">
        <img v-if="safeUrl(article.cover_url, true)" :src="article.cover_url" :alt="article.title" class="reading-cover">
        <details v-if="headings.length" class="reading-mobile-toc"><summary>{{ l('文章目录', 'On this page') }}</summary><a v-for="heading in headings" :key="heading.id" :href="`#${heading.id}`">{{ heading.title }}</a></details>
        <div class="article-body" v-html="renderArticle(article.content)"></div>
        <footer class="reading-end"><p>{{ l('感谢阅读，愿每一次探索都有新的收获。', 'Thanks for reading. Keep exploring, keep building.') }}</p><div class="article-tag-list"><span v-for="tag in article.tags || []" :key="tag"># {{ tag }}</span></div><router-link v-if="!compact" to="/articles" class="article-text-link"><ArrowLeft :size="16"/>{{ l('返回全部文章', 'Back to all articles') }}</router-link></footer>
      </article>
      <aside v-if="!compact" class="reading-sidebar"><div class="reading-sidebar-inner"><div class="reading-toc"><h2><List :size="17"/>{{ l('文章目录', 'On this page') }}</h2><nav v-if="headings.length"><a v-for="heading in headings" :key="heading.id" :href="`#${heading.id}`" :class="{ 'toc-sub': heading.level > 2 }">{{ heading.title }}</a></nav><p v-else class="text-sm text-gray-500">{{ l('一篇值得慢慢读的记录。', 'A note to read at your own pace.') }}</p></div><div class="reading-about"><span class="article-kicker">LEEPM JOURNAL</span><h3>{{ l('在实践中，发现更多可能。', 'Discover through practice.') }}</h3><p>{{ l('记录 AI 技术、开源项目，以及从想法到产品的每一步。', 'Notes on AI, open source, and turning ideas into products.') }}</p><router-link to="/about" class="article-text-link">{{ l('认识作者', 'About the author') }}<ArrowUpRight :size="16"/></router-link></div></div></aside>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { BookOpen, ChevronRight, Clock3, List, ArrowLeft, ArrowUpRight } from 'lucide-vue-next'
import { articleHeadings, articleText, renderArticle, safeUrl } from '../../lib/articleContent'
const props = defineProps({ article: { type: Object, required: true }, compact: Boolean })
const { locale } = useI18n(), l = (zh, en) => locale.value === 'en' ? en : zh
const headings = computed(() => articleHeadings(props.article.content))
const minutes = computed(() => Math.max(1, Math.ceil(articleText(props.article.content).length / 450)))
const formatDate = value => new Date(value).toLocaleDateString(locale.value, { year: 'numeric', month: 'long', day: 'numeric' })
</script>
