import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import MarkdownIt from 'markdown-it'
import yaml from 'js-yaml'
import sanitizeHtml from 'sanitize-html'
const root=path.dirname(fileURLToPath(import.meta.url))
const md=new MarkdownIt({html:false,linkify:false,typographer:true})
const allowedTags=[...sanitizeHtml.defaults.allowedTags,'img','h1','h2','h3','figure','figcaption']
const allowedAttributes={...sanitizeHtml.defaults.allowedAttributes,a:['href','name','target','rel'],img:['src','alt','title','width','height','loading']}
// 内容目录下的 Markdown 在构建时校验；出错信息带文件路径，构建直接失败。
export function validateContent(file,f){
  const match=file.replaceAll('\\','/').match(/\/modules\/[^/]+\/content\/(products|solutions|innovation)\/([^/]+)\.md$/)
  if(!match)return
  const [,kind,name]=match,errors=[]
  const required=['id','title','shortDescription','image','imageAlt',...(kind==='products'?['categoryId']:[])]
  for(const key of required)if(typeof f[key]!=='string')errors.push(`${key} must be a string`)
  if(typeof f.published!=='boolean')errors.push('published must be true or false')
  if(f.id!==name)errors.push(`id "${f.id}" must match file name "${name}"`)
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(f.id)))errors.push('id must use lower-case letters, digits and hyphens')
  if(f.order!==undefined&&!Number.isFinite(f.order))errors.push('order must be a number')
  for(const key of ['images','features','specifications','useCases'])if(f[key]!==undefined&&!Array.isArray(f[key]))errors.push(`${key} must be a list`)
  for(const src of [f.image,...(Array.isArray(f.images)?f.images:[])])if(src&&!String(src).startsWith('/media/'))errors.push(`image "${src}" must start with /media/`)
  if(errors.length)throw new Error(`Invalid content in ${file}: ${errors.join('; ')}`)
}
function markdownContent(){return{
  name:'company-markdown-content',enforce:'pre',
  transform(source,id){
    if(!id.includes('.md?raw'))return null
    const file=id.split('?')[0]
    if(source.startsWith('export default '))source=JSON.parse(source.slice('export default '.length).trim())
    source=source.replace(/^\uFEFF/,'')
    const lines=source.split(/\r?\n/)
    const delimiter=lines.indexOf('---',1)
    if(lines[0]!=='---'||delimiter<0)throw new Error(`Markdown frontmatter missing: ${file}: ${JSON.stringify(source.slice(0,60))}`)
    const yamlSource=lines.slice(1,delimiter).join('\n')
    const content=lines.slice(delimiter+1).join('\n')
    let frontmatter
    try{frontmatter=yaml.load(yamlSource,{schema:yaml.JSON_SCHEMA})??{}}
    catch(error){throw new Error(`Invalid Markdown frontmatter in ${file}: ${error.message}`)}
    validateContent(file,frontmatter)
    if(process.env.NODE_ENV==='production'&&frontmatter.published!==true){
      const privateFields={id:'unpublished',categoryId:'unpublished',title:'',shortDescription:'',image:'',imageAlt:'',published:false}
      return `export default Object.freeze({frontmatter:${JSON.stringify(privateFields)},content:"",html:""})`
    }
    const html=sanitizeHtml(md.render(content),{allowedTags,allowedAttributes,allowedSchemes:[],allowProtocolRelative:false,disallowedTagsMode:'discard',transformTags:{img:sanitizeHtml.simpleTransform('img',{loading:'lazy'})}})
    return `export default ${JSON.stringify({frontmatter,content,html})}`
  }
}}
export default defineConfig({plugins:[markdownContent(),vue()],resolve:{alias:{'@':path.resolve(root,'src')}},css:{postcss:{plugins:[(await import('tailwindcss')).default(),(await import('autoprefixer')).default()]}},build:{outDir:'dist',emptyOutDir:true,sourcemap:false}})

