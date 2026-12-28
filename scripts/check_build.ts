/*
 * The last part of "npm run build": looks at the finished site in dist/.
 * It stops the build if the app could not be installed, would miss a file without internet,
 * or could load anything from another website.
 */
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { LANGUAGES } from '../src/languages.ts'

const DIST = process.argv[2] ?? 'dist'
const problems: string[] = []
const check = (ok: boolean, problem: string) => { if (!ok) problems.push(problem) }
const read = (name: string) => (existsSync(join(DIST, name)) ? readFileSync(join(DIST, name), 'utf8') : '')

// Offline: every file of the site must be in the list that the service worker stores.
const files = readdirSync(DIST, { recursive: true, withFileTypes: true }).filter((f) => f.isFile())
  .map((f) => join(f.parentPath, f.name).slice(join(DIST).length + 1).replaceAll('\\', '/'))
const worker = read('sw.js')
const stored = [...worker.matchAll(/url:\s*["']([^"']+)["']/g)].map((match) => match[1]!)
const ownFiles = files.filter((name) => name !== 'sw.js' && !/^workbox-.*\.js$/.test(name))
for (const name of ownFiles) check(stored.includes(name), `Not stored for offline use: ${name}`)
for (const name of stored) check(files.includes(name), `The service worker wants a file that does not exist: ${name}`)
check(!/https?:\/\/(?!www\.w3\.org)/.test(worker), 'The service worker contains an outside address')

// Install: name, start page and icons in their real sizes.
const manifest = JSON.parse(read('manifest.webmanifest') || '{}')
check(Boolean(manifest.name && manifest.start_url && manifest.display === 'standalone'), 'The install file has no name, start page or display mode')
const icons: { src: string; sizes: string; purpose?: string }[] = manifest.icons ?? []
for (const size of ['192x192', '512x512']) check(icons.some((icon) => icon.sizes === size && !icon.purpose), `No ${size} icon`)
check(icons.some((icon) => icon.purpose === 'maskable'), 'No icon that Android can cut into its own shape')
for (const { src, sizes } of icons) {
  if (!files.includes(src)) { problems.push(`Icon file is missing: ${src}`); continue }
  const png = readFileSync(join(DIST, src))
  const real = `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}` // a PNG file states its width and height here
  check(real === sizes, `${src} is ${real}, but the install file says ${sizes}`)
}

// Privacy: the page and the styles may load only our own files.
const page = read('index.html')
check(page.includes('Content-Security-Policy'), 'The rule that blocks outside requests is missing')
for (const [, address] of page.matchAll(/(?:src|href)="([^"]+)"/g)) check(address!.startsWith('./'), `The page loads ${address}`)
check((page.match(/<a href="\.\/">/g) ?? []).length === LANGUAGES.length, 'The message for a broken connection is not there in every language')
check(!page.includes('rel="stylesheet"'), 'The start page waits for a style file, so a slow connection can show an empty page')
const scripts = page.match(/<script[^>]*>/g) ?? []
check(scripts.length > 0 && scripts.every((tag) => tag.includes(' async ')), 'The start page waits for a script, so a slow connection can show an empty page')
check(page.indexOf('<script') > page.indexOf('id="root"'), 'The app could start before its place on the page exists')
check(files.some((name) => /^assets\/.*\.js$/.test(name) && read(name).includes('./sw.js')), 'Nothing starts the service worker, so the app would not work offline')
check(page.indexOf('<style>') > page.indexOf('Content-Security-Policy'), 'A style comes before the content rule, so the rule does not check it')
check(Buffer.byteLength(page.slice(0, page.indexOf('charset="utf-8"') + 15)) <= 1024, 'Browsers look for the character set only in the first 1024 bytes')
const style = page.match(/<style>([^<]*)<\/style>/)?.[1] ?? ''
const others = [...style.matchAll(/^([^{@]+)\{/gm)].map((rule) => rule[1]!.trim()).filter((name) => !name.startsWith('.waiting') && name !== ':where(html)')
check(style !== '' && others.length === 0, `The style of that message also changes the app: ${others.join(', ')}`)
check(page.replaceAll('&#39;', "'").includes(`'sha256-${createHash('sha256').update(style).digest('base64')}'`), 'The browser would refuse the style of that message, because its fingerprint is wrong')
for (const name of files.filter((f) => f.endsWith('.css'))) check(!/url\(["']?(?:https?:)?\/\//.test(read(name)), `${name} loads something from outside`)

if (problems.length) {
  console.error(`The finished site has ${problems.length} problem(s):\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log(`Finished site is fine: ${ownFiles.length} files, all stored for offline use, installable, no outside files.`)
