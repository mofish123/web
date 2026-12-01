<script setup>
import PageBanner from '@/components/common/PageBanner.vue';import ContentContainer from '@/components/common/ContentContainer.vue';import EmptyState from '@/components/common/EmptyState.vue'
</script>
<template><PageBanner title="页面未找到" subtitle="404"/><ContentContainer><section class="topic-section"><EmptyState title="没有找到这个页面" description="请检查地址，或返回首页继续浏览。"/><RouterLink class="button" to="/">返回首页</RouterLink></section></ContentContainer></template>
