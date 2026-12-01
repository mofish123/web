<script>
import { h } from 'vue'
import { RouterView } from 'vue-router'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
export default { setup() { return () => h('div', { class: 'site-shell' }, [h(TheHeader), h('main', { id: 'main-content', tabindex: '-1' }, [h(RouterView)]), h(TheFooter)]) } }
</script>
