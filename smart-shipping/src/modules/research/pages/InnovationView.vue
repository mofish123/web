<script setup>
import { RouterLink } from 'vue-router'
import PageBanner from '@/components/common/PageBanner.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import ContentCard from '@/components/common/ContentCard.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import ImageText from '@/components/common/ImageText.vue'
import { getInnovations } from '@/modules/research/services/research.js'

// 内容可用可选字段 section 归入 technology（核心技术）或 achievement（成果）；默认归入研究方向。
const items = getInnovations()
const directions = items.filter(item => !['technology', 'achievement'].includes(item.section))
const technologies = items.filter(item => item.section === 'technology')
const achievements = items.filter(item => item.section === 'achievement')
const isPreviewExample = item => import.meta.env.DEV && item.id.startsWith('example-')
</script>

<template>
  <PageBanner title="科技创新" subtitle="INNOVATION" description="智能船舶相关的研究方向、核心技术与成果。" image="/media/research/innovation-banner.webp" image-alt="船尾航迹在深蓝海面上一直延伸到海平线" />
  <div class="container-custom photo-credit">示意图片 · 摄影 <a href="https://unsplash.com/photos/wake-from-a-ship-on-the-deep-blue-sea-t-VFc0hQnYM" target="_blank" rel="noreferrer">Pierre Goiffon</a> / <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a> · 已裁切</div>
  <ContentContainer>
    <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '科技创新' } ]" />
    <section v-if="directions.length || !items.length" class="topic-section">
      <SectionTitle title="研究方向" subtitle="RESEARCH DIRECTIONS" description="船端感知、状态监测、能效分析与船岸通信等相关主题。" />
      <div v-if="directions.length" class="card-grid">
        <article v-for="item in directions" :key="item.id" class="preview-card">
          <span v-if="isPreviewExample(item)" class="preview-badge">{{ item.title.slice(0, 2) }}</span>
          <ContentCard :title="item.title" :description="item.shortDescription" :image="item.image" :image-alt="item.imageAlt" :to="`/innovation/${item.id}`" />
        </article>
      </div>
      <EmptyState v-else title="技术内容持续更新" description="研究方向与技术成果资料正在整理，将陆续公布。" />
    </section>
    <section v-if="technologies.length" class="topic-section innovation-block">
      <SectionTitle title="核心技术" subtitle="CORE TECHNOLOGIES" />
      <div class="technology-list">
        <ImageText v-for="(item, index) in technologies" :key="item.id" :title="item.title" :image="item.image" :image-alt="item.imageAlt" :reverse="index % 2 === 1">
          <span v-if="isPreviewExample(item)" class="inline-badge">{{ item.title.slice(0, 2) }}</span>
          <p>{{ item.shortDescription }}</p>
          <RouterLink class="more-link" :to="`/innovation/${item.id}`">了解详情 →</RouterLink>
        </ImageText>
      </div>
    </section>
    <section v-if="achievements.length" class="topic-section innovation-block">
      <SectionTitle title="成果列表" subtitle="ACHIEVEMENTS" />
      <ul class="achievement-list">
        <li v-for="item in achievements" :key="item.id">
          <RouterLink :to="`/innovation/${item.id}`"><strong>{{ item.title }}</strong><span>{{ item.shortDescription }}</span></RouterLink>
        </li>
      </ul>
    </section>
  </ContentContainer>
</template>

<style scoped>
.innovation-block{border-top:1px solid #dce4ea}.technology-list{display:grid;gap:40px}.inline-badge{display:inline-block;padding:3px 8px;border:1px solid #c79433;background:#fff8e7;color:#76550d;font-size:.75rem;font-weight:700}.more-link{color:var(--color-accent);font-weight:700;text-decoration:none}.more-link:hover{text-decoration:underline;text-underline-offset:4px}.achievement-list{margin:0;padding:0;list-style:none;border-top:1px solid #dce4ea}.achievement-list a{display:grid;grid-template-columns:minmax(200px,.8fr) minmax(0,1.6fr);gap:8px 28px;padding:18px 4px;border-bottom:1px solid #dce4ea;text-decoration:none}.achievement-list a:hover{background:#f4f7fa}.achievement-list strong{color:var(--color-primary)}.achievement-list span{color:#5d6873}@media(max-width:767px){.achievement-list a{grid-template-columns:1fr}}
.preview-card{position:relative;min-width:0}.preview-badge{position:absolute;z-index:1;top:10px;left:10px;padding:3px 8px;border:1px solid #c79433;background:#fff8e7;color:#76550d;font-size:.75rem;font-weight:700}
.photo-credit{padding-block:7px 0;color:#5d6873;text-align:right;font-size:.75rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
