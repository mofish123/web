<script setup>
defineProps({title:{type:String,default:'内容正在整理'},description:{type:String,default:'相关公开信息审核完成后将在此展示。'}})
</script>
<template><div class="empty-panel" role="status"><strong>{{title}}</strong><p class="text-muted">{{description}}</p></div></template>
