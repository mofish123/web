<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentCard from '@/components/common/ContentCard.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import PageBanner from '@/components/common/PageBanner.vue'
import { getCategories, getProducts } from '@/modules/business/services/catalog.js'

const products = getProducts()
const categories = getCategories()
const selected = ref('all')
const visible = computed(() => selected.value === 'all' ? products : products.filter(item => item.categoryId === selected.value))
const isPreviewExample = item => import.meta.env.DEV && item.id.startsWith('example-')
</script>

<template>
  <PageBanner title="产品信息" subtitle="PRODUCTS" description="浏览船舶智能化方向的产品信息。" image="/media/business/product-vessel.webp" image-alt="船舶航行示意图片" />
  <div class="container-custom photo-credit">摄影 <a href="https://unsplash.com/photos/aerial-view-of-blue-and-white-boat-on-body-of-water-during-daytime-FPKnAO-CF6M" target="_blank" rel="noreferrer">Venti Views</a> · <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a></div>
  <ContentContainer>
    <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '产品信息' }]" />
    <section class="topic-section">
      <div class="list-heading"><div><p class="eyebrow">PRODUCT DIRECTORY</p><h2>产品目录</h2></div><p>分类入口帮助浏览相关主题。</p></div>
      <nav v-if="categories.length" class="filters" aria-label="产品分类">
        <button :aria-pressed="selected === 'all'" @click="selected = 'all'">全部</button>
        <button v-for="category in categories" :key="category.id" :aria-pressed="selected === category.id" @click="selected = category.id">{{ category.label }}</button>
      </nav>
      <div v-if="visible.length" class="card-grid">
        <article v-for="item in visible" :key="item.id" class="preview-card">
          <span v-if="isPreviewExample(item)" class="preview-badge">{{ item.title.slice(0, 2) }}</span>
          <ContentCard :title="item.title" :description="item.shortDescription" :image="item.image" :image-alt="item.imageAlt" :to="`/products/${item.id}`" />
        </article>
      </div>
      <EmptyState v-else title="产品信息暂未发布" description="可通过联系入口咨询船舶智能化相关主题。" />
      <RouterLink v-if="!visible.length" class="button contact-button" to="/about#contact">联系我们</RouterLink>
    </section>
  </ContentContainer>
</template>

<style scoped>
.list-heading{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:24px}.list-heading .eyebrow{margin:0 0 5px}.list-heading h2{margin:0;color:var(--color-primary);font-size:1.65rem}.list-heading>p{margin:0;color:#5d6873}.filters{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}.filters button{background:#fff;border:1px solid #cdd9e3;padding:8px 14px;color:#405364}.filters button[aria-pressed=true]{background:var(--color-primary);border-color:var(--color-primary);color:#fff}.preview-card{position:relative;min-width:0}.preview-badge{position:absolute;z-index:1;top:10px;left:10px;display:inline-flex;padding:3px 8px;border:1px solid #c79433;background:#fff8e7;color:#76550d;font-size:.72rem;font-weight:700}.contact-button{margin-top:20px}@media(max-width:767px){.list-heading{display:block}.list-heading>p{margin-top:8px}.filters{gap:6px}.filters button{padding:7px 10px;font-size:.86rem}}
.photo-credit{padding-block:7px 0;color:#71808d;text-align:right;font-size:.68rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
