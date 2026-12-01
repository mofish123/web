<script setup>
defineProps({title:{type:String,required:true},subtitle:{type:String,default:''},image:{type:String,default:''},imageAlt:{type:String,default:''},description:{type:String,default:''}})
</script>
<template>
  <header class="banner" :class="{ 'banner--photo': image }">
    <img v-if="image" class="banner__image" :src="image" :alt="imageAlt" width="1920" height="600" fetchpriority="high" />
    <div class="banner__content container-custom">
      <p v-if="subtitle" class="eyebrow">{{ subtitle }}</p>
      <h1>{{ title }}</h1>
      <p v-if="description" class="banner-description">{{ description }}</p>
    </div>
  </header>
</template>
<style scoped>
.banner{position:relative;isolation:isolate;min-height:300px;display:flex;align-items:center;overflow:hidden;color:#fff;background:linear-gradient(120deg,#12395d,#1768a5)}
.banner--photo::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,#12395ded 0%,#12395db8 40%,#12395d2e 100%)}
.banner__image{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:center 52%}
.banner__content{position:relative;padding-block:32px}
.banner .eyebrow{color:#d2e7f8}.banner h1{font-size:clamp(2.25rem,3.2vw,2.5rem);margin:.2em 0}.banner-description{max-width:720px}
@media(max-width:767px){.banner{min-height:195px}.banner__content{padding-block:24px}.banner h1{font-size:1.875rem}.banner--photo::after{background:linear-gradient(100deg,#12395de8 0%,#12395dbb 56%,#12395d70 100%)}}
</style>
