<script setup>
import ContentCard from '@/components/common/ContentCard.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import PageBanner from '@/components/common/PageBanner.vue'
import { getSolutions } from '@/modules/business/services/catalog.js'

const items = getSolutions()
const isPreviewExample = item => import.meta.env.DEV && item.id.startsWith('example-')
</script>

<template>
  <PageBanner title="解决方案" subtitle="SOLUTIONS" description="船舶智能化相关的行业应用与系统方案主题。" image="/media/business/solution-port.webp" image-alt="港口水域与装卸设施示意图片" />
  <div class="container-custom photo-credit">摄影 Geni · <a href="https://commons.wikimedia.org/wiki/File:Container_port_cranes_southampton.JPG" target="_blank" rel="noreferrer">Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> · 已调整尺寸并裁切</div>
  <ContentContainer>
    <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '解决方案' }]" />
    <section class="topic-section">
      <div class="lead-block"><p class="eyebrow">MARINE APPLICATIONS</p><h2>船舶应用主题</h2><p>围绕航行辅助、设备管理、船舶状态与船岸协同等需求，浏览相关方案内容。</p></div>
      <div v-if="items.length" class="card-grid">
        <article v-for="item in items" :key="item.id" class="preview-card">
          <span v-if="isPreviewExample(item)" class="preview-badge">{{ item.title.slice(0, 2) }}</span>
          <ContentCard :title="item.title" :description="item.shortDescription" :image="item.image" :image-alt="item.imageAlt" :to="`/solutions/${item.id}`" />
        </article>
      </div>
      <EmptyState v-else title="解决方案信息暂未发布" description="相关方案内容发布后将在此展示。" />
    </section>
  </ContentContainer>
</template>

<style scoped>
.lead-block{max-width:760px;margin-bottom:28px}.lead-block .eyebrow{margin:0 0 7px}.lead-block h2{margin:0;color:var(--color-primary);font-size:1.7rem}.lead-block>p:last-child{color:#596672;line-height:1.8}.preview-card{position:relative;min-width:0}.preview-badge{position:absolute;z-index:1;top:10px;left:10px;padding:3px 8px;border:1px solid #c79433;background:#fff8e7;color:#76550d;font-size:.72rem;font-weight:700}
.photo-credit{padding-block:7px 0;color:#71808d;text-align:right;font-size:.68rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
