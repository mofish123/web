import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'company-site-module-check-'))
const ignored = new Set(['.git', 'node_modules', 'dist'])

function treeHash(directory) {
  const files = []
  function walk(current) {
    for (const item of fs.readdirSync(current, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(current, item.name)
      if (item.isDirectory()) walk(full)
      else files.push(`${path.relative(directory, full)}\0${fs.readFileSync(full).toString('base64')}`)
    }
  }
  walk(directory)
  return files.join('\n')
}

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8' })
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed:\n${result.stdout}\n${result.stderr}`)
}

try {
  for (const item of fs.readdirSync(root, { withFileTypes: true })) {
    if (!ignored.has(item.name)) fs.cpSync(path.join(root, item.name), path.join(temp, item.name), { recursive: true })
  }
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(temp, 'node_modules'), 'junction')

  for (const moduleName of ['business', 'research']) {
    const target = path.join(temp, 'src', 'modules', moduleName)
    const sibling = moduleName === 'business' ? 'research' : 'business'
    const siblingPath = path.join(temp, 'src', 'modules', sibling)
    const siblingBefore = treeHash(siblingPath)
    const replacement = `${target}.replacement`
    fs.cpSync(target, replacement, { recursive: true })
    fs.appendFileSync(path.join(replacement, 'README.md'), '\n<!-- isolated replacement check -->\n')
    fs.rmSync(target, { recursive: true, force: true })
    fs.renameSync(replacement, target)
    assert.equal(treeHash(siblingPath), siblingBefore, `Replacing ${moduleName} changed ${sibling}`)
    const npmCli = process.env.npm_execpath
    if (!npmCli) throw new Error('npm_execpath is unavailable; run this check through npm run check:modules.')
    run(process.execPath, [npmCli, 'run', 'build'], temp)
    console.log(`${moduleName} module replacement passed: sibling preserved; contract, Markdown and production build passed.`)
  }
} finally {
  fs.rmSync(temp, { recursive: true, force: true })
}
