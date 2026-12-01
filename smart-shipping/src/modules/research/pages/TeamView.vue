<script setup>
import PageBanner from '@/components/common/PageBanner.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import { getTeamMembers } from '@/modules/research/services/research.js'

const members = getTeamMembers()
const isPreviewExample = member => import.meta.env.DEV && member.id.startsWith('example-')
const previewTeam = members.find(member => member.teamIntroduction)
const environment = previewTeam ? { label: previewTeam.environmentLabel, description: previewTeam.environmentDescription, alt: previewTeam.environmentAlt } : null
const teamDescription = previewTeam?.teamIntroduction || '团队介绍正在整理，将陆续公布。'
const environmentDescription = environment?.description || '研发与试验环境介绍。'
</script>

<template>
  <PageBanner title="团队信息" subtitle="OUR TEAM" description="团队介绍、成员与研发环境信息。" image="/media/research/team-banner.webp" image-alt="俯瞰开阔海面上分散停泊的几艘货船" />
  <div class="container-custom photo-credit">示意图片 · 摄影 <a href="https://unsplash.com/photos/a-large-body-of-water-with-several-ships-in-it-WYwTYKqqp6I" target="_blank" rel="noreferrer">Yoel Winkler</a> / <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a> · 已裁切</div>
  <ContentContainer>
    <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '团队信息' } ]" />
    <section class="topic-section team-intro">
      <SectionTitle title="团队简介" subtitle="TEAM OVERVIEW" :description="teamDescription" />
    </section>
    <section class="topic-section team-members">
      <SectionTitle title="团队成员" subtitle="MEMBERS" description="核心成员与专业方向。" />
      <EmptyState v-if="!members.length" title="成员介绍整理中" description="团队成员信息将陆续公布。" />
      <div v-else class="member-grid">
        <article v-for="member in members" :key="member.id" class="member-card">
          <span v-if="isPreviewExample(member)" class="preview-badge">{{ member.name.slice(0, 2) }}</span>
          <img v-if="member.image" :src="member.image" :alt="member.imageAlt" width="120" height="124" loading="lazy" />
          <div v-else class="member-card__portrait" aria-hidden="true">{{ member.photoPlaceholder || '暂无照片' }}</div>
          <div class="member-card__copy"><h3>{{ member.name }}</h3><p class="member-card__role">{{ member.role }}</p><p>{{ member.bio }}</p></div>
        </article>
      </div>
    </section>
    <section class="topic-section team-environment">
      <div class="environment-copy"><SectionTitle title="研发环境" subtitle="RESEARCH ENVIRONMENT" :description="environmentDescription" /></div>
      <div v-if="environment" class="environment-placeholder" role="img" :aria-label="environment.alt"><span>{{ environment.label }}</span><small>{{ environment.description }}</small></div>
      <EmptyState v-else title="研发环境介绍整理中" description="相关图文将陆续公布。" />
    </section>
  </ContentContainer>
</template>

<style scoped>
.team-members,.team-environment{border-top:1px solid #dce4ea}.member-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.member-card{position:relative;display:grid;grid-template-columns:120px minmax(0,1fr);gap:18px;min-height:160px;padding:18px;border:1px solid #dce4ea;background:#fff}.member-card>img,.member-card__portrait{width:120px;height:124px;object-fit:cover;background:#edf2f5}.member-card__portrait{display:grid;place-content:center;gap:5px;color:#5d6873;text-align:center;font-size:.82rem}.member-card__portrait br{display:none}.member-card__copy h3{margin:0;color:var(--color-primary);font-size:1.05rem}.member-card__copy p{margin:7px 0 0;color:#53616d;font-size:.88rem;line-height:1.65}.member-card__copy .member-card__role{color:#5d6873;font-size:.78rem}.preview-badge{position:absolute;z-index:1;top:10px;left:10px;padding:3px 8px;border:1px solid #c79433;background:#fff8e7;color:#76550d;font-size:.75rem;font-weight:700}.environment-copy{margin-bottom:18px}.environment-placeholder{display:grid;place-content:center;gap:8px;min-height:240px;border:1px dashed #9aabba;background:linear-gradient(140deg,#f1f5f8,#e3ebf0);color:#36536a;text-align:center}.environment-placeholder span{font-weight:700}.environment-placeholder small{color:#5d6873}
@media(max-width:767px){.member-grid{grid-template-columns:1fr}.member-card{grid-template-columns:92px minmax(0,1fr);gap:14px;min-height:136px;padding:14px}.member-card>img,.member-card__portrait{width:92px;height:108px}.environment-placeholder{min-height:190px}}
.photo-credit{padding-block:7px 0;color:#5d6873;text-align:right;font-size:.75rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
