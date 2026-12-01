import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import config, { validateContent } from '../vite.config.js'
process.env.NODE_ENV='development'
const plugins=Array.isArray(config.plugins)?config.plugins.flat(Infinity):[]
const markdownPlugin=plugins.find(plugin=>plugin?.name==='company-markdown-content')
assert.ok(markdownPlugin,'Markdown Vite plugin is configured')
const id='src/modules/research/content/innovation/sanitizer-check.md'
const base=`id: sanitizer-check\ntitle: "Check"\nshortDescription: "Check"\nimage: ""\nimageAlt: ""\npublished: true`
const run=source=>markdownPlugin.transform(source,`/${id}?raw`)
const result=await run(`---\n${base}\n---\n\n# Safe heading\n\n<script>alert(1)</script>\n\n[unsafe](javascript:alert(2))\n\n[external](https://example.invalid/)\n\n![pic](/media/research/a.webp)\n`)
const code=typeof result==='string'?result:result.code
const parsed=JSON.parse(code.slice('export default '.length))
assert.equal(parsed.frontmatter.id,'sanitizer-check')
assert.match(parsed.html,/Safe heading/)
assert.doesNotMatch(parsed.html,/<script\b/i)
assert.equal(parsed.html.includes('href='),false)
assert.match(parsed.html,/<img[^>]+loading="lazy"/)

// 每种错误都必须中断构建，并在信息里写明文件。
const named=/sanitizer-check\.md/
assert.throws(()=>run('no frontmatter'),named)
assert.throws(()=>run(`---\nid: [broken\n---\n`),named)
assert.throws(()=>run(`---\n${base.replace('title: "Check"\n','')}\n---\n`),named)
assert.throws(()=>run(`---\n${base.replace('id: sanitizer-check','id: other-id')}\n---\n`),named)
assert.throws(()=>run(`---\n${base.replace('image: ""','image: "https://example.invalid/a.png"')}\n---\n`),named)
assert.throws(()=>validateContent('/src/modules/business/content/products/a.md',{id:'a',title:'a',shortDescription:'a',image:'',imageAlt:'',published:true}),/categoryId/)

// 检查仓库里的全部内容文件，包括未发布的。
let count=0
for(const module of ['business','research']){
  const root=path.resolve('src/modules',module,'content')
  if(!fs.existsSync(root))continue
  for(const file of fs.readdirSync(root,{recursive:true})){
    if(!String(file).endsWith('.md'))continue
    const full=path.join(root,String(file))
    await markdownPlugin.transform(fs.readFileSync(full,'utf8'),`${full}?raw`)
    count++
  }
}
console.log(`Markdown check passed: frontmatter parsing, HTML safety, link filtering, lazy images, errors name the file; ${count} content files valid.`)
