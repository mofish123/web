<script setup>
import { RouterLink } from 'vue-router'
import { site } from '@/config/site.js'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import MarkdownBody from '@/components/common/MarkdownBody.vue'
import PageBanner from '@/components/common/PageBanner.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import { getAbout, getTeamMembers } from '@/modules/research/services/research.js'

const about = getAbout()
const members = getTeamMembers()
const isAboutPreview = import.meta.env.DEV && about?.id === 'example-about'
const isPreviewExample = member => import.meta.env.DEV && member.id.startsWith('example-')
</script>

<template>
  <PageBanner title="关于我们" subtitle="ABOUT US" description="企业信息与联系入口。" image="/media/research/about-port.jpg" image-alt="港口水域与装卸设施示意图片" />
  <div class="container-custom photo-credit">摄影 Geni · <a href="https://commons.wikimedia.org/wiki/File:Container_port_cranes_southampton.JPG" target="_blank" rel="noreferrer">Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> · 已调整尺寸并裁切</div>
  <ContentContainer>
    <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '关于我们' } ]" />
    <nav class="about-jump" aria-label="本页内容导航">
      <span>本页导航</span>
      <a v-if="about" href="#company-overview">企业概览</a>
      <a v-if="isAboutPreview" href="#engineering">工程理念</a>
      <a v-if="isAboutPreview" href="#focus-areas">聚焦领域</a>
      <a v-if="isAboutPreview" href="#qualifications">资质信息</a>
      <a v-if="members.length" href="#team-preview">团队信息</a>
      <a href="#contact">联系入口</a>
    </nav>

    <section v-if="about" id="company-overview" class="topic-section about-section">
      <div class="about-heading">
        <div><p class="eyebrow">COMPANY PROFILE</p><SectionTitle :title="about.title" :description="about.shortDescription" /></div>
        <span v-if="isAboutPreview" class="preview-badge">{{ about.previewBadge }}</span>
        <span class="about-heading__index" aria-hidden="true">01</span>
      </div>
      <div class="about-story">
        <img v-if="about.image" :src="about.image" :alt="about.imageAlt" loading="lazy" />
        <MarkdownBody v-if="about.htmlContent" :html="about.htmlContent" />
        <p v-if="isAboutPreview && !about.htmlContent" class="about-placeholder">{{ about.introPlaceholder }}</p>
      </div>
    </section>

    <section v-else class="topic-section about-section">
      <SectionTitle title="企业概览" subtitle="COMPANY PROFILE" />
      <EmptyState title="公司介绍待录入" description="当前尚无已审核发布的企业简介。正式资料确认后，将在这里展示。" />
    </section>

    <template v-if="isAboutPreview">
      <section id="engineering" class="topic-section about-extra">
        <SectionTitle :title="about.engineeringTitle" :subtitle="about.engineeringSubtitle" :description="about.engineeringDescription" />
        <div class="placeholder-grid"><article v-for="(principle, index) in about.engineeringPrinciples" :key="index"><span class="placeholder-index">0{{ index + 1 }}</span><h3>{{ principle.title }}</h3><p>{{ principle.description }}</p></article></div>
      </section>

      <section id="focus-areas" class="topic-section about-extra">
        <SectionTitle :title="about.focusTitle" :subtitle="about.focusSubtitle" :description="about.focusDescription" />
        <div class="focus-list"><span v-for="(area, index) in about.focusAreas" :key="index">{{ area }}</span></div>
      </section>

      <section id="qualifications" class="topic-section about-extra">
        <SectionTitle :title="about.credentialsTitle" :subtitle="about.credentialsSubtitle" :description="about.credentialsDescription" />
        <div class="qualification-placeholder" role="img" :aria-label="about.credentialsAlt"><span>{{ about.credentialsPlaceholder }}</span><small>{{ about.credentialsCaption }}</small></div>
      </section>
    </template>

    <section v-if="members.length" id="team-preview" class="topic-section team-preview">
      <div class="about-heading">
        <div><p class="eyebrow">OUR TEAM</p><SectionTitle title="团队信息" description="团队介绍与成员信息。" /></div>
        <RouterLink class="text-link" to="/team">进入团队专题 <span aria-hidden="true">↗</span></RouterLink>
      </div>
      <div class="team-preview__list">
        <article v-for="member in members.slice(0, 3)" :key="member.id" class="team-preview__item">
          <span v-if="isPreviewExample(member)" class="preview-badge">{{ member.name.slice(0, 2) }}</span>
          <img v-if="member.image" :src="member.image" :alt="member.imageAlt" loading="lazy" />
          <div v-else class="team-preview__portrait" aria-hidden="true">{{ member.photoPlaceholder || '照片待补充' }}</div>
          <div><h3>{{ member.name }}</h3><p v-if="member.role" class="team-preview__role">{{ member.role }}</p><p v-if="member.bio">{{ member.bio }}</p></div>
        </article>
      </div>
    </section>

    <section id="contact" class="topic-section contact-section">
      <div class="contact-section__heading">
        <div><p class="eyebrow">CONTACT</p><SectionTitle title="联系入口" description="公开联系方式以企业确认信息为准。" /></div>
        <span aria-hidden="true">02</span>
      </div>
      <div class="contact-details">
        <div v-if="site.phone" class="contact-detail"><span>电话</span><a :href="`tel:${site.phone}`">{{ site.phone }}</a></div>
        <div v-if="site.email" class="contact-detail"><span>邮箱</span><a :href="`mailto:${site.email}`">{{ site.email }}</a></div>
        <div v-if="site.address" class="contact-detail"><span>地址</span><p>{{ site.address }}</p></div>
        <p v-if="!site.phone && !site.email && !site.address" class="contact-details__empty">公开联系方式待公司确认。</p>
      </div>
    </section>
  </ContentContainer>
</template>

<style scoped>
.about-jump{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px;padding:13px 0;border-bottom:1px solid #dce4ea;color:#607181;font-size:.84rem}.about-jump span{color:#8896a1}.about-jump a{color:var(--color-primary);text-decoration:none}.about-jump a:hover{text-decoration:underline;text-underline-offset:4px}
.photo-credit{padding-block:7px 0;color:#71808d;text-align:right;font-size:.68rem}.photo-credit a{color:#3e6079;text-decoration:underline;text-underline-offset:2px}
.about-heading,.contact-section__heading{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:24px}.about-heading .eyebrow,.contact-section__heading .eyebrow{margin:0 0 6px}.about-heading__index,.contact-section__heading>span{color:#9aa8b3;font-size:2.5rem;font-weight:300;line-height:1}
.about-story{display:grid;grid-template-columns:minmax(240px,.8fr) minmax(0,1.2fr);align-items:start;gap:34px}.about-story>img{width:100%;aspect-ratio:4/3;object-fit:cover}.about-placeholder{align-self:start;margin:0;color:#5e6b76;line-height:1.8}
.about-extra,.team-preview{border-top:1px solid #dce4ea}.placeholder-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.placeholder-grid article{padding:18px;border:1px solid #dce4ea}.placeholder-index{color:#8999a5;font-size:.78rem}.placeholder-grid h3{margin:10px 0 6px;color:var(--color-primary);font-size:1rem}.placeholder-grid p{margin:0;color:#66737e;line-height:1.65}.focus-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.focus-list span{padding:15px;border-left:3px solid #819aab;background:#f1f5f8;color:#36536a}.qualification-placeholder{display:grid;place-content:center;gap:8px;min-height:220px;border:1px dashed #9aabba;background:linear-gradient(140deg,#f1f5f8,#e3ebf0);color:#36536a;text-align:center}.qualification-placeholder span{font-weight:700}.qualification-placeholder small{color:#687c8d}
.team-preview__list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.team-preview__item{position:relative;display:grid;grid-template-columns:72px 1fr;gap:14px;align-content:start;padding:16px;border:1px solid #dce4ea}.team-preview__item img,.team-preview__portrait{width:72px;height:84px;object-fit:cover;background:#edf2f5}.team-preview__portrait{display:grid;place-content:center;color:#71808d;text-align:center;font-size:.7rem}.team-preview__item h3{margin:0;color:var(--color-primary);font-size:1rem}.team-preview__item p{margin:6px 0 0;color:#53616d;font-size:.87rem;line-height:1.65}.team-preview__item .team-preview__role{color:#71808d;font-size:.78rem}.team-preview .text-link{white-space:nowrap}.preview-badge{align-self:start;padding:3px 8px;border:1px solid #c79433;background:#fff8e7;color:#76550d;font-size:.72rem;font-weight:700}
.contact-section{scroll-margin-top:calc(var(--header-height) + 16px);padding:28px;background:#f1f5f8}.contact-section__heading{margin-bottom:10px}.contact-details{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.contact-detail{display:grid;gap:4px;padding:14px 0;border-top:1px solid #cdd8e1}.contact-detail>span{color:#788692;font-size:.78rem}.contact-detail p{margin:0}.contact-detail a{color:var(--color-primary);font-weight:600;text-decoration:none;overflow-wrap:anywhere}.contact-detail a:hover{text-decoration:underline}.contact-details__empty{grid-column:1/-1;margin:0;color:#667582}
@media(max-width:767px){.about-jump{gap:10px 16px;font-size:.78rem}.about-heading,.contact-section__heading{align-items:center}.about-heading__index,.contact-section__heading>span{font-size:2rem}.about-story{grid-template-columns:1fr;gap:18px}.about-story>img{aspect-ratio:1.4}.placeholder-grid,.focus-list,.team-preview__list{grid-template-columns:1fr}.contact-section{padding:20px 16px}.contact-details{grid-template-columns:1fr;gap:4px}.contact-detail{padding:12px 0}}
</style>
