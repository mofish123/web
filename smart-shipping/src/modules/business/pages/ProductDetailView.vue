<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import MarkdownBody from '@/components/common/MarkdownBody.vue'
import PageBanner from '@/components/common/PageBanner.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import SpecTable from '@/components/common/SpecTable.vue'
import { getProductById } from '@/modules/business/services/catalog.js'

const props = defineProps({ id: { type: String, required: true } })
const item = computed(() => getProductById(props.id))
</script>

<template>
  <template v-if="item">
    <PageBanner :title="item.title" subtitle="PRODUCT DETAIL" :description="item.shortDescription" image="/media/business/product-vessel.webp" image-alt="船舶航行示意图片" />
    <div class="container-custom photo-credit">摄影 <a href="https://unsplash.com/photos/aerial-view-of-blue-and-white-boat-on-body-of-water-during-daytime-FPKnAO-CF6M" target="_blank" rel="noreferrer">Venti Views</a> · <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a></div>
    <ContentContainer>
      <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '产品信息', to: '/products' }, { label: item.title }]" />
      <section class="topic-section">
        <p v-if="item.previewNotice" class="demo-note">{{ item.previewNotice }}</p>
        <div class="detail-grid">
          <img v-if="item.image" :src="item.image" :alt="item.imageAlt" />
          <div class="detail-copy">
            <p class="eyebrow">{{ item.categoryLabel || '产品信息' }}</p>
            <SectionTitle :title="item.title" />
            <p>{{ item.shortDescription }}</p>
            <RouterLink class="button" to="/about#contact">联系入口</RouterLink>
          </div>
        </div>
        <section v-if="item.features?.length" class="detail-block">
          <SectionTitle :title="item.featuresHeading || '产品特点'" subtitle="OVERVIEW" />
          <ul class="feature-list"><li v-for="feature in item.features" :key="feature">{{ feature }}</li></ul>
        </section>
        <SpecTable :items="item.specifications || []" />
        <section v-if="item.useCases?.length" class="detail-block">
          <SectionTitle title="应用信息" subtitle="APPLICATION" />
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
  <ContentContainer v-else>
    <section class="topic-section"><EmptyState title="未找到该产品" description="产品可能尚未发布或链接无效。" /><RouterLink to="/products">返回产品总览</RouterLink></section>
  </ContentContainer>
</template>

<style scoped>
.demo-note{margin:0 0 22px;padding:12px 16px;border-left:3px solid #b18128;background:#fff8e7;color:#674d1c;font-size:.9rem;line-height:1.65}.detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:start;margin-bottom:32px}.detail-grid img{width:100%;aspect-ratio:16/10;object-fit:cover;background:var(--color-surface)}.detail-copy .eyebrow{margin:0 0 8px;color:#687988}.detail-copy>p:not(.eyebrow){color:#52616e;line-height:1.8}.detail-block{margin-top:34px}.feature-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:0;list-style:none}.feature-list li,.use-case-grid article{padding:16px;border:1px solid #dce4ea;background:#fff}.use-case-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.use-case-grid h3{margin:0;color:var(--color-primary);font-size:1rem}.use-case-grid p{margin:8px 0 0;color:#566572;line-height:1.7}@media(max-width:700px){.detail-grid{grid-template-columns:1fr;gap:20px}.feature-list,.use-case-grid{grid-template-columns:1fr}}
.back-link{display:inline-block;margin:28px 0;color:var(--color-primary);font-weight:700;text-decoration:none}.back-link:hover{text-decoration:underline;text-underline-offset:4px}
.photo-credit{padding-block:7px 0;color:#71808d;text-align:right;font-size:.68rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
