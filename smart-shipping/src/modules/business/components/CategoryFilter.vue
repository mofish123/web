<script setup>
defineProps({ categories: { type: Array, required: true }, selected: { type: String, default: 'all' }, label: { type: String, default: '分类筛选' } })
defineEmits(['select'])
</script>

<template>
  <div v-if="categories.length" class="filters" role="group" :aria-label="label">
    <button type="button" :aria-pressed="selected === 'all'" @click="$emit('select', 'all')">全部</button>
    <button v-for="category in categories" :key="category.id" type="button" :aria-pressed="selected === category.id" @click="$emit('select', category.id)">{{ category.label }}</button>
  </div>
</template>

<style scoped>
.filters{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}.filters button{min-height:44px;background:#fff;border:1px solid #cdd9e3;border-radius:var(--card-radius);padding:8px 16px;color:#405364}.filters button:hover{border-color:var(--color-accent);color:var(--color-accent)}.filters button[aria-pressed=true]{background:var(--color-primary);border-color:var(--color-primary);color:#fff}@media(max-width:767px){.filters button{padding:7px 11px;font-size:.88rem}}
</style>
