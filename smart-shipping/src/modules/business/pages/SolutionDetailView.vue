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
import { getSolutionById } from '@/modules/business/services/catalog.js'

const props = defineProps({ id: { type: String, required: true } })
const item = computed(() => getSolutionById(props.id))
watch(item, value => setPageMeta(value ? { title: value.title, description: value.shortDescription } : { title: '未找到该方案' }), { immediate: true })
</script>

<template>
  <template v-if="item">
    <PageBanner :title="item.title" subtitle="SOLUTION DETAIL" :description="item.shortDescription" image="/media/business/solutions-banner.webp" image-alt="俯瞰一艘集装箱船在开阔海面航行并留下航迹" />
    <div class="container-custom photo-credit">示意图片 · 摄影 <a href="https://unsplash.com/photos/a-large-boat-traveling-across-a-large-body-of-water-R-0xfZt_yc8" target="_blank" rel="noreferrer">Haydn</a> / <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a> · 已裁切</div>
    <ContentContainer>
      <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '解决方案', to: '/solutions' }, { label: item.title }]" />
      <section class="topic-section solution-detail">
        <p v-if="item.previewNotice" class="demo-note">{{ item.previewNotice }}</p>
        <img v-if="item.image" class="solution-image" :src="item.image" :alt="item.imageAlt" width="1600" height="700" />
        <SectionTitle title="方案说明" subtitle="SOLUTION OVERVIEW" :description="item.shortDescription" />
        <div v-if="item.previewSections?.length" class="solution-sections">
          <article v-for="(section, index) in item.previewSections" :key="section.title" class="solution-section">
            <span class="solution-section__index" aria-hidden="true">0{{ index + 1 }}</span>
            <div><h2>{{ section.title }}</h2><p>{{ section.text }}</p><div v-if="section.diagram" class="flow-sketch" role="group" aria-label="系统组成结构示意"><template v-for="(node, nodeIndex) in section.diagramNodes" :key="node"><i v-if="nodeIndex" aria-hidden="true">→</i><span>{{ node }}</span></template></div></div>
          </article>
        </div>
        <MarkdownBody v-if="item.htmlContent" :html="item.htmlContent" />
        <div class="detail-actions"><RouterLink class="button" to="/about#contact">联系我们</RouterLink><RouterLink class="back-link" to="/solutions">← 返回方案总览</RouterLink></div>
      </section>
    </ContentContainer>
  </template>
  <template v-else>
    <PageBanner title="未找到该方案" subtitle="NOT FOUND" image="/media/business/solutions-banner.webp" image-alt="俯瞰一艘集装箱船在开阔海面航行并留下航迹" />
    <ContentContainer>
      <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '解决方案', to: '/solutions' }, { label: '未找到该方案' }]" />
      <section class="topic-section"><EmptyState title="未找到该方案" description="内容可能已调整，或链接有误。" /><RouterLink class="button not-found-link" to="/solutions">返回解决方案</RouterLink></section>
    </ContentContainer>
  </template>
</template>

<style scoped>
.demo-note{margin:0 0 22px;padding:12px 16px;border-left:3px solid #b18128;background:#fff8e7;color:#674d1c;font-size:.9rem;line-height:1.65}.solution-image{width:100%;max-height:420px;aspect-ratio:16/7;object-fit:cover;margin-bottom:32px}.solution-sections{margin:34px 0}.solution-section{display:grid;grid-template-columns:64px minmax(0,1fr);gap:20px;padding:24px 0;border-top:1px solid #dce4ea}.solution-section__index{color:#5d6873;font-size:1.4rem;font-weight:300}.solution-section h2{margin:0;color:var(--color-primary);font-size:1.2rem}.solution-section p{max-width:760px;margin:8px 0 0;color:#53616d;line-height:1.8}.flow-sketch{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:20px;padding:18px;background:#f1f5f8;color:#1b4362}.flow-sketch span{padding:10px 14px;border:1px solid #c9d7e1;background:#fff}.flow-sketch i{font-style:normal;color:#5d6873}@media(max-width:600px){.solution-section{grid-template-columns:36px 1fr;gap:12px;padding:18px 0}.flow-sketch{gap:7px;padding:12px}.flow-sketch span{padding:8px;font-size:.84rem}}
.not-found-link{margin-top:20px}
.detail-actions{display:flex;align-items:center;flex-wrap:wrap;gap:14px;margin-top:24px}.back-link{color:var(--color-primary);font-weight:700;text-decoration:none}.back-link:hover{text-decoration:underline;text-underline-offset:4px}
.photo-credit{padding-block:7px 0;color:#5d6873;text-align:right;font-size:.75rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
