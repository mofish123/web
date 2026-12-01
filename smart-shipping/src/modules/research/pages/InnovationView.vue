<script setup>
import PageBanner from '@/components/common/PageBanner.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import ContentCard from '@/components/common/ContentCard.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import { getInnovations } from '@/modules/research/services/research.js'

const items = getInnovations()
const isPreviewExample = item => import.meta.env.DEV && item.id.startsWith('example-')
</script>

<template>
  <PageBanner title="科技创新" subtitle="INNOVATION" description="研究方向与公开成果资料。" image="/media/research/innovation-channel.webp" image-alt="河道货船航行示意图片" />
  <div class="container-custom photo-credit">摄影 Tvabutzku1234 · <a href="https://commons.wikimedia.org/wiki/File:Ship_Rose.jpg" target="_blank" rel="noreferrer">Wikimedia Commons</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noreferrer">CC0 1.0</a> · 已裁切并转为 WebP</div>
  <ContentContainer>
    <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '科技创新' } ]" />
    <section class="topic-section">
      <SectionTitle title="研究方向" subtitle="RESEARCH DIRECTIONS" description="查看研究方向与技术内容。" />
      <div v-if="items.length" class="card-grid">
        <article v-for="item in items" :key="item.id" class="preview-card">
          <span v-if="isPreviewExample(item)" class="preview-badge">{{ item.title.slice(0, 2) }}</span>
          <ContentCard :title="item.title" :description="item.shortDescription" :image="item.image" :image-alt="item.imageAlt" :to="`/innovation/${item.id}`" />
        </article>
      </div>
      <EmptyState v-else title="创新内容待整理" description="当前没有已审核发布的创新内容。" />
    </section>
  </ContentContainer>
</template>

<style scoped>
.preview-card{position:relative;min-width:0}.preview-badge{position:absolute;z-index:1;top:10px;left:10px;padding:3px 8px;border:1px solid #c79433;background:#fff8e7;color:#76550d;font-size:.72rem;font-weight:700}
.photo-credit{padding-block:7px 0;color:#71808d;text-align:right;font-size:.68rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
