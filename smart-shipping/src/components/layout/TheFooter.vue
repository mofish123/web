<script setup>
import { RouterLink } from 'vue-router'
import { navigation } from '@/config/navigation.js'
import { site } from '@/config/site.js'
</script>

<template>
  <footer class="footer">
    <div class="container-custom footer-grid">
      <div class="footer-brand"><strong>{{ site.companyName || site.shortName }}</strong><span>SMART SHIPPING</span><p>智能船舶相关产品、方案与行业技术信息。</p></div>
      <div><h2>栏目导航</h2><nav aria-label="页脚导航"><RouterLink v-for="item in navigation" :key="item.to" :to="item.to">{{ item.label }}</RouterLink></nav></div>
      <div><h2>联系入口</h2><RouterLink to="/about#contact">联系我们</RouterLink><p v-if="site.phone">{{ site.phone }}</p><p v-if="site.email">{{ site.email }}</p><p v-if="site.address">{{ site.address }}</p></div>
    </div>
    <div class="container-custom copyright">© {{ new Date().getFullYear() }} {{ site.companyName || site.shortName }}<span v-if="site.icpNumber"> · <a href="https://beian.miit.gov.cn/" target="_blank" rel="noreferrer">{{ site.icpNumber }}</a></span><span v-if="site.policeNumber"> · <a v-if="site.policeUrl" :href="site.policeUrl" target="_blank" rel="noreferrer">{{ site.policeNumber }}</a><template v-else>{{ site.policeNumber }}</template></span></div>
  </footer>
</template>

<style scoped>
.footer{background:#092840;color:#eaf1f7;padding:42px 0 18px}.footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:32px}.footer-brand strong{display:block;font-size:1.2rem}.footer-brand>span{display:block;margin-top:3px;color:#a9c2d3;font-size:.75rem;letter-spacing:.16em}.footer h2{font-size:1rem;margin:0 0 10px}.footer p{color:#cad5df}.footer nav{display:grid;gap:7px}.footer a{color:#fff;text-decoration:none}.footer a:hover{text-decoration:underline;text-underline-offset:3px}.copyright{border-top:1px solid #ffffff30;margin-top:28px;padding-top:14px;font-size:.86rem;color:#cad5df}@media(max-width:640px){.footer-grid{grid-template-columns:1fr;gap:18px}}
</style>
