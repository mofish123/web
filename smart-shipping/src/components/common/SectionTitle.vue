<script setup>
defineProps({title:{type:String,required:true},subtitle:{type:String,default:''},description:{type:String,default:''},align:{type:String,default:'left',validator:v=>['left','center'].includes(v)}})
</script>
<template><header class="title" :class="`title--${align}`"><p v-if="subtitle" class="eyebrow">{{subtitle}}</p><h2>{{title}}</h2><p v-if="description" class="text-muted">{{description}}</p><slot name="action" /></header></template>
<style scoped>.title{margin-bottom:28px}.title--center{text-align:center}.title h2{margin:.1em 0;font-size:clamp(1.75rem,3vw,2rem);line-height:1.35;color:var(--color-primary)}.title p{max-width:720px}.title h2+p{margin-top:8px}.title--center p{margin-inline:auto}@media(max-width:767px){.title h2{font-size:1.5rem}}</style>
