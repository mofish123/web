<script setup>
defineProps({title:{type:String,required:true},image:{type:String,default:''},imageAlt:{type:String,default:''},reverse:{type:Boolean,default:false}})
</script>
<template><article class="image-text" :class="{'image-text--reverse':reverse}"><div v-if="image" class="media"><img :src="image" :alt="imageAlt" width="800" height="500" loading="lazy"></div><div><h2>{{title}}</h2><div class="copy"><slot /></div></div></article></template>
<style scoped>.image-text{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:36px}.image-text--reverse .media{order:2}.media{aspect-ratio:16/10;background:var(--color-surface)}.media img{width:100%;height:100%;object-fit:cover}.image-text h2{margin:0 0 .5em;font-size:1.5rem;color:var(--color-primary)}.copy{line-height:1.9}@media(max-width:700px){.image-text{grid-template-columns:1fr;gap:18px}.image-text--reverse .media{order:0}}</style>
