<script setup>
defineProps({items:{type:Array,required:true}})
</script>
<template><div v-if="items.length" class="table-wrap" role="region" aria-label="参数列表" tabindex="0"><table><tbody><tr v-for="item in items" :key="item.name"><th scope="row">{{item.name}}</th><td>{{item.value}}</td></tr></tbody></table></div></template>
<style scoped>.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;min-width:320px}th,td{padding:12px 16px;border:1px solid #dce5ed;text-align:left}th{width:34%;background:#f3f7fa;color:var(--color-primary)}</style>
