<script setup>
import { RouterLink } from 'vue-router'
defineProps({title:{type:String,required:true},description:{type:String,default:''},image:{type:String,default:''},imageAlt:{type:String,default:''},to:{type:String,default:''}})
</script>
<template><component :is="to?'RouterLink':'article'" :to="to||undefined" class="content-card"><div v-if="image" class="media"><img :src="image" :alt="imageAlt" loading="lazy"></div><div class="body"><h3>{{title}}</h3><p v-if="description">{{description}}</p><slot /><span v-if="to" class="more">了解详情 →</span></div></component></template>
<style scoped>.content-card{display:block;border:1px solid #dce5ed;border-radius:var(--card-radius);background:#fff;text-decoration:none;overflow:hidden;transition:box-shadow .18s,transform .18s}.content-card:hover{box-shadow:0 10px 28px #12395d1c;transform:translateY(-2px)}.media{aspect-ratio:16/9;background:var(--color-surface)}.media img{width:100%;height:100%;object-fit:cover}.body{padding:18px}.body h3{margin:0;color:var(--color-primary);font-size:1.15rem}.body p{color:#5d6873}.more{color:var(--color-accent);font-weight:700}</style>
