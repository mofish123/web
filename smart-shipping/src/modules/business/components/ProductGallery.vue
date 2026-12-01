<script setup>
import { computed, ref, watch } from 'vue'
import ImageViewer from './ImageViewer.vue'

const props = defineProps({ image: { type: String, default: '' }, imageAlt: { type: String, default: '' }, images: { type: Array, default: () => [] } })
const list = computed(() => [...new Set([props.image, ...props.images].filter(Boolean))]
  .map((src, index, all) => ({ src, alt: all.length > 1 ? `${props.imageAlt}（图 ${index + 1}）` : props.imageAlt })))
const index = ref(0)
const open = ref(false)
watch(list, () => { index.value = 0; open.value = false })
</script>

<template>
  <div v-if="list.length" class="gallery">
    <button class="gallery__main" type="button" :aria-label="`放大查看：${list[index].alt}`" @click="open = true">
      <img :src="list[index].src" :alt="list[index].alt" width="800" height="500" />
      <span class="gallery__hint" aria-hidden="true">点击放大</span>
    </button>
    <div v-if="list.length > 1" class="gallery__thumbs" role="group" aria-label="产品图片">
      <button v-for="(item, i) in list" :key="item.src" type="button" :aria-pressed="i === index" :aria-label="`查看第 ${i + 1} 张图片`" @click="index = i"><img :src="item.src" alt="" width="160" height="90" loading="lazy" /></button>
    </div>
    <ImageViewer :images="list" :open="open" :index="index" @update:index="index = $event" @close="open = false" />
  </div>
</template>

<style scoped>
.gallery{min-width:0}.gallery__main{position:relative;display:block;width:100%;padding:0;border:0;background:var(--color-surface);cursor:zoom-in}.gallery__main img{width:100%;aspect-ratio:16/10;object-fit:cover}.gallery__hint{position:absolute;right:10px;bottom:10px;padding:3px 10px;background:#071a2bcc;color:#fff;font-size:.8rem}.gallery__thumbs{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.gallery__thumbs button{width:96px;padding:0;border:2px solid transparent;background:none}.gallery__thumbs button[aria-pressed=true]{border-color:var(--color-accent)}.gallery__thumbs img{width:100%;aspect-ratio:16/9;object-fit:cover}
</style>
