<script setup>
defineProps({html:{type:String,required:true}})
</script>
<template><div class="markdown-body" v-html="html"></div></template>
