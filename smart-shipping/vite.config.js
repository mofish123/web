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
    if(process.env.NODE_ENV==='production'&&frontmatter.published!==true){
      const privateFields={id:'unpublished',categoryId:'unpublished',title:'',shortDescription:'',image:'',imageAlt:'',published:false}
      return `export default Object.freeze({frontmatter:${JSON.stringify(privateFields)},content:"",html:""})`
    }
    const html=sanitizeHtml(md.render(content),{allowedTags,allowedAttributes,allowedSchemes:[],allowProtocolRelative:false,disallowedTagsMode:'discard'})
    return `export default ${JSON.stringify({frontmatter,content,html})}`
  }
}}
export default defineConfig({plugins:[markdownContent(),vue()],resolve:{alias:{'@':path.resolve(root,'src')}},css:{postcss:{plugins:[(await import('tailwindcss')).default(),(await import('autoprefixer')).default()]}},build:{outDir:'dist',emptyOutDir:true,sourcemap:false}})

