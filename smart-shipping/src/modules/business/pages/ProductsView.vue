<script setup>
import { RouterLink } from 'vue-router'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentCard from '@/components/common/ContentCard.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import PageBanner from '@/components/common/PageBanner.vue'
import CategoryFilter from '@/modules/business/components/CategoryFilter.vue'
import { getCategories, getProducts } from '@/modules/business/services/catalog.js'
import { useCategoryFilter } from '@/modules/business/services/categoryFilter.js'

const products = getProducts()
const categories = getCategories()
const { selected, visible, select } = useCategoryFilter(products, categories)
const isPreviewExample = item => import.meta.env.DEV && item.id.startsWith('example-')
</script>

<template>
  <PageBanner title="产品信息" subtitle="PRODUCTS" description="浏览船舶智能化方向的产品信息。" image="/media/business/products-banner.webp" image-alt="从货船上看向海面与天空，右侧为甲板吊机" />
  <div class="container-custom photo-credit">示意图片 · 摄影 <a href="https://unsplash.com/photos/a-large-ship-on-the-water-ERbSI-9CRvQ" target="_blank" rel="noreferrer">Vladimir Oprisko</a> / <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a> · 已裁切</div>
  <ContentContainer>
    <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '产品信息' }]" />
    <section class="topic-section">
      <div class="list-heading"><div><p class="eyebrow">PRODUCT DIRECTORY</p><h2>产品目录</h2></div><p>按分类查看产品信息。</p></div>
      <CategoryFilter :categories="categories" :selected="selected" label="产品分类" @select="select" />
      <div v-if="visible.length" class="card-grid">
        <article v-for="item in visible" :key="item.id" class="preview-card">
          <span v-if="isPreviewExample(item)" class="preview-badge">{{ item.title.slice(0, 2) }}</span>
          <ContentCard :title="item.title" :description="item.shortDescription" :image="item.image" :image-alt="item.imageAlt" :to="`/products/${item.id}`" />
        </article>
      </div>
      <EmptyState v-else :title="selected === 'all' ? '产品资料整理中' : '该分类产品资料整理中'" description="相关产品介绍将陆续公布，如需了解详情，欢迎与我们联系。" />
      <RouterLink v-if="!visible.length" class="button contact-button" to="/about#contact">联系我们</RouterLink>
    </section>
  </ContentContainer>
</template>

<style scoped>
.list-heading{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:24px}.list-heading .eyebrow{margin:0 0 5px}.list-heading h2{margin:0;color:var(--color-primary);font-size:1.75rem}.list-heading>p{margin:0;color:#5d6873}.preview-card{position:relative;min-width:0}.preview-badge{position:absolute;z-index:1;top:10px;left:10px;display:inline-flex;padding:3px 8px;border:1px solid #c79433;background:#fff8e7;color:#76550d;font-size:.75rem;font-weight:700}.contact-button{margin-top:20px}@media(max-width:767px){.list-heading{display:block}.list-heading h2{font-size:1.5rem}.list-heading>p{margin-top:8px}}
.photo-credit{padding-block:7px 0;color:#5d6873;text-align:right;font-size:.75rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
