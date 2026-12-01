<script setup>
import { RouterLink } from 'vue-router'
defineProps({items:{type:Array,required:true}})
</script>
<template><nav class="crumb" aria-label="面包屑"><ol><li v-for="(item,index) in items" :key="item.label+index"><RouterLink v-if="item.to&&index<items.length-1" :to="item.to">{{item.label}}</RouterLink><span v-else aria-current="page">{{item.label}}</span></li></ol></nav></template>
<style scoped>.crumb{padding:18px 0;color:#5d6873;font-size:.9rem}.crumb ol{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}.crumb li+li:before{content:'/';margin-right:8px;color:#9aa6b2}.crumb a{color:var(--color-accent);text-decoration:none}</style>
