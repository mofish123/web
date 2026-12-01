<script setup>
import { computed, nextTick, ref, watch } from 'vue'

const props = defineProps({
  images: { type: Array, required: true }, // [{ src, alt }]
  open: { type: Boolean, default: false },
  index: { type: Number, default: 0 },
})
const emit = defineEmits(['close', 'update:index'])
const dialog = ref(null)
const current = computed(() => props.images[props.index])

function step(offset) {
  if (props.images.length > 1) emit('update:index', (props.index + offset + props.images.length) % props.images.length)
}

// 原生 dialog 负责焦点限制、Esc 关闭和关闭后焦点还原。
watch(() => props.open, async open => {
  await nextTick()
  if (open && !dialog.value?.open) dialog.value?.showModal()
  if (!open && dialog.value?.open) dialog.value.close()
})
</script>

<template>
  <dialog
    ref="dialog" class="viewer" aria-label="图片浏览"
    @close="emit('close')" @click.self="dialog.close()"
    @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)"
  >
    <figure v-if="open && current" class="viewer__figure">
      <img :src="current.src" :alt="current.alt" />
      <figcaption aria-live="polite">{{ index + 1 }} / {{ images.length }}<template v-if="current.alt"> · {{ current.alt }}</template></figcaption>
    </figure>
    <button class="viewer__button viewer__close" type="button" aria-label="关闭图片浏览" @click="dialog.close()">×</button>
    <template v-if="images.length > 1">
      <button class="viewer__button viewer__prev" type="button" aria-label="上一张" @click="step(-1)">‹</button>
      <button class="viewer__button viewer__next" type="button" aria-label="下一张" @click="step(1)">›</button>
    </template>
  </dialog>
</template>

<style scoped>
.viewer{width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#071a2bf2;color:#fff}.viewer[open]{display:grid;place-items:center}.viewer::backdrop{background:#071a2b}.viewer__figure{margin:0;max-width:calc(100vw - 144px);text-align:center}.viewer__figure img{max-width:100%;max-height:calc(100vh - 120px);margin-inline:auto;object-fit:contain}.viewer__figure figcaption{margin-top:12px;color:#e2eaf0;font-size:.9rem}.viewer__button{position:absolute;display:grid;place-items:center;width:48px;height:48px;border:1px solid #ffffff80;background:#071a2bcc;color:#fff;font-size:1.7rem;line-height:1}.viewer__button:hover{background:var(--color-accent)}.viewer__close{top:16px;right:16px}.viewer__prev{left:16px;top:calc(50% - 24px)}.viewer__next{right:16px;top:calc(50% - 24px)}
@media(max-width:767px){.viewer__figure{max-width:calc(100vw - 24px)}.viewer__prev,.viewer__next{top:auto;bottom:20px}}
</style>
