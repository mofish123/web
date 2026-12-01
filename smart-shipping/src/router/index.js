import { createRouter, createWebHistory } from 'vue-router'
const routes = [
{path:'/',name:'home',component:()=>import('@/views/HomeView.vue'),meta:{title:'首页'}},
{path:'/products',name:'products',component:()=>import('@/modules/business/pages/ProductsView.vue'),meta:{title:'产品信息'}},
{path:'/products/:id',name:'product-detail',component:()=>import('@/modules/business/pages/ProductDetailView.vue'),props:true,meta:{title:'产品详情'}},
{path:'/solutions',name:'solutions',component:()=>import('@/modules/business/pages/SolutionsView.vue'),meta:{title:'解决方案'}},
{path:'/solutions/:id',name:'solution-detail',component:()=>import('@/modules/business/pages/SolutionDetailView.vue'),props:true,meta:{title:'方案详情'}},
{path:'/innovation',name:'innovation',component:()=>import('@/modules/research/pages/InnovationView.vue'),meta:{title:'科技创新'}},
{path:'/innovation/:id',name:'innovation-detail',component:()=>import('@/modules/research/pages/InnovationDetailView.vue'),props:true,meta:{title:'创新详情'}},
{path:'/team',name:'team',component:()=>import('@/modules/research/pages/TeamView.vue'),meta:{title:'团队信息'}},
{path:'/about',name:'about',component:()=>import('@/modules/research/pages/AboutView.vue'),meta:{title:'关于我们'}},
{path:'/:pathMatch(.*)*',name:'not-found',component:()=>import('@/views/NotFoundView.vue'),meta:{title:'页面未找到'}}]
const router=createRouter({history:createWebHistory(),routes,scrollBehavior(to,_from,saved){if(saved)return saved;if(to.hash)return{el:to.hash,top:96,behavior:'smooth'};return{top:0}}})
router.afterEach(to=>{document.title=`${to.meta.title||'页面'} · 企业官网`})
export default router
