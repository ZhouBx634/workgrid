import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const sourceRoot = fileURLToPath(new URL('../src/', import.meta.url))
const forbidden = /\bdebugger\b|\bconsole\.(?:log|debug|info|warn|error)\s*\(/g
const violations = []

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) {
      await walk(path)
      continue
    }
    if (!/\.(?:ts|tsx)$/.test(entry.name)) continue
    const source = await readFile(path, 'utf8')
    for (const match of source.matchAll(forbidden)) {
      const line = source.slice(0, match.index).split('\n').length
      violations.push(`${path}:${line}: forbidden debug statement ${match[0]}`)
    }
  }
}

await walk(sourceRoot)
if (violations.length > 0) {
  console.error(violations.join('\n'))
  process.exitCode = 1
} else {
  console.log('lint passed: no debugger or console logging in src')
}
