import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { deepStrictEqual, ok } from 'node:assert/strict'

const pages = dir => readdirSync(dir).filter(file => file.endsWith('.md')).sort()
const english = pages('docs')
deepStrictEqual(pages('docs/es'), english, 'Each chapter needs both translations')

for (const locale of ['', 'es/']) {
  for (const page of english) {
    const file = 'docs/' + locale + page
    const source = readFileSync(file, 'utf8')
    for (const [, path] of source.matchAll(/!\[[^\]]*\]\((\/screenshots\/[^)]+)\)/g)) {
      ok(existsSync('docs/public' + path), file + ' references missing ' + path)
    }
  }
}
