<script setup>
import { RouterLink } from 'vue-router'
import ContentCard from '@/components/common/ContentCard.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import PageBanner from '@/components/common/PageBanner.vue'
import CategoryFilter from '@/modules/business/components/CategoryFilter.vue'
import { getCategories, getSolutions } from '@/modules/business/services/catalog.js'
import { useCategoryFilter } from '@/modules/business/services/categoryFilter.js'

const items = getSolutions()
const categories = getCategories()
const { selected, visible, select } = useCategoryFilter(items, categories)
const isPreviewExample = item => import.meta.env.DEV && item.id.startsWith('example-')
</script>

<template>
  <PageBanner title="解决方案" subtitle="SOLUTIONS" description="船舶智能化相关的行业应用与系统方案主题。" image="/media/business/solutions-banner.webp" image-alt="俯瞰一艘集装箱船在开阔海面航行并留下航迹" />
  <div class="container-custom photo-credit">示意图片 · 摄影 <a href="https://unsplash.com/photos/a-large-boat-traveling-across-a-large-body-of-water-R-0xfZt_yc8" target="_blank" rel="noreferrer">Haydn</a> / <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a> · 已裁切</div>
  <ContentContainer>
    <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '解决方案' }]" />
    <section class="topic-section">
      <div class="lead-block"><p class="eyebrow">MARINE APPLICATIONS</p><h2>船舶应用主题</h2><p>围绕航行辅助、设备管理、船舶状态与船岸协同等需求，浏览相关方案内容。</p></div>
      <CategoryFilter :categories="categories" :selected="selected" label="方案分类" @select="select" />
      <div v-if="visible.length" class="card-grid">
        <article v-for="item in visible" :key="item.id" class="preview-card">
          <span v-if="isPreviewExample(item)" class="preview-badge">{{ item.title.slice(0, 2) }}</span>
          <ContentCard :title="item.title" :description="item.shortDescription" :image="item.image" :image-alt="item.imageAlt" :to="`/solutions/${item.id}`" />
        </article>
      </div>
      <EmptyState v-else :title="selected === 'all' ? '方案资料整理中' : '该分类方案资料整理中'" description="相关系统方案将陆续公布，如需了解详情，欢迎与我们联系。" />
      <RouterLink v-if="!visible.length" class="button contact-button" to="/about#contact">联系我们</RouterLink>
    </section>
  </ContentContainer>
</template>

<style scoped>
.lead-block{max-width:760px;margin-bottom:28px}.lead-block .eyebrow{margin:0 0 7px}.lead-block h2{margin:0;color:var(--color-primary);font-size:1.75rem}.lead-block>p:last-child{color:#596672;line-height:1.8}.contact-button{margin-top:20px}.preview-card{position:relative;min-width:0}.preview-badge{position:absolute;z-index:1;top:10px;left:10px;padding:3px 8px;border:1px solid #c79433;background:#fff8e7;color:#76550d;font-size:.75rem;font-weight:700}
@media(max-width:767px){.lead-block h2{font-size:1.5rem}}
.photo-credit{padding-block:7px 0;color:#5d6873;text-align:right;font-size:.75rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
