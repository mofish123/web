<script setup>
import { computed, watch } from 'vue'
import { RouterLink } from 'vue-router'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import MarkdownBody from '@/components/common/MarkdownBody.vue'
import PageBanner from '@/components/common/PageBanner.vue'
import { setPageMeta } from '@/config/pageMeta.js'
import SectionTitle from '@/components/common/SectionTitle.vue'
import SpecTable from '@/components/common/SpecTable.vue'
import ProductGallery from '@/modules/business/components/ProductGallery.vue'
import { getCategories, getProductById } from '@/modules/business/services/catalog.js'

const props = defineProps({ id: { type: String, required: true } })
const item = computed(() => getProductById(props.id))
const categoryLabel = computed(() => getCategories().find(category => category.id === item.value?.categoryId)?.label ?? '产品信息')
watch(item, value => setPageMeta(value ? { title: value.title, description: value.shortDescription } : { title: '未找到该产品' }), { immediate: true })
</script>

<template>
  <template v-if="item">
    <PageBanner :title="item.title" subtitle="PRODUCT DETAIL" :description="item.shortDescription" image="/media/business/products-banner.webp" image-alt="从货船上看向海面与天空，右侧为甲板吊机" />
    <div class="container-custom photo-credit">示意图片 · 摄影 <a href="https://unsplash.com/photos/a-large-ship-on-the-water-ERbSI-9CRvQ" target="_blank" rel="noreferrer">Vladimir Oprisko</a> / <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a> · 已裁切</div>
    <ContentContainer>
      <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '产品信息', to: '/products' }, { label: item.title }]" />
      <section class="topic-section">
        <p v-if="item.previewNotice" class="demo-note">{{ item.previewNotice }}</p>
        <div class="detail-grid">
          <ProductGallery :image="item.image" :image-alt="item.imageAlt" :images="item.images" />
          <div class="detail-copy">
            <p class="eyebrow">{{ categoryLabel }}</p>
            <SectionTitle :title="item.title" />
            <p>{{ item.shortDescription }}</p>
            <RouterLink class="button" to="/about#contact">联系我们</RouterLink>
          </div>
        </div>
        <section v-if="item.features?.length" class="detail-block">
          <SectionTitle :title="item.featuresHeading || '产品特点'" subtitle="FEATURES" />
          <ul class="feature-list"><li v-for="feature in item.features" :key="feature">{{ feature }}</li></ul>
        </section>
        <section v-if="item.specifications?.length" class="detail-block">
          <SectionTitle title="产品参数" subtitle="SPECIFICATIONS" />
          <SpecTable :items="item.specifications" />
        </section>
        <section v-if="item.useCases?.length" class="detail-block">
          <SectionTitle title="应用场景" subtitle="APPLICATION" />
          <div class="use-case-grid">
            <article v-for="useCase in item.useCases" :key="useCase.title">
              <h3>{{ useCase.title }}</h3><p>{{ useCase.description }}</p>
            </article>
          </div>
        </section>
        <MarkdownBody v-if="item.htmlContent" :html="item.htmlContent" />
        <RouterLink class="back-link" to="/products">← 返回产品总览</RouterLink>
      </section>
    </ContentContainer>
  </template>
  <template v-else>
    <PageBanner title="未找到该产品" subtitle="NOT FOUND" image="/media/business/products-banner.webp" image-alt="从货船上看向海面与天空，右侧为甲板吊机" />
    <ContentContainer>
      <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '产品信息', to: '/products' }, { label: '未找到该产品' }]" />
      <section class="topic-section"><EmptyState title="未找到该产品" description="内容可能已调整，或链接有误。" /><RouterLink class="button not-found-link" to="/products">返回产品总览</RouterLink></section>
    </ContentContainer>
  </template>
</template>

<style scoped>
.not-found-link{margin-top:20px}
.demo-note{margin:0 0 22px;padding:12px 16px;border-left:3px solid #b18128;background:#fff8e7;color:#674d1c;font-size:.9rem;line-height:1.65}.detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:start;margin-bottom:32px}.detail-copy .eyebrow{margin:0 0 8px;color:#5d6873}.detail-copy>p:not(.eyebrow){margin:0 0 20px;color:#52616e;line-height:1.8}.detail-block{margin-block:34px}.feature-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:0;list-style:none}.feature-list li,.use-case-grid article{padding:16px;border:1px solid #dce4ea;background:#fff}.use-case-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.use-case-grid h3{margin:0;color:var(--color-primary);font-size:1rem}.use-case-grid p{margin:8px 0 0;color:#566572;line-height:1.7}@media(max-width:700px){.detail-grid{grid-template-columns:1fr;gap:20px}.feature-list,.use-case-grid{grid-template-columns:1fr}}
.back-link{display:inline-block;margin:28px 0;color:var(--color-primary);font-weight:700;text-decoration:none}.back-link:hover{text-decoration:underline;text-underline-offset:4px}
.photo-credit{padding-block:7px 0;color:#5d6873;text-align:right;font-size:.75rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
