import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'
const dist = resolve(process.argv[2] || 'dist')
const runtime = resolve(process.argv[3] || 'dist-ssr')
await mkdir(runtime, { recursive: true })
const template = await readFile(join(dist, 'index.html'), 'utf8')
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8')
// Bundle the public templates as a module; no runtime filesystem/CWD assumptions.
await writeFile(join(runtime, 'runtime-assets.js'), `export const template = ${JSON.stringify(template)};\nexport const sitemap = ${JSON.stringify(sitemap)};\n`)
// Fail deployment early if the dynamic rendering bundle was not built.
await readFile(join(runtime, 'entry-articles-server.js'))
