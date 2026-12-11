// Inserts the server-rendered page into dist/index.html so crawlers see full content without JS.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const dist = resolve('dist')
const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const template = await readFile(resolve(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-html-->')) throw new Error('index.html is missing <!--app-html-->')
await writeFile(resolve(dist, 'index.html'), template.replace('<!--app-html-->', render()))
await rm(resolve('dist-ssr'), { recursive: true, force: true })
console.log('Prerendered dist/index.html')
