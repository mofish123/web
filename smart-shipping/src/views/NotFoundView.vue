<script setup>
import PageBanner from '@/components/common/PageBanner.vue';import ContentContainer from '@/components/common/ContentContainer.vue';import EmptyState from '@/components/common/EmptyState.vue';import{RouterLink}from 'vue-router'
</script>
<template><PageBanner title="页面未找到" subtitle="404" image="/media/home/civil-ship-at-sea.webp" image-alt="俯视视角下航行的集装箱船与白色航迹" description="地址可能有误，或页面已调整。"/><ContentContainer><section class="topic-section"><EmptyState title="没有找到这个页面" description="请检查地址，或返回首页继续浏览。"/><p class="actions"><RouterLink class="button" to="/">返回首页</RouterLink></p></section></ContentContainer></template>
<style scoped>.actions{margin-top:20px}</style>
