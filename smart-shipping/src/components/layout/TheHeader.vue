<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { navigation } from '@/config/navigation.js'
import { site } from '@/config/site.js'

const route = useRoute()
const open = ref(false)
const activeMenu = ref('')
const header = ref(null)
const menuToggle = ref(null)

const isDesktop = () => window.matchMedia('(min-width: 768px)').matches
const isSection = item => item.to === '/' ? route.path === '/' : route.path === item.to || route.path.startsWith(`${item.to}/`)
const isCurrent = to => (to.includes('#') ? route.path + route.hash === to : !route.hash && route.path === to)
const submenuId = index => `submenu-${index}`

function closeAll() {
  open.value = false
  activeMenu.value = ''
}
function toggleMenu(event, label) {
  if (event.pointerType === 'mouse' && isDesktop()) { activeMenu.value = label; return }
  activeMenu.value = activeMenu.value === label ? '' : label
}
// 只有鼠标悬停会自动展开；触屏和键盘用箭头按钮，避免悬停与点击互相抵消。
function onPointer(event, label) {
  if (event.pointerType !== 'mouse' || !isDesktop()) return
  activeMenu.value = event.type === 'pointerenter' ? label : ''
}
// 桌面下拉在焦点移出时收起。
function onFocusOut(event, label) {
  if (isDesktop() && activeMenu.value === label && !event.currentTarget.contains(event.relatedTarget)) activeMenu.value = ''
}
async function focusSubmenu(event, label) {
  const item = event.currentTarget.closest('.nav-item')
  activeMenu.value = label
  await nextTick()
  item.querySelector('.submenu a')?.focus()
}
function moveInSubmenu(event, step) {
  const links = [...event.currentTarget.querySelectorAll('a')]
  const index = links.indexOf(document.activeElement)
  links[(index + step + links.length) % links.length]?.focus()
}
function onKey(event) {
  if (event.key !== 'Escape') return
  if (activeMenu.value) {
    const item = document.activeElement?.closest?.('.nav-item')
    activeMenu.value = ''
    item?.querySelector('.submenu-toggle')?.focus()
  } else if (open.value) {
    open.value = false
    menuToggle.value?.focus()
  }
}
function onOutside(event) {
  if (!header.value?.contains(event.target)) closeAll()
}

watch(() => route.fullPath, closeAll)
onMounted(() => {
  window.addEventListener('keydown', onKey)
  document.addEventListener('pointerdown', onOutside)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.removeEventListener('pointerdown', onOutside)
})
</script>

<template>
  <a class="skip-link" href="#main-content">跳到主要内容</a>
  <header ref="header" class="header">
    <div class="container-custom header-inner">
      <RouterLink class="brand" to="/" :aria-label="`${site.shortName}，返回首页`">
        <img v-if="site.logo" class="brand__logo" :src="site.logo" alt="" />
        <span><strong>{{ site.shortName }}</strong><small>SMART SHIPPING</small></span>
      </RouterLink>
      <button ref="menuToggle" class="menu-toggle" type="button" :aria-expanded="open" aria-controls="primary-navigation" @click="open = !open">{{ open ? '关闭' : '菜单' }}<span aria-hidden="true">{{ open ? '×' : '☰' }}</span></button>
      <nav id="primary-navigation" class="nav" :class="{ 'nav--open': open }" aria-label="主导航">
        <div
          v-for="(item, index) in navigation" :key="item.label" class="nav-item"
          @pointerenter="item.children && onPointer($event, item.label)"
          @pointerleave="item.children && onPointer($event, item.label)"
          @focusout="item.children && onFocusOut($event, item.label)"
        >
          <RouterLink class="nav-link" :class="{ 'nav-link--active': isSection(item) }" :to="item.to" :aria-current="isCurrent(item.to) ? 'page' : isSection(item) ? 'true' : undefined" @click="closeAll">{{ item.label }}</RouterLink>
          <template v-if="item.children?.length">
            <button
              class="submenu-toggle" type="button" :aria-expanded="activeMenu === item.label" :aria-controls="submenuId(index)" :aria-label="`${item.label}子菜单`"
              @click="toggleMenu($event, item.label)" @keydown.down.prevent="focusSubmenu($event, item.label)"
            ><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" /></svg></button>
            <div :id="submenuId(index)" class="submenu" :class="{ 'submenu--open': activeMenu === item.label }" @keydown.down.prevent="moveInSubmenu($event, 1)" @keydown.up.prevent="moveInSubmenu($event, -1)">
              <RouterLink v-for="child in item.children" :key="child.to" :to="child.to" :aria-current="isCurrent(child.to) ? 'page' : undefined" @click="closeAll">{{ child.label }}</RouterLink>
            </div>
          </template>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header{height:var(--header-height);position:sticky;top:0;z-index:20;background:#fff;border-bottom:1px solid #e4eaf0}.header-inner{height:100%;display:flex;align-items:center;justify-content:space-between;gap:24px}.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--color-primary);min-width:max-content}.brand__logo{height:40px;width:auto}.brand strong{display:block;font-size:1.05rem}.brand small{display:block;font-size:.75rem;letter-spacing:.06em;color:#5d6873}.nav{height:100%;display:flex;align-items:center;gap:clamp(10px,2vw,30px)}.nav-item{height:100%;display:flex;align-items:center;position:relative}.nav-link,.submenu a{text-decoration:none}.nav-link{padding:12px 2px;color:#303b46;white-space:nowrap}.nav-link:hover{color:var(--color-accent)}.nav-link--active{color:var(--color-accent);font-weight:700}.submenu-toggle{display:grid;place-items:center;min-width:32px;min-height:44px;border:0;background:transparent;color:var(--color-primary)}.submenu-toggle svg{transition:transform .18s}.submenu-toggle[aria-expanded=true] svg{transform:rotate(180deg)}.submenu{display:none;position:absolute;top:calc(100% - 1px);right:0;min-width:150px;padding:8px;background:#fff;box-shadow:0 8px 24px #12395d22;border:1px solid #e4eaf0}.submenu--open{display:grid}.submenu a{padding:9px 12px;color:#303b46}.submenu a:hover{background:var(--color-surface)}.submenu a[aria-current=page]{color:var(--color-accent);font-weight:700}.menu-toggle{display:none}
@media(max-width:767px){.menu-toggle{display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 12px;border:1px solid #d4dee8;background:#fff;color:var(--color-primary)}.nav{display:none;position:absolute;top:var(--header-height);left:0;right:0;height:auto;max-height:calc(100vh - var(--header-height));overflow-y:auto;padding:10px var(--container-gutter) 18px;background:#fff;border-bottom:1px solid #e4eaf0;box-shadow:0 12px 24px #12395d12;align-items:stretch;flex-direction:column;gap:0}.nav--open{display:flex}.nav-item{height:auto;min-height:44px;flex-wrap:wrap;border-bottom:1px solid #edf1f5}.nav-link{flex:1;padding:10px 2px}.submenu-toggle{min-width:48px}.submenu{position:static;flex-basis:100%;box-shadow:none;border:0;padding:0 0 8px 12px}.submenu a{min-height:44px}}
</style>
