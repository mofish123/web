import { getInnovations, getTeamMembers, getAbout } from './services/research.js'
export function getResearchSummary(){
  const innovations=getInnovations().filter(item=>item.featured).map(item=>({id:`innovation-${item.id}`,title:item.title,description:item.shortDescription,image:item.image||'',imageAlt:item.imageAlt||'',to:`/innovation/${item.id}`,order:item.order??100})).sort((a,b)=>a.order-b.order||a.id.localeCompare(b.id))
  const members=getTeamMembers()
  const team=members.length?{id:'team-overview',title:'团队信息',description:'了解团队成员与研发环境。',image:'',imageAlt:'',to:'/team',order:100}:null
  const about=getAbout()
  const aboutSummary=about?{id:'about-overview',title:about.title,description:about.shortDescription||'',image:about.image||'',imageAlt:about.imageAlt||'',to:'/about',order:about.order??100}:null
  return {innovations,team,about:aboutSummary}
}
