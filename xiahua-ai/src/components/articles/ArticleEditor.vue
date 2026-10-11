<template>
  <div class="rounded-xl border border-gray-300 bg-white overflow-hidden" v-if="editor">
    <div class="flex flex-wrap gap-1 p-3 border-b bg-gray-50" role="toolbar" :aria-label="l('正文格式', 'Text formatting')">
      <button v-for="tool in tools" :key="tool.label" type="button" class="editor-tool" :class="{ 'bg-primary-100': tool.active?.() }" @click="tool.run">{{ tool.label }}</button>
      <button type="button" class="editor-tool" @click="linkOpen = !linkOpen">{{ l('链接', 'Link') }}</button>
      <label v-if="allowUpload" class="editor-tool cursor-pointer">{{ uploading ? l('上传中…', 'Uploading…') : l('插入图片', 'Image') }}<input class="sr-only" type="file" accept="image/png,image/jpeg,image/webp,image/gif" :disabled="uploading || disabled" @change="upload"></label>
    </div>
    <form v-if="linkOpen" @submit.prevent="setLink" class="flex gap-2 p-3 border-b">
      <input v-model="linkUrl" type="url" placeholder="https://…" aria-label="URL" class="article-input" required>
      <button class="editor-tool" type="submit">{{ l('应用', 'Apply') }}</button>
      <button class="editor-tool" type="button" @click="editor.chain().focus().unsetLink().run(); linkOpen = false">{{ l('移除', 'Remove') }}</button>
    </form>
    <p v-if="error" role="alert" class="p-3 text-red-700">{{ error }}</p>
    <EditorContent :editor="editor" class="article-body p-6 min-h-[320px]" />
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import { uploadArticleImage } from '../../services/articleService'
import { safeUrl } from '../../lib/articleContent'
const props = defineProps({ modelValue: Object, disabled: Boolean, allowUpload: { type: Boolean, default: true } })
const emit = defineEmits(['update:modelValue', 'uploading'])
const { locale } = useI18n()
const l = (zh, en) => locale.value === 'en' ? en : zh
const uploading = ref(false), error = ref(''), linkOpen = ref(false), linkUrl = ref('')
const editor = useEditor({
  editable: !props.disabled,
  extensions: [StarterKit.configure({ heading: { levels: [2, 3, 4] }, link: { openOnClick: false } }), Image.configure({ allowBase64: false })],
  content: props.modelValue,
  editorProps: { attributes: { 'aria-label': 'Article body / 文章正文', class: 'outline-none min-h-[280px]' } },
  onUpdate: ({ editor }) => emit('update:modelValue', editor.getJSON())
})
watch(() => props.modelValue, value => {
  if (editor.value && JSON.stringify(editor.value.getJSON()) !== JSON.stringify(value)) editor.value.commands.setContent(value, { emitUpdate: false })
})
watch(() => props.disabled, value => editor.value?.setEditable(!value))
const tools = computed(() => [
  { label: l('正文', 'Text'), run: () => editor.value.chain().focus().setParagraph().run() },
  { label: 'H2', run: () => editor.value.chain().focus().toggleHeading({ level: 2 }).run() },
  { label: 'H3', run: () => editor.value.chain().focus().toggleHeading({ level: 3 }).run() },
  { label: l('加粗', 'Bold'), run: () => editor.value.chain().focus().toggleBold().run(), active: () => editor.value.isActive('bold') },
  { label: l('斜体', 'Italic'), run: () => editor.value.chain().focus().toggleItalic().run() },
  { label: l('列表', 'List'), run: () => editor.value.chain().focus().toggleBulletList().run() },
  { label: l('编号', 'Numbered'), run: () => editor.value.chain().focus().toggleOrderedList().run() },
  { label: l('引用', 'Quote'), run: () => editor.value.chain().focus().toggleBlockquote().run() },
  { label: l('代码块', 'Code'), run: () => editor.value.chain().focus().toggleCodeBlock().run() },
  { label: l('撤销', 'Undo'), run: () => editor.value.chain().focus().undo().run() },
  { label: l('重做', 'Redo'), run: () => editor.value.chain().focus().redo().run() }
])
function setLink() {
  const href = safeUrl(linkUrl.value)
  if (!href) return
  editor.value.chain().focus().extendMarkRange('link').setLink({ href }).run()
  linkOpen.value = false
}
async function upload(event) {
  if (!props.allowUpload) return
  const file = event.target.files?.[0]
  if (!file) return
  uploading.value = true; error.value = ''; emit('uploading', true)
  try { editor.value.chain().focus().setImage({ src: await uploadArticleImage(file), alt: file.name.replace(/\.[^.]+$/, '') }).run() }
  catch (e) { error.value = e.message }
  finally { uploading.value = false; emit('uploading', false); event.target.value = '' }
}
</script>
