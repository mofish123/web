<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentCard from '@/components/common/ContentCard.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import { getBusinessSummary } from '@/modules/business/summary.js'
import { getResearchSummary } from '@/modules/research/summary.js'

const business = getBusinessSummary()
const research = getResearchSummary()
const businessItems = computed(() => [...business.products, ...business.solutions]
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id)))
const hasBusinessContent = computed(() => businessItems.value.length > 0)
const isPreviewExample = item => import.meta.env.DEV && item.id.includes('example-')

const directions = [
  { number: '01', title: '智能航行', description: '融合多源信息，辅助航线规划与避碰。', to: '/products' },
  { number: '02', title: '智能机舱与能效', description: '关注船舶设备状态与能耗管理。', to: '/products' },
  { number: '03', title: '智能船体', description: '关注船体结构状态与维护信息。', to: '/products' },
  { number: '04', title: '船岸协同与远程控制', description: '连接船端和岸端的信息与操作。', to: '/solutions' },
]
</script>

<template>
  <section class="ship-hero" aria-labelledby="home-title">
    <img class="ship-hero__photo" src="/media/home/civil-ship-at-sea.webp" alt="民用集装箱船航行于开阔海面，示意图片" fetchpriority="high" />
    <div class="ship-hero__shade" aria-hidden="true"></div>
    <div class="container-custom ship-hero__inner">
      <div class="ship-hero__copy">
        <p class="ship-hero__eyebrow"><span>智能船舶</span><i></i><span>SMART SHIPPING</span></p>
        <h1 id="home-title">让船舶看得清、<br />算得准、走得稳</h1>
        <p class="ship-hero__lead">面向智能航行、智能机舱与船岸协同的船舶技术。</p>
        <div class="ship-hero__actions">
          <RouterLink class="button ship-hero__primary" to="/products">了解产品 <span aria-hidden="true">↗</span></RouterLink>
          <RouterLink class="ship-hero__secondary" to="/about#contact">联系我们 <span aria-hidden="true">→</span></RouterLink>
        </div>
      </div>
      <div class="ship-hero__credit">
        <span>海上航行 · 示意图片</span>
        <a href="https://unsplash.com/photos/aerial-view-of-blue-and-white-boat-on-body-of-water-during-daytime-FPKnAO-CF6M" target="_blank" rel="noreferrer">摄影 Venti Views · Unsplash License</a>
      </div>
    </div>
    <a class="ship-hero__scroll" href="#overview"><span></span>向下浏览</a>
  </section>

  <div class="container-custom breadcrumb-wrap"><Breadcrumb :items="[{ label: '首页' }]" /></div>

  <section id="overview" class="section overview-section">
    <div class="container-custom overview-grid">
      <div class="overview-copy">
        <p class="eyebrow">ABOUT / 行业概览</p>
        <h2>船舶智能化<br />连接感知、分析与控制</h2>
        <p>智能船舶利用传感器、通信、自动控制和数据分析等技术，感知船舶自身与周围环境，辅助或完成航行、机舱管理和能效优化等工作。</p>
        <RouterLink class="text-link" to="/about">了解更多 <span aria-hidden="true">→</span></RouterLink>
      </div>
      <figure class="overview-figure">
        <img src="/media/home/harbor-cranes.jpg" alt="港口集装箱起重机与海面基础设施，示意图片" loading="lazy" />
        <figcaption>
          <span>港口基础设施 · 示意图片</span>
          <span>摄影 <a href="https://commons.wikimedia.org/wiki/File:Container_port_cranes_southampton.JPG" target="_blank" rel="noreferrer">Geni</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> · 已缩放</span>
        </figcaption>
      </figure>
    </div>
  </section>

  <section class="section direction-section">
    <div class="container-custom">
      <div class="section-heading">
        <div><p class="eyebrow">CORE DIRECTIONS / 业务方向</p><h2>智能船舶的<br class="mobile-break" />应用主题</h2></div>
        <p>围绕航行、机舱、船体与船岸协同等行业主题，继续浏览产品与方案信息。</p>
      </div>
      <nav class="direction-grid" aria-label="智能船舶业务方向">
        <RouterLink v-for="item in directions" :key="item.number" class="direction-item" :to="item.to">
          <span class="direction-item__number">{{ item.number }}</span>
          <strong>{{ item.title }}</strong>
          <span class="direction-item__description">{{ item.description }}</span>
          <span class="direction-item__link">查看相关内容 <span aria-hidden="true">↗</span></span>
        </RouterLink>
      </nav>
    </div>
  </section>

  <section v-if="hasBusinessContent" class="section content-section content-section--soft">
    <div class="container-custom">
      <div class="content-heading">
        <SectionTitle title="产品与解决方案" subtitle="PRODUCTS & SOLUTIONS" description="查看已发布的产品介绍与系统方案。" />
        <div class="content-heading__links"><RouterLink to="/products">全部产品 ↗</RouterLink><RouterLink to="/solutions">解决方案 ↗</RouterLink></div>
      </div>
      <div class="card-grid">
        <div v-for="item in businessItems" :key="item.id" class="preview-card">
          <span v-if="isPreviewExample(item)" class="preview-badge">{{ item.title.slice(0, 2) }}</span>
          <ContentCard v-bind="item" />
        </div>
      </div>
    </div>
  </section>

  <section v-if="research.innovations.length" class="section content-section">
    <div class="container-custom">
      <div class="content-heading">
        <SectionTitle title="科技创新" subtitle="INNOVATION" description="了解已发布的研究方向与创新内容。" />
        <RouterLink class="text-link" to="/innovation">进入科技创新 <span aria-hidden="true">↗</span></RouterLink>
      </div>
      <div class="card-grid">
        <div v-for="item in research.innovations.slice(0, 4)" :key="item.id" class="preview-card">
          <span v-if="isPreviewExample(item)" class="preview-badge">{{ item.title.slice(0, 2) }}</span>
          <ContentCard v-bind="item" />
        </div>
      </div>
    </div>
  </section>

  <section v-if="research.team" class="team-strip">
    <div class="container-custom team-strip__inner">
      <div><p class="eyebrow">TEAM</p><h2>团队信息</h2><p>团队成员与研发环境信息。</p></div>
      <RouterLink class="button team-strip__button" to="/team">了解团队 <span aria-hidden="true">↗</span></RouterLink>
    </div>
  </section>

  <section class="contact-strip">
    <div class="container-custom contact-strip__inner">
      <div><p class="eyebrow">CONTACT / 联系我们</p><h2>了解智能船舶相关技术与应用方向</h2></div>
      <RouterLink to="/about#contact" class="contact-strip__button">联系我们 <span aria-hidden="true">↗</span></RouterLink>
    </div>
  </section>
</template>

<style scoped>
.ship-hero{position:relative;isolation:isolate;min-height:560px;display:flex;align-items:center;overflow:hidden;background:#092640;color:#fff}.ship-hero__photo,.ship-hero__shade{position:absolute;inset:0;width:100%;height:100%}.ship-hero__photo{z-index:-2;object-fit:cover;object-position:center 52%;animation:hero-reveal 1.1s ease-out both}.ship-hero__shade{z-index:-1;background:linear-gradient(90deg,#08243eec 0%,#082d49c8 37%,#0a304a5c 69%,#0a304a24 100%),linear-gradient(0deg,#071f35a8,transparent 48%)}.ship-hero__inner{position:relative;display:flex;align-items:center;min-height:560px;padding-block:72px}.ship-hero__copy{max-width:780px;padding-bottom:10px}.ship-hero__eyebrow{display:flex;align-items:center;gap:13px;color:#d9e8f2;font-size:.75rem;letter-spacing:.15em}.ship-hero__eyebrow i{width:28px;height:1px;background:#9ebed3}.ship-hero h1{margin:25px 0 14px;font-size:clamp(40px,3.2vw,48px);line-height:1.3;letter-spacing:.025em;font-weight:700}.ship-hero__lead{max-width:540px;margin:0;color:#e2eaf0;font-size:1.05rem;line-height:1.8}.ship-hero__actions{display:flex;align-items:center;gap:28px;margin-top:27px}.ship-hero__primary{min-height:48px;padding-inline:20px;background:#fff;color:var(--color-primary);border-color:#fff}.ship-hero__primary:hover{background:#eaf1f7;border-color:#eaf1f7;color:var(--color-primary)}.ship-hero__primary span,.ship-hero__secondary span{font-size:1.1rem}.ship-hero__secondary{color:#fff;text-decoration:none;font-weight:600}.ship-hero__secondary:hover{text-decoration:underline;text-underline-offset:5px}.ship-hero__credit{position:absolute;right:var(--container-gutter);bottom:23px;display:grid;gap:4px;text-align:right;color:#f0f4f7;font-size:.68rem}.ship-hero__credit a{color:#e0ecf4;text-decoration:underline;text-underline-offset:3px}.ship-hero__scroll{position:absolute;left:50%;bottom:22px;display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-size:.68rem;letter-spacing:.1em;transform:translateX(-50%)}.ship-hero__scroll span{height:25px;width:1px;background:#ffffffad}.breadcrumb-wrap{padding-top:2px}.overview-section{padding-top:54px}.overview-grid{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:clamp(32px,6vw,80px)}.overview-copy .eyebrow{margin:0 0 13px}.overview-copy h2,.section-heading h2{margin:0;color:var(--color-primary);font-size:clamp(2rem,3.2vw,2.8rem);line-height:1.28}.overview-copy>p:not(.eyebrow){max-width:570px;color:#4f5d69;line-height:1.9}.text-link{display:inline-flex;gap:10px;align-items:center;margin-top:8px;color:var(--color-primary);font-weight:700;text-decoration:none}.text-link:hover{text-decoration:underline;text-underline-offset:5px}.overview-figure{margin:0;min-width:0}.overview-figure img{width:100%;aspect-ratio:1.42;object-fit:cover;object-position:center 63%;box-shadow:0 15px 38px #102f4c1c}.overview-figure figcaption{display:flex;justify-content:space-between;gap:12px;margin-top:9px;color:#647280;font-size:.66rem;line-height:1.5}.overview-figure a{color:#3b5d78;text-decoration:underline;text-underline-offset:2px}.direction-section{background:#f1f5f8}.section-heading{display:flex;align-items:end;justify-content:space-between;gap:32px;margin-bottom:28px}.section-heading .eyebrow{margin:0 0 13px}.section-heading>p{max-width:380px;margin:0 0 4px;color:#596672;line-height:1.8}.mobile-break{display:none}.direction-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid #ccd8e0;border-bottom:1px solid #ccd8e0}.direction-item{display:flex;flex-direction:column;min-height:215px;padding:18px 20px 16px;color:inherit;text-decoration:none;transition:background .2s}.direction-item+.direction-item{border-left:1px solid #d6dfe6}.direction-item:hover{background:#e8f0f5}.direction-item__number{margin-bottom:18px;color:#7b8d9b;font-size:.72rem}.direction-item strong{color:#1d3b55;font-size:1.06rem}.direction-item__description{margin-top:9px;color:#5c6974;font-size:.88rem;line-height:1.65}.direction-item__link{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding-top:20px;color:var(--color-accent);font-size:.78rem;font-weight:700}.content-section--soft{background:#f7f9fb}.content-heading{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:28px}.content-heading__links{display:flex;gap:18px;padding-bottom:5px}.content-heading__links a{color:var(--color-primary);font-size:.87rem;font-weight:600;text-decoration:none}.content-heading__links a:hover{text-decoration:underline;text-underline-offset:4px}.preview-card{position:relative;min-width:0}.preview-badge{display:inline-flex;align-items:center;padding:3px 8px;border:1px solid #c79433;background:#fff8e7;color:#76550d;font-size:.72rem;font-weight:700;letter-spacing:.04em}.preview-card>.preview-badge{position:absolute;z-index:1;top:10px;left:10px}.team-strip{padding:34px 0;background:#f1f5f8}.team-strip__inner{display:flex;align-items:center;gap:18px}.team-strip .eyebrow{margin:0 0 6px}.team-strip h2{margin:0;color:var(--color-primary);font-size:1.4rem}.team-strip p:not(.eyebrow){margin:5px 0 0;color:#5d6873}.team-strip__button{margin-left:auto}.contact-strip{padding:34px 0;background:#12395d;color:#fff}.contact-strip__inner{display:flex;align-items:center;justify-content:space-between;gap:24px}.contact-strip .eyebrow{margin:0 0 8px;color:#c3d7e6}.contact-strip h2{margin:0;font-size:clamp(1.15rem,2vw,1.45rem)}.contact-strip__button{display:inline-flex;align-items:center;gap:20px;min-height:46px;padding:0 17px;border:1px solid #ffffff80;color:#fff;text-decoration:none;white-space:nowrap}.contact-strip__button:hover{background:#ffffff18}
@keyframes hero-reveal{from{transform:scale(1.035);opacity:.7}to{transform:scale(1);opacity:1}}
@media(max-width:900px){.ship-hero,.ship-hero__inner{min-height:470px}.overview-grid{gap:30px}.direction-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.direction-item:nth-child(3){border-left:0;border-top:1px solid #d6dfe6}.direction-item:nth-child(4){border-top:1px solid #d6dfe6}}
@media(max-width:767px){.ship-hero,.ship-hero__inner{min-height:320px}.ship-hero__inner{padding-block:25px 62px}.ship-hero__photo{object-position:center center}.ship-hero__shade{background:linear-gradient(90deg,#08243ee8 0%,#082d49b8 54%,#0a304a54 100%),linear-gradient(0deg,#071f35a8,transparent 50%)}.ship-hero__eyebrow{margin:0;font-size:.66rem}.ship-hero h1{margin:13px 0 8px;font-size:clamp(29px,8.1vw,34px);line-height:1.28}.ship-hero__lead{max-width:340px;font-size:.88rem;line-height:1.5}.ship-hero__actions{gap:17px;margin-top:16px}.ship-hero__primary{min-height:40px;padding-inline:12px;font-size:.88rem}.ship-hero__secondary{font-size:.88rem}.ship-hero__scroll{display:none}.ship-hero__credit{right:var(--container-gutter);bottom:8px;font-size:.55rem}.overview-section{padding-top:34px}.overview-grid{grid-template-columns:1fr;gap:22px}.overview-copy h2,.section-heading h2{font-size:1.85rem}.overview-copy>p:not(.eyebrow){font-size:.94rem}.overview-figure img{aspect-ratio:1.35}.overview-figure figcaption{flex-direction:column;gap:2px;font-size:.61rem}.section-heading{display:block;margin-bottom:20px}.section-heading>p{margin-top:10px;font-size:.91rem}.mobile-break{display:block}.direction-grid{grid-template-columns:1fr}.direction-item{min-height:160px;padding:14px 6px}.direction-item+.direction-item{border-top:1px solid #d6dfe6;border-left:0}.direction-item__number{margin-bottom:9px}.direction-item__link{padding-top:12px}.content-heading{display:block}.content-heading__links{padding:0 0 5px;gap:13px}.content-heading .text-link{margin-top:14px}.team-strip__inner{flex-wrap:wrap}.team-strip__button{margin-left:auto}.contact-strip{padding:27px 0}.contact-strip__inner{align-items:flex-start;flex-direction:column;gap:16px}.contact-strip h2{font-size:1.15rem}.contact-strip__button{min-height:42px}}
@media(max-width:360px){.ship-hero h1{font-size:28px}.ship-hero__actions{gap:12px}.ship-hero__primary{padding-inline:10px}}
@media(prefers-reduced-motion:reduce){.ship-hero__photo{animation:none}}
</style>
