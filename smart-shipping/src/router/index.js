import { createRouter, createWebHistory } from 'vue-router'
import { setPageMeta } from '@/config/pageMeta.js'

const routes = [
{path:'/',name:'home',component:()=>import('@/views/HomeView.vue'),meta:{title:'',description:'面向智能航行、智能机舱与船岸协同的船舶技术，浏览产品信息、解决方案、科技创新与企业介绍。'}},
{path:'/products',name:'products',component:()=>import('@/modules/business/pages/ProductsView.vue'),meta:{title:'产品信息',description:'按分类浏览船舶智能化产品信息。'}},
{path:'/products/:id',name:'product-detail',component:()=>import('@/modules/business/pages/ProductDetailView.vue'),props:true,meta:{title:'产品详情',description:'产品介绍、特性、参数与应用场景。'}},
{path:'/solutions',name:'solutions',component:()=>import('@/modules/business/pages/SolutionsView.vue'),meta:{title:'解决方案',description:'船舶智能化相关的行业需求、系统方案与应用场景。'}},
{path:'/solutions/:id',name:'solution-detail',component:()=>import('@/modules/business/pages/SolutionDetailView.vue'),props:true,meta:{title:'方案详情',description:'行业背景、系统组成与应用场景。'}},
{path:'/innovation',name:'innovation',component:()=>import('@/modules/research/pages/InnovationView.vue'),meta:{title:'科技创新',description:'智能船舶相关的研究方向、核心技术与成果。'}},
{path:'/innovation/:id',name:'innovation-detail',component:()=>import('@/modules/research/pages/InnovationDetailView.vue'),props:true,meta:{title:'创新详情',description:'研究方向、技术架构与成果应用。'}},
{path:'/team',name:'team',component:()=>import('@/modules/research/pages/TeamView.vue'),meta:{title:'团队信息',description:'团队简介、成员与研发环境信息。'}},
{path:'/about',name:'about',component:()=>import('@/modules/research/pages/AboutView.vue'),meta:{title:'关于我们',description:'企业概览、关注领域与联系方式。'}},
{path:'/:pathMatch(.*)*',name:'not-found',component:()=>import('@/views/NotFoundView.vue'),meta:{title:'页面未找到',description:'没有找到这个页面，可返回首页继续浏览。'}}]

const router=createRouter({
  history:createWebHistory(),
  routes,
  scrollBehavior(to,from,saved){
    if(saved)return saved
    if(to.hash){
      const header=document.querySelector('.header')?.offsetHeight??0
      const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return{el:to.hash,top:header+16,behavior:reduced?'auto':'smooth'}
    }
    // 只改筛选参数时保持当前滚动位置。
    if(from.matched.length&&to.path===from.path&&to.fullPath!==from.fullPath&&!from.hash)return false
    return{top:0}
  },
})

router.afterEach((to,from)=>{
  // 同一页面内只改锚点或筛选参数时，保留页面自己设置的标题。
  if(from.matched.length&&to.path===from.path)return
  setPageMeta(to.meta)
})

export default router
