<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import MarkdownBody from '@/components/common/MarkdownBody.vue'
import PageBanner from '@/components/common/PageBanner.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import { getSolutionById } from '@/modules/business/services/catalog.js'

const props = defineProps({ id: { type: String, required: true } })
const item = computed(() => getSolutionById(props.id))
</script>

<template>
  <template v-if="item">
    <PageBanner :title="item.title" subtitle="SOLUTION DETAIL" :description="item.shortDescription" image="/media/business/solution-port.webp" image-alt="港口水域与装卸设施示意图片" />
    <div class="container-custom photo-credit">摄影 Geni · <a href="https://commons.wikimedia.org/wiki/File:Container_port_cranes_southampton.JPG" target="_blank" rel="noreferrer">Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> · 已调整尺寸并裁切</div>
    <ContentContainer>
      <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '解决方案', to: '/solutions' }, { label: item.title }]" />
      <section class="topic-section solution-detail">
        <p v-if="item.previewNotice" class="demo-note">{{ item.previewNotice }}</p>
        <img v-if="item.image" class="solution-image" :src="item.image" :alt="item.imageAlt" />
        <SectionTitle title="方案说明" subtitle="SOLUTION OVERVIEW" :description="item.shortDescription" />
        <div v-if="item.previewSections?.length" class="solution-sections">
          <article v-for="(section, index) in item.previewSections" :key="section.title" class="solution-section">
            <span class="solution-section__index">0{{ index + 1 }}</span>
            <div><h2>{{ section.title }}</h2><p>{{ section.text }}</p><div v-if="section.diagram" class="flow-sketch" aria-label="系统组成结构示意"><template v-for="(node, nodeIndex) in section.diagramNodes" :key="node"><i v-if="nodeIndex" aria-hidden="true">→</i><span>{{ node }}</span></template></div></div>
          </article>
        </div>
        <MarkdownBody v-if="item.htmlContent" :html="item.htmlContent" />
        <div class="detail-actions"><RouterLink class="button" to="/about#contact">联系入口</RouterLink><RouterLink class="back-link" to="/solutions">← 返回方案总览</RouterLink></div>
      </section>
    </ContentContainer>
  </template>
  <ContentContainer v-else>
    <section class="topic-section"><EmptyState title="未找到该方案" description="方案可能尚未发布或链接无效。" /><RouterLink to="/solutions">返回解决方案</RouterLink></section>
  </ContentContainer>
</template>

<style scoped>
.detail-actions{display:flex;align-items:center;flex-wrap:wrap;gap:14px;margin-top:24px}.back-link{color:var(--color-primary);font-weight:700;text-decoration:none}.back-link:hover{text-decoration:underline;text-underline-offset:4px}
.photo-credit{padding-block:7px 0;color:#71808d;text-align:right;font-size:.68rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
