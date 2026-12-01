import { exampleAbout, exampleInnovations, exampleTeamMembers } from '../data/preview.js'
import team from '../content/team.json'
import aboutDocument from '../content/about.md?raw'
const innovationFiles = import.meta.glob(['../content/innovation/*.md', '!../content/innovation/example-*.md'], { query:'?raw', import:'default', eager:true })
function readInnovations(){
  const published = Object.entries(innovationFiles).map(([file,parsed])=>{
    const f=parsed.frontmatter??{},id=f.id??file.split('/').at(-1).replace('.md','')
    const missing=['id','title','shortDescription','image','imageAlt','published'].filter(key=>f[key]===undefined)
    if(missing.length)throw new Error(`${file}: missing required frontmatter ${missing.join(', ')}`)
    return {...f,id,featured:f.featured??false,order:f.order??100,htmlContent:parsed.html}
  }).filter(item=>item.published===true).sort((a,b)=>a.order-b.order||a.id.localeCompare(b.id))
  return import.meta.env.DEV ? [...published, ...exampleInnovations] : published
}
export const getInnovations=readInnovations
export const getInnovationById=id=>readInnovations().find(item=>item.id===id)??null
export const getTeamMembers=()=>{
  const published=team.filter(member=>member.published===true).sort((a,b)=>(a.order??100)-(b.order??100)||a.id.localeCompare(b.id))
  return import.meta.env.DEV ? [...published, ...exampleTeamMembers] : published
}
export const getAbout=()=>{
  if(import.meta.env.DEV)return exampleAbout
  return aboutDocument.frontmatter?.published===true?{...aboutDocument.frontmatter,htmlContent:aboutDocument.html}:null
}

