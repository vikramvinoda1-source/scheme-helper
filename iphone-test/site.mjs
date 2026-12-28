/*
 * Runs on the Mac while the test uses the simulated iPhone. Start: node site.mjs <website folder> <shared folder>
 *
 * It shows our website at http://localhost:4180/scheme-helper/ and can switch it off, like a phone without internet.
 * It can also send only the start page, like a very bad connection: all other files break off ("half")
 * or never come ("hang"), or only the style file never comes ("style"). To find out what keeps a phone from drawing the
 * page, "no-manifest", "no-script" and "no-both" are like "hang", but the start page does not ask for these files.
 * The test inside the iPhone and this program talk through files in the shared folder:
 *   words.json  the texts of our buttons in all four languages, so the test always knows the newest words
 *   wish        written by the test: a number and "on", "off", "half", "hang", "style", "no-..." or "log"
 *   answer      written by this program when the wish is done: the same number and the result
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'

const [folder, shared] = process.argv.slice(2)
const PORT = 4180
const json = (file) => JSON.parse(readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8'))

const { answers, schemes } = json('data/schemes.json')
const words = (lang) => {
  const text = json(`i18n/${lang}.json`)
  const each = (list, name) => Object.fromEntries(list.map((one) => [one.id, name(one)]))
  return {
    front: text.home.title, device: text.home.devices.ios, stuck: text.app.stuck, again: text.app.tryAgain, offline: text.app.offlineReady, welcome: text.welcome.title,
    agree: text.welcome.agree, goOn: text.welcome.continue, decline: text.welcome.decline, declined: text.welcome.declined,
    remember: text.remember.label, remove: text.delete.button, removed: text.delete.done, skip: text.questions.skip,
    back: text.nav.back, results: text.results.title, also: text.results.also, housing: text.results.housing, official: text.scheme.official,
    questions: Object.fromEntries(Object.keys(answers).map((field) => [field, text.questions[field]])),
    answers: Object.fromEntries(Object.entries(answers).map(([field, list]) =>
      [field, each(list, ({ id, label }) => text.answers?.[field][id].label ?? label)])),
    details: each(schemes, ({ id, name }) => text.results.details.replace('{scheme}', text.schemes?.[id].name ?? name)),
  }
}
writeFileSync(join(shared, 'words.json'), JSON.stringify({ en: words('en'), ta: words('ta'), hi: words('hi'), ml: words('ml') }))

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json',
}
let mode = 'on'
const hanging = [] // connections that wait for an answer
let log = []
let since = Date.now()
const write = (line) => log.push(`${((Date.now() - since) / 1000).toFixed(1)} ${line}`) // seconds since the last "log"
const site = createServer((request, response) => {
  write(`asks ${request.url.split('/').pop() || 'start page'}`)
  response.on('close', () => write(`${response.writableFinished ? 'got' : 'BROKEN OFF'} ${request.url.split('/').pop() || 'start page'}`))
  const path = normalize(new URL(request.url, 'http://localhost').pathname).replaceAll('\\', '/')
  const file = join(folder, path.replace(/^\/scheme-helper\//, '').replace(/^$/, 'index.html'))
  if (!path.startsWith('/scheme-helper/') || !existsSync(file) || !extname(file)) return response.writeHead(404).end('Not here')
  if (mode === 'half' && !file.endsWith('index.html')) return request.socket.destroy()
  if (/^(hang|no-)/.test(mode) && !file.endsWith('index.html') || mode === 'style' && file.endsWith('.css')) return hanging.push(request.socket)
  // "no-store": Safari itself may keep nothing. So without the server, only our own offline part can answer.
  response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(startPage(file) ?? readFileSync(file))
})
site.on('connection', () => write('connects'))
const startPage = (file) => {
  if (!mode.startsWith('no-') || !file.endsWith('index.html')) return
  let page = readFileSync(file, 'utf8')
  if (mode !== 'no-script') page = page.replace(/<link rel="manifest"[^>]*>/, '')
  if (mode !== 'no-manifest') page = page.replace(/<script[^>]*><\/script>/, '')
  return page
}
const answersNow = () => fetch(`http://localhost:${PORT}/scheme-helper/`).then((r) => r.status === 200, () => false)

async function fulfil(wish) {
  if (wish === 'log') { // what the phone asked for since the last "log"
    const lines = log.splice(0).join('; ')
    since = Date.now()
    return lines || 'nothing'
  }
  if (wish !== 'off') mode = wish
  for (const socket of hanging.splice(0)) socket.destroy()
  if (wish !== 'off' && !site.listening) await new Promise((done) => site.listen(PORT, done))
  if (wish === 'off' && site.listening) await new Promise((done) => { site.close(done); site.closeAllConnections() })
  return (await answersNow()) ? mode : 'off' // not what we wanted, but what is true
}

await fulfil('on')
let last = ''
for (;;) {
  const wish = existsSync(join(shared, 'wish')) ? readFileSync(join(shared, 'wish'), 'utf8') : ''
  if (wish !== last) {
    last = wish
    const [number, what] = wish.split(' ')
    writeFileSync(join(shared, 'answer'), `${number} ${await fulfil(what).catch((error) => `error: ${error.message}`)}`)
  }
  await new Promise((done) => setTimeout(done, 100))
}
