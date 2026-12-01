<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { navigation } from '@/config/navigation.js'
import { site } from '@/config/site.js'
const open = ref(false), activeMenu = ref(''), route = useRoute()
function onKey(event){ if(event.key==='Escape'){open.value=false;activeMenu.value=''} }
onMounted(()=>window.addEventListener('keydown',onKey));onBeforeUnmount(()=>window.removeEventListener('keydown',onKey))
</script>
<template>
<a class="skip-link" href="#main-content">跳到主要内容</a>
<header class="header"><div class="container-custom header-inner">
<RouterLink class="brand" to="/" aria-label="返回首页"><span><strong>{{site.shortName}}</strong><small>SMART SHIPPING</small></span></RouterLink>
<button class="menu-toggle" type="button" :aria-expanded="open" aria-controls="primary-navigation" @click="open=!open">{{open?'关闭':'菜单'}}<span aria-hidden="true">{{open?'×':'☰'}}</span></button>
<nav id="primary-navigation" class="nav" :class="{ 'nav--open':open }" aria-label="主导航"><div v-for="item in navigation" :key="item.to+item.label" class="nav-item" @keydown.esc.stop="activeMenu=''">
<RouterLink :to="item.to" :aria-current="route.path===item.to?'page':undefined" @click="open=false">{{item.label}}</RouterLink>
<button v-if="item.children" class="submenu-toggle" type="button" :aria-expanded="activeMenu===item.label" :aria-label="`展开${item.label}子菜单`" @click="activeMenu=activeMenu===item.label?'':item.label">⌄</button>
<div v-if="item.children" class="submenu" :class="{'submenu--open':activeMenu===item.label}" :aria-hidden="activeMenu!==item.label"><RouterLink v-for="child in item.children" :key="child.to+child.label" :to="child.to" @click="open=false;activeMenu=''">{{child.label}}</RouterLink></div>
</div></nav></div></header>
</template>
<style scoped>
.header{height:var(--header-height);position:sticky;top:0;z-index:20;background:#fff;border-bottom:1px solid #e4eaf0}.header-inner{height:100%;display:flex;align-items:center;justify-content:space-between;gap:24px}.brand{display:flex;align-items:center;text-decoration:none;color:var(--color-primary);min-width:max-content}.brand strong{display:block;font-size:1.05rem}.brand small{display:block;font-size:.58rem;letter-spacing:.12em;color:#728091}.nav{height:100%;display:flex;align-items:center;gap:clamp(10px,2vw,30px)}.nav-item{height:100%;display:flex;align-items:center;position:relative}.nav-item>a,.submenu a{text-decoration:none}.nav-item>a{padding:12px 2px;color:#303b46}.nav-item>a.router-link-active{color:var(--color-accent);font-weight:700}.submenu-toggle{border:0;background:transparent;color:var(--color-primary);padding:10px}.submenu{display:none;position:absolute;top:calc(100% - 2px);left:0;min-width:150px;padding:8px;background:#fff;box-shadow:0 8px 24px #12395d22;border:1px solid #e4eaf0}.submenu--open{display:grid}.submenu a{padding:8px 10px}.submenu a:hover{background:var(--color-surface)}.menu-toggle{display:none}
@media(min-width:768px){.nav-item:hover .submenu,.nav-item:focus-within .submenu{display:grid}}
@media(max-width:767px){.menu-toggle{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid #d4dee8;background:#fff;color:var(--color-primary)}.nav{display:none;position:absolute;top:var(--header-height);left:0;right:0;height:auto;padding:10px var(--container-gutter) 18px;background:#fff;border-bottom:1px solid #e4eaf0;box-shadow:0 12px 24px #12395d12;align-items:stretch;flex-direction:column;gap:0}.nav--open{display:flex}.nav-item{height:auto;min-height:44px;flex-wrap:wrap;border-bottom:1px solid #edf1f5}.nav-item>a{flex:1;padding:10px 2px}.submenu-toggle{min-width:44px}.submenu{position:static;flex-basis:100%;box-shadow:none;border:0;padding-left:12px}.submenu--open{display:grid}}
</style>
