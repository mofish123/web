<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import MarkdownBody from '@/components/common/MarkdownBody.vue'
import PageBanner from '@/components/common/PageBanner.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import { getInnovationById } from '@/modules/research/services/research.js'

const props = defineProps({ id: { type: String, required: true } })
const item = computed(() => getInnovationById(props.id))
</script>

<template>
  <template v-if="item">
    <PageBanner :title="item.title" subtitle="INNOVATION DETAIL" :description="item.shortDescription" image="/media/research/innovation-channel.webp" image-alt="河道货船航行示意图片" />
    <div class="container-custom photo-credit">摄影 Tvabutzku1234 · <a href="https://commons.wikimedia.org/wiki/File:Ship_Rose.jpg" target="_blank" rel="noreferrer">Wikimedia Commons</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noreferrer">CC0 1.0</a> · 已裁切并转为 WebP</div>
    <ContentContainer>
      <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '科技创新', to: '/innovation' }, { label: item.title }]" />
      <section class="topic-section innovation-detail">
        <p v-if="item.previewNotice" class="demo-note">{{ item.previewNotice }}</p>
        <img v-if="item.image" class="innovation-image" :src="item.image" :alt="item.imageAlt" />
        <SectionTitle title="研究内容" subtitle="RESEARCH OVERVIEW" :description="item.shortDescription" />
        <div v-if="item.previewSections?.length" class="research-sections">
          <article v-for="(section, index) in item.previewSections" :key="section.title" class="research-section">
            <span class="research-section__index">0{{ index + 1 }}</span>
            <div><h2>{{ section.title }}</h2><p>{{ section.text }}</p><div v-if="section.diagram" class="research-flow" aria-label="研究内容结构示意"><template v-for="(node, nodeIndex) in section.diagramNodes" :key="node"><i v-if="nodeIndex" aria-hidden="true">→</i><span>{{ node }}</span></template></div></div>
          </article>
        </div>
        <MarkdownBody v-if="item.htmlContent" :html="item.htmlContent" />
        <RouterLink class="back-link" to="/innovation">← 返回科技创新</RouterLink>
      </section>
    </ContentContainer>
  </template>
  <ContentContainer v-else>
    <section class="topic-section"><EmptyState title="未找到该内容" description="该创新内容尚未发布或链接无效。" /><RouterLink to="/innovation">返回科技创新</RouterLink></section>
  </ContentContainer>
</template>

<style scoped>
.demo-note{margin:0 0 22px;padding:12px 16px;border-left:3px solid #b18128;background:#fff8e7;color:#674d1c;font-size:.9rem;line-height:1.65}.innovation-image{width:100%;max-height:420px;aspect-ratio:16/7;object-fit:cover;margin-bottom:32px}.research-sections{margin:34px 0}.research-section{display:grid;grid-template-columns:64px minmax(0,1fr);gap:20px;padding:24px 0;border-top:1px solid #dce4ea}.research-section__index{color:#8b9aa6;font-size:1.4rem;font-weight:300}.research-section h2{margin:0;color:var(--color-primary);font-size:1.2rem}.research-section p{max-width:760px;margin:8px 0 0;color:#53616d;line-height:1.8}.research-flow{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:20px;padding:18px;background:#f1f5f8;color:#1b4362}.research-flow span{padding:10px 14px;border:1px solid #c9d7e1;background:#fff}.research-flow i{font-style:normal;color:#71899b}.back-link{display:inline-block;margin:28px 0;color:var(--color-primary);font-weight:700;text-decoration:none}.back-link:hover{text-decoration:underline;text-underline-offset:4px}@media(max-width:600px){.research-section{grid-template-columns:36px 1fr;gap:12px;padding:18px 0}.research-flow{gap:7px;padding:12px}.research-flow span{padding:8px;font-size:.84rem}}
.photo-credit{padding-block:7px 0;color:#71808d;text-align:right;font-size:.68rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
