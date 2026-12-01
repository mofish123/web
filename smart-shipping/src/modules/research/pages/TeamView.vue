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
const teamDescription = previewTeam?.teamIntroduction || '团队简介资料经核实后展示。'
const environmentDescription = environment?.description || '研发环境资料经核实后展示。'
</script>

<template>
  <PageBanner title="团队信息" subtitle="OUR TEAM" description="团队介绍、成员与研发环境信息。" image="/media/research/team-vessel.webp" image-alt="船舶航行示意图片" />
  <div class="container-custom photo-credit">摄影 <a href="https://unsplash.com/photos/aerial-view-of-blue-and-white-boat-on-body-of-water-during-daytime-FPKnAO-CF6M" target="_blank" rel="noreferrer">Venti Views</a> · <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a></div>
  <ContentContainer>
    <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '团队信息' } ]" />
    <section class="topic-section team-intro">
      <SectionTitle title="团队简介" subtitle="TEAM OVERVIEW" :description="teamDescription" />
    </section>
    <section class="topic-section team-members">
      <SectionTitle title="团队成员" subtitle="MEMBERS" description="成员信息取得授权后公开。" />
      <EmptyState v-if="!members.length" title="团队信息待录入" description="成员姓名、照片与简介将在取得授权后公开。" />
      <div v-else class="member-grid">
        <article v-for="member in members" :key="member.id" class="member-card">
          <span v-if="isPreviewExample(member)" class="preview-badge">{{ member.name.slice(0, 2) }}</span>
          <img v-if="member.image" :src="member.image" :alt="member.imageAlt" loading="lazy" />
          <div v-else class="member-card__portrait" aria-hidden="true">{{ member.photoPlaceholder || '团队照片待补充' }}</div>
          <div class="member-card__copy"><h3>{{ member.name }}</h3><p class="member-card__role">{{ member.role }}</p><p>{{ member.bio }}</p></div>
        </article>
      </div>
    </section>
    <section class="topic-section team-environment">
      <div class="environment-copy"><SectionTitle title="研发环境" subtitle="RESEARCH ENVIRONMENT" :description="environmentDescription" /></div>
      <div v-if="environment" class="environment-placeholder" role="img" :aria-label="environment.alt"><span>{{ environment.label }}</span><small>{{ environment.description }}</small></div>
      <EmptyState v-else title="研发环境资料待补充" description="经核实的研发环境信息将在此展示。" />
    </section>
  </ContentContainer>
</template>

<style scoped>
.team-members,.team-environment{border-top:1px solid #dce4ea}.member-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.member-card{position:relative;display:grid;grid-template-columns:120px minmax(0,1fr);gap:18px;min-height:160px;padding:18px;border:1px solid #dce4ea;background:#fff}.member-card>img,.member-card__portrait{width:120px;height:124px;object-fit:cover;background:#edf2f5}.member-card__portrait{display:grid;place-content:center;gap:5px;color:#71808d;text-align:center;font-size:.82rem}.member-card__portrait br{display:none}.member-card__copy h3{margin:0;color:var(--color-primary);font-size:1.05rem}.member-card__copy p{margin:7px 0 0;color:#53616d;font-size:.88rem;line-height:1.65}.member-card__copy .member-card__role{color:#71808d;font-size:.78rem}.preview-badge{position:absolute;z-index:1;top:10px;left:10px;padding:3px 8px;border:1px solid #c79433;background:#fff8e7;color:#76550d;font-size:.72rem;font-weight:700}.environment-copy{margin-bottom:18px}.environment-placeholder{display:grid;place-content:center;gap:8px;min-height:240px;border:1px dashed #9aabba;background:linear-gradient(140deg,#f1f5f8,#e3ebf0);color:#36536a;text-align:center}.environment-placeholder span{font-weight:700}.environment-placeholder small{color:#687c8d}
@media(max-width:767px){.member-grid{grid-template-columns:1fr}.member-card{grid-template-columns:92px minmax(0,1fr);gap:14px;min-height:136px;padding:14px}.member-card>img,.member-card__portrait{width:92px;height:108px}.environment-placeholder{min-height:190px}}
.photo-credit{padding-block:7px 0;color:#71808d;text-align:right;font-size:.68rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
</style>
