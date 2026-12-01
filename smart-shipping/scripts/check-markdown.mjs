import assert from 'node:assert/strict'
import config from '../vite.config.js'
process.env.NODE_ENV='development'
const plugins=Array.isArray(config.plugins)?config.plugins.flat(Infinity):[]
const markdownPlugin=plugins.find(plugin=>plugin?.name==='company-markdown-content')
assert.ok(markdownPlugin,'Markdown Vite plugin is configured')
const source=`---\nid: sanitizer-check\ntitle: "Check"\nshortDescription: "Check"\nimage: ""\nimageAlt: ""\npublished: true\n---\n\n# Safe heading\n\n<script>alert(1)</script>\n\n[unsafe](javascript:alert(2))\n\n[external](https://example.invalid/)\n`
const result=await markdownPlugin.transform(source,'src/modules/research/content/innovation/sanitizer-check.md?raw')
const code=typeof result==='string'?result:result.code
const parsed=JSON.parse(code.slice('export default '.length))
assert.equal(parsed.frontmatter.id,'sanitizer-check')
assert.match(parsed.html,/Safe heading/)
assert.doesNotMatch(parsed.html,/<script\b/i)
assert.equal(parsed.html.includes('href='),false)
console.log('Markdown check passed: frontmatter parsing, HTML safety, and external-link filtering.')
