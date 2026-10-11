<template>
  <main class="article-module studio-page">
    <div v-if="checking" class="article-state container-custom" role="status"><LoaderCircle class="animate-spin" :size="28"/><p>{{ l('正在准备工作台…', 'Preparing your studio…') }}</p></div>
    <section v-else-if="!session" class="studio-login-wrap container-custom">
      <nav class="article-breadcrumb"><router-link to="/articles"><ArrowLeft :size="15"/>{{ l('返回文章', 'Back to articles') }}</router-link><span>LEEPM / STUDIO</span></nav>
      <div class="studio-login">
        <div class="studio-login-story">
          <span class="journal-hero-badge"><PenLine :size="15"/>{{ l('创作者空间', 'Creator studio') }}</span>
          <h1>{{ l('让每一个想法，', 'Give every idea') }}<br>{{ l('都值得被看见。', 'a place to grow.') }}</h1>
          <p class="studio-login-intro">{{ l('记录探索中的发现，分享实践中的收获。\n从第一行文字，到一篇完整的表达。', 'Capture discoveries. Share what you learn.\nFrom the first sentence to a story worth reading.') }}</p>
          <div class="studio-login-features"><div><FilePenLine :size="20"/><span><strong>{{ l('专注写作', 'Focus on writing') }}</strong><small>{{ l('文字、图片与代码，自由组织你的想法', 'Bring words, images and code together') }}</small></span></div><div><BookOpen :size="20"/><span><strong>{{ l('从容发布', 'Publish with confidence') }}</strong><small>{{ l('先存草稿，预览满意后再与读者见面', 'Save drafts and preview before sharing') }}</small></span></div></div>
          <div class="studio-story-signature"><img :src="avatar" alt="" /><span>{{ l('小华同学 AI', 'Xiaohua AI') }}<small>Think. Build. Share.</small></span></div>
        </div>
        <form class="studio-login-form" @submit.prevent="login">
          <span class="studio-login-icon"><LockKeyhole :size="23"/></span><h2>{{ l('欢迎回来', 'Welcome back') }}</h2><p class="studio-login-description">{{ l('登录你的账号，继续今天的创作。', 'Sign in and pick up where you left off.') }}</p>
          <div v-if="!supabase" class="studio-message error">{{ l('工作台尚未配置，请联系站点管理员。', 'The studio is not configured yet.') }}</div>
          <label class="studio-field" for="studio-email">{{ l('邮箱地址', 'Email address') }}<div class="studio-input-icon"><Mail :size="18"/><input id="studio-email" v-model="email" name="email" type="email" autocomplete="username" autocapitalize="none" :spellcheck="false" placeholder="you@example.com" required :disabled="busy" @blur="email = email.trim()"></div></label>
          <div class="studio-field"><label for="studio-password">{{ l('登录密码', 'Password') }}</label><div class="studio-input-icon"><LockKeyhole :size="18"/><input id="studio-password" v-model="password" name="password" :type="showPassword ? 'text' : 'password'" autocomplete="current-password" :placeholder="l('请输入账号密码', 'Enter account password')" required :disabled="busy" aria-describedby="studio-password-help" @keydown="updateCapsLock" @keyup="updateCapsLock" @blur="capsLock = false"><button type="button" :aria-label="showPassword ? l('隐藏密码', 'Hide password') : l('显示密码', 'Show password')" :aria-pressed="showPassword" @click="showPassword = !showPassword"><EyeOff v-if="showPassword" :size="17"/><Eye v-else :size="17"/></button></div><small id="studio-password-help">{{ l('密码区分大小写；可点击眼睛图标核对输入。', 'Passwords are case-sensitive. Use the eye icon to check your input.') }}</small><small v-if="capsLock" role="status" class="studio-input-warning">{{ l('大写锁定已开启', 'Caps Lock is on') }}</small><small v-if="password && password !== password.trim()" class="studio-input-warning">{{ l('密码首尾包含空格，将按原样提交，请确认是否为误输入。', 'Your password has leading or trailing spaces. They will be submitted unchanged.') }}</small></div>
          <p v-if="error" role="alert" class="studio-message error" aria-live="polite">{{ error }}</p>
          <button class="btn btn-primary studio-login-submit" :disabled="busy || !supabase"><LoaderCircle v-if="busy" :size="18" class="animate-spin"/>{{ busy ? l('正在登录…', 'Signing in…') : l('进入创作空间', 'Enter studio') }}<ArrowRight v-if="!busy" :size="18"/></button>
          <p class="studio-login-permission"><ShieldCheck :size="16"/>{{ l('仅限已授权的编辑账号', 'Authorized editors only') }}</p>
          <details class="studio-auth-help"><summary>{{ l('首次登录 / 忘记密码？', 'First sign-in / forgot password?') }}</summary><p>{{ l('本站使用独立的文章编辑账号。执行建表 SQL 不会自动创建登录用户。', 'The studio uses a separate editor account. Running database migrations does not create a login user.') }}</p><ol><li>{{ l('请管理员在 Supabase → Authentication → Users 中检查你的邮箱是否存在。', 'Ask the administrator to check your email in Supabase → Authentication → Users.') }}</li><li>{{ l('账号必须设置密码并确认邮箱；忘记密码时请通过管理员安排密码重置，不要在聊天中发送密码。', 'The account needs a password and confirmed email. Ask the administrator to arrange a password reset; never send your password in chat.') }}</li><li>{{ l('登录成功后，还需要 article_editors 编辑权限。', 'After sign-in, article_editors membership is required.') }}</li></ol></details>
          <div class="studio-login-help">{{ l('没有访问权限？', 'Need access?') }}<a href="mailto:shawn@leepm.com">{{ l('联系管理员', 'Contact administrator') }}<ArrowUpRight :size="13"/></a></div>
        </form>
      </div>
      <p class="studio-login-caption">{{ l('每一次认真记录，都是下一次探索的起点。', 'Every thoughtful note is the start of another discovery.') }}</p>
    </section>
    <section v-else-if="!allowed" class="article-state container-custom"><ShieldCheck :size="40"/><h1>{{ l('还差一步，就能开始创作', 'One more step to your studio') }}</h1><p>{{ l('当前账号尚未获得编辑权限，请联系管理员完成授权。', 'Ask the administrator to enable editor access for this account.') }}</p><div class="flex gap-3"><button class="btn btn-primary" @click="refreshSession">{{ l('重新检查', 'Check again') }}</button><button class="btn btn-outline" @click="signOut">{{ l('退出账号', 'Sign out') }}</button></div><p v-if="error" role="alert">{{ error }}</p></section>
    <section v-else class="container-custom studio-workspace">
      <p v-if="designPreview" class="design-preview-banner">{{ l('工作台布局预览 · 所有修改仅保留在本页，不会保存或发布', 'Studio preview · Changes stay on this page and are not published') }}</p>
      <header class="studio-topbar"><div><span class="article-kicker">LEEPM / STUDIO</span><h1>{{ l('文章工作台', 'Article studio') }}</h1><p>{{ l('让想法落笔，让经验被更多人看见。', 'Turn your ideas and experience into stories.') }}</p></div><div class="studio-account"><span><ShieldCheck :size="15"/>{{ l('编辑账号', 'Editor') }}</span><button @click="signOut" :disabled="busy"><LogOut :size="16"/>{{ l('退出', 'Sign out') }}</button></div></header>
      <div v-if="error" role="alert" class="studio-message error mb-5">{{ error }}</div><div v-if="notice" role="status" class="studio-message success mb-5">{{ notice }}</div>
      <ArticleManager v-show="viewMode === 'list'" :articles="articles" :busy="busy" :preview="designPreview" @create="newArticle" @edit="selectArticle" @refresh="refreshArticles"/><template v-if="viewMode === 'edit'"><div class="studio-edit-heading"><button class="article-text-link" :disabled="busy" @click="backToList"><ArrowLeft :size="17"/>{{ l('返回文章管理', 'Back to articles') }}</button><div class="studio-editor-actions"><span class="manager-status" :class="form.status">{{ form.status === 'published' ? l('已发布', 'Published') : l('草稿', 'Draft') }}</span><button class="btn btn-primary" :disabled="busy" @click="save('published')"><Send :size="16"/>{{ busy ? l('处理中…', 'Working…') : form.status === 'published' ? l('更新发布', 'Update article') : l('发布文章', 'Publish article') }}</button><button class="btn btn-outline" :disabled="busy" @click="save('draft')"><Save :size="16"/>{{ form.status === 'published' ? l('下架为草稿', 'Unpublish') : l('保存草稿', 'Save draft') }}</button></div></div><p class="studio-form-guide"><span class="required-mark">*</span> {{ l('为必填项：保存草稿只需标题，发布还需正文。作者、网址和摘要自动补齐；封面、分类、标签可选。', 'Required: drafts need a title; publishing also needs a story. Author, URL and summary are filled automatically. Cover, category and tags are optional.') }}</p><div class="studio-layout studio-edit-layout">
        <div class="studio-writing"><div class="studio-document-bar"><span :class="{ 'is-dirty': dirty }"><Circle :size="8" fill="currentColor"/>{{ dirty ? l('未保存的修改', 'Unsaved changes') : form.id ? l('内容已保存', 'Saved') : l('新的草稿', 'New draft') }}</span><button :disabled="busy" @click="preview = !preview"><Eye v-if="!preview" :size="16"/><PenLine v-else :size="16"/>{{ preview ? l('继续编辑', 'Edit') : l('阅读预览', 'Preview') }}</button></div>
          <ArticleReading v-if="preview" :article="{ ...form, summary: form.summary.trim() || articleSummary(form.content), tags: tags.split(/[,，]/).filter(Boolean) }" compact />
          <fieldset v-else :disabled="busy" class="studio-document"><label class="studio-title-label"><span class="studio-required-label">{{ l('文章标题', 'Article title') }} <b class="required-mark" aria-hidden="true">*</b></span><textarea id="article-title" v-model="form.title" required aria-required="true" :aria-invalid="fieldErrors.includes('title')" rows="2" maxlength="200" :placeholder="l('为你的想法，写一个标题…', 'Give your idea a title…')" class="studio-title-input"></textarea></label><label class="studio-summary-label"><span>{{ l('文章摘要（可选，不填自动从正文提取）', 'Summary (optional, generated from your story)') }}<small>{{ form.summary.length }}/500</small></span><textarea v-model="form.summary" rows="3" maxlength="500" :placeholder="l('留空时自动提取正文前 160 字，也可以自己填写。', 'Leave blank to use the first 160 characters of the story.')"></textarea></label><div class="studio-body-label"><span>{{ l('正文内容', 'Story') }} <b class="required-mark" aria-hidden="true">*</b> <em class="studio-field-hint">{{ l('发布时必填', 'Required to publish') }}</em></span><small>{{ wordCount }} {{ l('字', 'characters') }}</small></div><p v-if="fieldErrors.includes('content')" class="studio-field-error" role="alert">{{ l('请填写正文后再发布；也可以先保存草稿。', 'Add your story before publishing, or save a draft.') }}</p><ArticleEditor v-model="form.content" :disabled="busy" :allow-upload="!designPreview" @uploading="busy = $event"/></fieldset>
        </div>
        <aside class="studio-settings"><h2><SlidersHorizontal :size="18"/>{{ l('发布设置', 'Publication') }}</h2><fieldset :disabled="busy" class="studio-settings-fields">
          <div class="studio-field"><span>{{ l('文章封面', 'Cover image') }}</span><label class="studio-cover-upload"><img v-if="safeUrl(form.cover_url, true)" :src="form.cover_url" alt=""/><template v-else><ImagePlus :size="24"/><strong>{{ l('上传封面', 'Upload cover') }}</strong><small>JPG / PNG / WebP · 5 MB</small></template><input class="sr-only" type="file" accept="image/png,image/jpeg,image/webp,image/gif" :disabled="designPreview || busy" @change="uploadCover"/></label></div>
          <details class="studio-image-url"><summary>{{ l('或使用图片链接', 'Or use an image URL') }}</summary><input v-model="form.cover_url" type="url" class="article-input mt-2" aria-label="Cover URL" placeholder="https://…"/></details>
          <label class="studio-field">{{ l('作者（自动带入，可修改）', 'Author (prefilled, editable)') }}<input v-model="form.author_name" class="article-input" maxlength="100" :placeholder="defaultArticleAuthor(session?.user)"/></label>
          <label class="studio-field">{{ l('分类', 'Category') }}<input v-model="form.category" class="article-input" maxlength="80" :placeholder="l('例如：AI 实践', 'e.g. AI practice')" list="editor-categories"/><datalist id="editor-categories"><option v-for="category in knownCategories" :key="category">{{ category }}</option></datalist></label>
          <label class="studio-field">{{ l('标签', 'Tags') }}<input v-model="tags" class="article-input" maxlength="500" :placeholder="l('多个标签用逗号分隔', 'Separate with commas')"/></label>
          <label class="studio-field">{{ l('文章网址（自动生成）', 'URL slug (generated)') }}<span class="studio-slug-prefix">leepm.com/articles/</span><input id="article-slug" v-model="form.slug" :aria-invalid="fieldErrors.includes('slug')" :disabled="Boolean(form.published_at)" class="article-input" pattern="[a-z0-9]+(-[a-z0-9]+)*" maxlength="120" :placeholder="l('留空自动生成', 'Generated automatically')"/><small>{{ l('无需填写；发布前可自定义小写英文、数字与短横线，发布后固定。', 'No input needed. Customize before publication using lowercase letters, numbers and hyphens; fixed after publishing.') }}</small></label>
        </fieldset><p class="studio-settings-note">{{ l('封面、分类与标签可选。文章网址发布后保持固定。上传图片是公开链接。', 'Cover, category and tags are optional. Published URLs stay fixed; uploaded images are public.') }}</p><router-link v-if="form.status === 'published'" :to="`/articles/${form.slug}`" class="article-text-link">{{ l('查看已发布文章', 'View published article') }}<ArrowUpRight :size="15"/></router-link></aside>
      </div></template>
    </section>
  </main>
</template>
<script setup>
import { computed, ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { onBeforeRouteLeave, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ArticleEditor from '../components/articles/ArticleEditor.vue'
import ArticleReading from '../components/articles/ArticleReading.vue'
import ArticleManager from '../components/articles/ArticleManager.vue'
import avatar from '../assets/images/shawn-avatar.jpg'
import { PenLine, FilePenLine, BookOpen, LockKeyhole, Mail, Eye, EyeOff, ShieldCheck, ArrowRight, ArrowLeft, ArrowUpRight, LoaderCircle, LogOut, Circle, SlidersHorizontal, ImagePlus, Send, Save } from 'lucide-vue-next'
import { supabase } from '../lib/supabase'
import { emptyContent, articleText, safeUrl } from '../lib/articleContent'
import { createArticleSlug, defaultArticleAuthor, articleSummary, prepareArticleForm } from '../lib/articleForm'
import { loginErrorMessage, signInArticleEditor } from '../lib/articleAuth'
import { isEditor, listOwnArticles, getEditableArticle, saveArticle, uploadArticleImage } from '../services/articleService'
const { locale } = useI18n(), l = (zh, en) => locale.value === 'en' ? en : zh
const designPreview = import.meta.env.DEV && useRoute().name === 'article-studio-preview'
const showPassword = ref(false)
const fieldErrors = ref([])
const viewMode = ref('list')
watch(viewMode, () => nextTick(() => window.scrollTo({ top: 0, behavior: 'instant' })))
const capsLock = ref(false)
const updateCapsLock = event => { capsLock.value = event.getModifierState?.('CapsLock') || false }
const session = ref(null), allowed = ref(false), checking = ref(true), busy = ref(false), email = ref(''), password = ref(''), error = ref(''), notice = ref(''), articles = ref([]), preview = ref(false)
const blank = () => ({ id: undefined, title: '', slug: createArticleSlug(), summary: '', author_name: defaultArticleAuthor(session.value?.user), category: '', cover_url: '', content: emptyContent(), status: 'draft', published_at: null })
const form = ref(blank()), tags = ref(''), baseline = ref('')
const snapshot = () => JSON.stringify([form.value, tags.value])
baseline.value = snapshot()
const dirty = computed(() => snapshot() !== baseline.value)
const wordCount = computed(() => articleText(form.value.content).replace(/\s/g, '').length)
const knownCategories = computed(() => [...new Set(articles.value.map(item => item.category).filter(Boolean))])
const mayLeave = () => !dirty.value || window.confirm(l('有未保存的内容，确定离开？', 'Discard unsaved changes?'))
const beforeUnload = event => { if (dirty.value) { event.preventDefault(); event.returnValue = '' } }
onBeforeRouteLeave(mayLeave)
function assign(data) { fieldErrors.value = []; form.value = { ...blank(), ...data }; tags.value = (data.tags || []).join(', '); baseline.value = snapshot(); preview.value = false }
function newArticle() { if (mayLeave()) { assign(blank()); viewMode.value = 'edit'; notice.value = ''; error.value = '' } }
function backToList() { if (mayLeave()) { assign(blank()); viewMode.value = 'list'; error.value = '' } }
async function refreshArticles() {
  if (designPreview || busy.value) return
  busy.value = true; error.value = ''
  try { articles.value = await listOwnArticles() } catch { error.value = l('文章列表加载失败，请重试。', 'Unable to load articles. Please retry.') } finally { busy.value = false }
}
async function refreshSession() {
  checking.value = true
  try { const result = await supabase.auth.getSession(); if (result.error) throw result.error; session.value = result.data.session; allowed.value = session.value ? await isEditor() : false; if (allowed.value) { articles.value = await listOwnArticles(); if (!form.value.id && !dirty.value) assign(blank()) } }
  catch (e) { error.value = e.message }
  finally { checking.value = false }
}
async function login() {
  if (busy.value || !supabase) return
  busy.value = true; error.value = ''
  try { await signInArticleEditor(supabase, email.value, password.value); password.value = ''; showPassword.value = false; capsLock.value = false; await refreshSession() }
  catch (e) { error.value = loginErrorMessage(e, locale.value) }
  finally { busy.value = false }
}
async function signOut() {
  if (designPreview) { notice.value = l('这是本地布局预览，无需退出账号。', 'This is a local preview, not an account session.'); return }
  if (!mayLeave()) return
  const { error: signOutError } = await supabase.auth.signOut()
  if (signOutError) { error.value = signOutError.message; return }
  session.value = null; allowed.value = false; assign(blank()); articles.value = []; notice.value = ''
}
async function selectArticle(id) {
  if (!mayLeave()) return
  busy.value = true; error.value = ''; notice.value = ''
  try { assign(designPreview ? articles.value.find(item => item.id === id) : await getEditableArticle(id)); viewMode.value = 'edit' } catch (e) { error.value = e.message } finally { busy.value = false }
}
async function uploadCover(event) {
  const file = event.target.files?.[0]; if (!file) return
  busy.value = true; error.value = ''
  try { form.value.cover_url = await uploadArticleImage(file) } catch (e) { error.value = e.message } finally { busy.value = false; event.target.value = '' }
}
async function save(status) {
  error.value = ''; notice.value = ''
  const prepared = prepareArticleForm(form.value, status, session.value?.user)
  fieldErrors.value = prepared.errors
  if (prepared.errors.length) {
    const messages = { title: l('请填写文章标题。', 'Enter an article title.'), slug: l('自定义网址格式不正确：只能用小写英文、数字和短横线；也可以清空后自动生成。', 'Use lowercase letters, numbers and hyphens for a custom URL, or clear it to generate one.'), content: l('发布前请填写正文；未完成时可先保存草稿。', 'Add a story before publishing, or save a draft.') }
    error.value = prepared.errors.map(key => messages[key]).join(' ')
    if (prepared.errors[0] === 'content') document.querySelector('.studio-document [contenteditable="true"]')?.focus()
    else document.getElementById(prepared.errors[0] === 'slug' ? 'article-slug' : 'article-title')?.focus()
    return
  }
  if (form.value.cover_url && !safeUrl(form.value.cover_url, true)) { error.value = l('封面必须是有效的 HTTPS 图片地址。', 'Use a valid HTTPS cover URL.'); return }
  if (designPreview) {
    const saved = { ...prepared.article, status, id: form.value.id || crypto.randomUUID(), updated_at: new Date().toISOString(), published_at: status === 'published' ? (form.value.published_at || new Date().toISOString()) : form.value.published_at, tags: tags.value.split(/[,，]/).map(s => s.trim()).filter(Boolean) }
    articles.value = [saved, ...articles.value.filter(a => a.id !== saved.id)]
    assign(saved); notice.value = l('演示内容已更新，仅保留在当前页面，不会写入数据库。', 'Demo updated on this page only. Nothing was written to the database.')
    return
  }
  if (form.value.status === 'published' && status === 'draft' && !window.confirm(l('确定下架这篇文章？确认后公开页面将无法访问，内容保留为草稿。', 'Unpublish this article? The public page will become unavailable; the draft is retained.'))) return
  busy.value = true
  try {
    const { id, title, slug, summary, author_name, category, cover_url, content } = prepared.article
    const saved = await saveArticle({ id, title: title.trim(), slug, summary: summary.trim(), author_name: author_name.trim(), category: category.trim(), cover_url, content, status, tags: [...new Set(tags.value.split(/[,，]/).map(s => s.trim()).filter(Boolean))].slice(0, 20) })
    assign(saved)
    notice.value = status === 'published' ? l('文章已发布，读者现在可以访问，无需同步或重新构建。', 'Published. Readers can access the article now; no rebuild needed.') : l('草稿已保存，仅编辑可见。', 'Draft saved. Visible to editors only.')
    try { articles.value = await listOwnArticles() } catch { notice.value += l('列表刷新失败，请返回管理页重试。', ' List refresh failed. Retry from the management page.') }
  } catch (e) { error.value = e.code === '23505' ? l('这个文章网址已被使用，请更换。', 'This URL slug is already in use.') : e.message }
  finally { busy.value = false }
}
let subscription
onMounted(async () => {
  window.addEventListener('beforeunload', beforeUnload)
  if (designPreview) {
    const sample = (await import('../content/articleDesignPreview')).default
    session.value = { user: {} }; allowed.value = true
    articles.value = [
      { ...sample, id: 'demo-1', title: '从一个想法开始，让 AI 真正走进日常工作', status: 'published', published_at: '2026-10-11T02:00:00Z', updated_at: '2026-10-11T02:00:00Z' },
      { ...sample, id: 'demo-2', slug: 'open-source-notes', title: '开源项目实践：从试用到真正落地', category: '开源实践', status: 'draft', published_at: null, updated_at: '2026-10-10T08:00:00Z' },
      { ...sample, id: 'demo-3', slug: 'product-notes', title: '把复杂功能做简单的一些思考', category: '产品思考', status: 'draft', published_at: null, updated_at: '2026-10-09T06:00:00Z' }
    ]
    checking.value = false; return
  }
  if (!supabase) { checking.value = false; return }
  await refreshSession()
  subscription = supabase.auth.onAuthStateChange((event, current) => {
    if (event === 'SIGNED_OUT') { session.value = null; allowed.value = false }
    else if (current) session.value = current
  }).data.subscription
})
onBeforeUnmount(() => { window.removeEventListener('beforeunload', beforeUnload); subscription?.unsubscribe() })
</script>
