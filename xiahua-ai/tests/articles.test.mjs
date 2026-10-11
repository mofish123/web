import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'node:http'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { renderArticle, safeUrl, articleText } from '../src/lib/articleContent.js'
import { loginErrorMessage, signInArticleEditor } from '../src/lib/articleAuth.js'
import { createArticleSlug, defaultArticleAuthor, articleSummary, prepareArticleForm } from '../src/lib/articleForm.js'
const execute = promisify(execFile)

test('article form generates optional fields and separates draft and publish requirements', () => {
  const form = { title: ' 测试 ', author_name: '', slug: '', summary: '', content: { type: 'doc', content: [] } }
  const draft = prepareArticleForm(form, 'draft', { user_metadata: { display_name: '作者' } })
  assert.deepEqual(draft.errors, [])
  assert.equal(draft.article.author_name, '作者')
  assert.match(draft.article.slug, /^article-[a-f0-9-]+$/)
  assert.notEqual(createArticleSlug(), createArticleSlug())
  assert.deepEqual(prepareArticleForm(form, 'published').errors, ['content'])
  assert.deepEqual(prepareArticleForm({ ...form, title: '', slug: 'BAD URL' }, 'draft').errors, ['title', 'slug'])
  const content = { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: '正文'.repeat(100) }] }] }
  assert.equal(articleSummary(content).length, 160)
  const publish = prepareArticleForm({ ...form, content }, 'published')
  assert.deepEqual(publish.errors, [])
  assert.equal(publish.article.summary.length, 160)
  assert.equal(prepareArticleForm({ ...form, slug: 'custom-url', summary: '手写摘要', author_name: '作者', content }, 'published').article.slug, 'custom-url')
  assert.equal(defaultArticleAuthor(null), 'leepm')
})

test('editor login trims email but preserves the exact password and propagates auth errors', async () => {
  let received
  const session = { user: { id: 'test-user' } }
  const client = { auth: { signInWithPassword: async input => { received = input; return { data: { session }, error: null } } } }
  assert.equal(await signInArticleEditor(client, ' editor@example.com ', ' A b!中文 '), session)
  assert.deepEqual(received, { email: 'editor@example.com', password: ' A b!中文 ' })
  client.auth.signInWithPassword = async () => ({ error: { code: 'invalid_credentials' } })
  await assert.rejects(signInArticleEditor(client, 'a@b.com', 'bad'), error => error.code === 'invalid_credentials')
  client.auth.signInWithPassword = async () => ({ data: { session: null } })
  await assert.rejects(signInArticleEditor(client, 'a@b.com', 'bad'), /no session/)
})

test('login errors distinguish credentials, confirmation, rate limiting and network without leaking raw errors', () => {
  assert.match(loginErrorMessage({ code: 'invalid_credentials' }), /邮箱或密码/)
  assert.match(loginErrorMessage({ message: 'Invalid login credentials' }), /Authentication/)
  assert.match(loginErrorMessage({ code: 'email_not_confirmed' }), /确认邮箱/)
  assert.match(loginErrorMessage({ status: 429 }), /尝试次数过多/)
  assert.match(loginErrorMessage({ name: 'AuthRetryableFetchError' }), /网络/)
  assert.match(loginErrorMessage({ code: 'invalid_credentials' }, 'en'), /Email or password/)
  assert.ok(!loginErrorMessage({ message: 'internal sensitive detail' }).includes('sensitive'))
})

test('JSON article renderer escapes text and discards script URLs and raw HTML', () => {
  const content = { type: 'doc', content: [
    { type: 'paragraph', content: [{ type: 'text', text: '<script>alert(1)</script>', marks: [{ type: 'link', attrs: { href: 'javascript:alert(1)' } }] }] },
    { type: 'image', attrs: { src: 'data:image/svg+xml,<svg onload=alert(1)>', alt: 'bad' } },
    { type: 'html', attrs: { html: '<iframe src=x>' } }
  ] }
  assert.equal(renderArticle(content), '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>')
  assert.equal(safeUrl('javascript:alert(1)'), '')
  assert.equal(safeUrl('//example.com/image.png', true), '')
})

test('JSON formatting preserves text, paragraphs, links, code and images', () => {
  const doc = { type: 'doc', content: [
    { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: '中文标题' }] },
    { type: 'paragraph', content: [{ type: 'text', text: '链接', marks: [{ type: 'bold' }, { type: 'link', attrs: { href: 'https://example.com' } }] }] },
    { type: 'codeBlock', content: [{ type: 'text', text: '<div>code</div>' }] },
    { type: 'image', attrs: { src: 'https://example.com/a.png', alt: '" onerror="x' } }
  ] }
  const html = renderArticle(doc)
  assert.match(html, /<h2 id="section-1">中文标题<\/h2>/)
  assert.match(html, /<strong>链接<\/strong>/)
  assert.match(html, /<pre><code>&lt;div&gt;code&lt;\/div&gt;<\/code><\/pre>/)
  assert.match(html, /alt="&quot; onerror=&quot;x"/)
  assert.ok(articleText(doc).includes('中文标题'))
})

test('dynamic SSR serves live published articles, metadata, pagination, sitemap, 404 and 503 without rebuilding', async () => {
  const { articleResponse, publicArticleClient } = await import('../server/article-response.mjs')
  const { renderArticlePage } = await import('../dist-ssr/entry-articles-server.js')
  const article = { id: 'a', slug: 'ai-guide', title: 'AI $& <指南>', summary: '摘要 </script>', author_name: 'shawn', category: 'AI', tags: ['AI'], cover_url: '', published_at: '2026-10-11T00:00:00Z', updated_at: '2026-10-11T00:00:00Z', content: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: '完整中文正文 $& <script>bad</script>' }] }] } }
  let published = true, failure = false
  const requests = []
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost')
    let body = ''; for await (const chunk of req) body += chunk
    requests.push({ url, body })
    res.writeHead(failure ? 503 : 200, { 'Content-Type': 'application/json' })
    if (failure) return res.end(JSON.stringify({ message: 'Backend failure with private diagnostics' }))
    if (url.pathname.endsWith('/rpc/search_articles')) {
      const args = JSON.parse(body)
      return res.end(JSON.stringify({ items: published && args.page_number === 1 ? [article] : [], total: published ? 1 : 0 }))
    }
    if (url.pathname.endsWith('/rpc/article_categories')) return res.end(JSON.stringify(published ? [{ category: 'AI' }] : []))
    const slug = url.searchParams.get('slug')
    const matches = published && (!slug || slug === 'eq.ai-guide')
    const object = String(req.headers.accept).includes('vnd.pgrst.object')
    res.end(JSON.stringify(object ? (matches ? article : null) : (matches ? [article] : [])))
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const dir = await mkdtemp(join(tmpdir(), 'leepm-runtime-test-'))
  try {
    const template = await readFile(new URL('../index.html', import.meta.url), 'utf8')
    const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
    const env = { VITE_SUPABASE_URL: `http://127.0.0.1:${server.address().port}`, VITE_SUPABASE_PUBLISHABLE_KEY: 'public-test-key' }
    const client = publicArticleClient(env)
    const run = (url, method) => articleResponse({ url, method, template, sitemap, client, render: renderArticlePage })
    const detail = await run('/articles/ai-guide')
    assert.equal(detail.statusCode, 200)
    assert.match(detail.body, /<title>AI \$&amp; &lt;指南&gt; - leepm<\/title>/)
    assert.ok(detail.body.includes('完整中文正文 $&amp; &lt;script&gt;bad&lt;/script&gt;'))
    assert.ok(detail.body.includes('"@type":"Article"'))
    assert.ok(!detail.body.includes('摘要 </script>'))
    assert.equal(detail.headers['Cache-Control'], 'no-store')
    assert.equal(detail.headers['Netlify-CDN-Cache-Control'], 'no-store')
    assert.ok(detail.body.includes('reading-paper'))
    assert.ok((await run('/articles')).body.includes('catalog-row'))
    assert.ok((await run('/articles?q=AI')).headers['X-Robots-Tag'].includes('noindex'))
    assert.equal((await run('/articles?page=2')).statusCode, 404)
    assert.ok((await run('/sitemap.xml')).body.includes('/articles/ai-guide'))
    article.title = '修改后立即出现'
    assert.ok((await run('/articles/ai-guide')).body.includes('修改后立即出现'))
    published = false
    const missing = await run('/articles/ai-guide')
    assert.equal(missing.statusCode, 404)
    assert.ok(!missing.body.includes('完整中文正文'))
    assert.ok(!(await run('/articles')).body.includes('修改后立即出现'))
    assert.ok(!(await run('/sitemap.xml')).body.includes('/articles/ai-guide'))
    assert.equal((await run('/articles/ai-guide', 'HEAD')).body, '')
    assert.equal((await run('/articles', 'POST')).statusCode, 405)
    assert.equal((await run('/articles/not/a/slug')).statusCode, 404)
    assert.ok(requests.filter(r => r.url.pathname.endsWith('/articles')).every(r => r.url.searchParams.get('status') === 'eq.published'))
    failure = true
    const broken = await run('/articles/ai-guide')
    assert.equal(broken.statusCode, 503)
    assert.equal(broken.headers['Retry-After'], '30')
    assert.ok(!broken.body.includes('private diagnostics'))
    const xmlBroken = await run('/sitemap.xml')
    assert.equal(xmlBroken.statusCode, 503)
    // Static pages are now independent of database availability.
    await writeFile(join(dir, 'index.html'), template)
    await writeFile(join(dir, 'sitemap.xml'), sitemap)
    const before = requests.length
    await execute(process.execPath, ['scripts/prerender-site.mjs', dir], { cwd: new URL('..', import.meta.url), env: { ...process.env, ...env } })
    assert.equal(requests.length, before)
    assert.match(await readFile(join(dir, 'admin/articles/index.html'), 'utf8'), /name="robots" content="noindex, nofollow"/)
    await assert.rejects(readFile(join(dir, 'articles/ai-guide/index.html')))
  } finally { server.close(); await rm(dir, { recursive: true, force: true }) }
})
