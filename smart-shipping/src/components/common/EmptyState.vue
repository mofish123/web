<script setup>
defineProps({title:{type:String,default:'内容更新中'},description:{type:String,default:'相关内容将陆续公布。'}})
</script>
<template><div class="empty-panel" role="status"><strong>{{title}}</strong><p class="text-muted">{{description}}</p></div></template>
