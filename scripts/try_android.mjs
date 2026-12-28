/*
 * Uses the finished Android app on a simulated (or connected) phone like a person would, and checks our promises.
 * GitHub runs this after every build, see .github/workflows/android.yml:
 *   node scripts/try_android.mjs SchemeHelper.apk pictures
 *
 * "adb" is Android's own tool to control a phone from a computer. The app is a test ("debug") build, so we may
 * also look inside its page (DevTools) and inside its private folder (run-as).
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [apk, pictures = 'pictures'] = process.argv.slice(2)
const APP = 'io.github.vikramvinoda1_source.schemehelper'
const PORT = 9333
mkdirSync(pictures, { recursive: true })
setTimeout(() => { console.log('FAIL stopped after 8 minutes'); process.exit(1) }, 480_000).unref()

const sleep = (ms) => new Promise((done) => setTimeout(done, ms))
const adb = (...args) => execFileSync('adb', args, { maxBuffer: 1e8, timeout: 90_000 }) // a phone that hangs must not stop everything
const phone = (command) => adb('shell', command).toString().trim()
const key = (name) => phone(`input keyevent KEYCODE_${name}`)
const picture = (name) => writeFileSync(join(pictures, `${name}.png`), adb('exec-out', 'screencap', '-p'))

/** GitHub shows such a note on the page of the run, also to people who are not signed in. */
const note = (kind, text) => { if (process.env.GITHUB_ACTIONS) console.log(`::${kind}::${text.slice(0, 1500).replaceAll('%', '%25').replaceAll('\r', '').replaceAll('\n', '%0A')}`) }

let failed = 0, passed = 0
const check = (what, ok, more = '') => {
  if (ok) passed++; else failed++
  const line = `${what}${more === '' ? '' : `: ${more}`}`
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${line}`)
  if (!ok) note('error', line)
}

/** Tries again until "test" gives an answer that is not empty. */
async function until(what, test, seconds = 30) {
  for (const end = Date.now() + seconds * 1000; Date.now() < end; await sleep(200)) {
    const answer = await test().catch?.(() => null)
    if (answer) return answer
  }
  throw new Error(`waited too long for: ${what}`)
}

/** Opens the app and connects to its page. */
let page
async function openApp() {
  page?.socket.close()
  phone(`am start -W -n ${APP}/school.schemehelper.MainActivity`)
  const address = await until('the page of the app', async () => {
    const id = phone(`pidof ${APP} || true`)
    if (!id) return null
    adb('forward', `tcp:${PORT}`, `localabstract:webview_devtools_remote_${id}`)
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
    return list.find((one) => one.url.startsWith('https://localhost'))?.webSocketDebuggerUrl
  })
  const socket = new WebSocket(address)
  await new Promise((open, fail) => { socket.onopen = open; socket.onerror = () => fail(new Error('no connection to the page')) })
  const waiting = new Map()
  const errors = []
  let count = 0
  socket.onmessage = ({ data }) => {
    const { id, result, error, method, params } = JSON.parse(data)
    if (id) { const [done, fail] = waiting.get(id); waiting.delete(id); if (error) fail(new Error(error.message)); else done(result) }
    if (method === 'Runtime.exceptionThrown') errors.push(params.exceptionDetails.exception?.description ?? params.exceptionDetails.text)
    if (method === 'Log.entryAdded' && params.entry.level === 'error') errors.push(params.entry.text)
  }
  socket.onclose = () => { for (const [, fail] of waiting.values()) fail(new Error('the page is gone')) }
  const send = (method, params = {}) => new Promise((done, fail) => { if (socket.readyState !== WebSocket.OPEN) return fail(new Error('the page is gone')); waiting.set(++count, [done, fail]); socket.send(JSON.stringify({ id: count, method, params })) })
  /** Runs a line of JavaScript inside the page and gives back its result. */
  const run = async (expression) => {
    const { result, exceptionDetails: wrong } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true })
    if (wrong) throw new Error(wrong.exception?.description ?? wrong.text)
    return result.value
  }
  await send('Runtime.enable')
  await send('Log.enable')
  await until('the first screen', () => run("!!document.querySelector('main h1')"))
  page = { socket, send, run, errors }
}

const run = (code) => page.run(code)
const at = (hash) => until(hash, () => run(`location.hash === '${hash}' && !!document.querySelector('main h1')`))

/** Taps the glass of the phone at the middle of an element, like a finger. */
let corner // where our page starts on the screen (below the clock) and how many dots make one CSS pixel
async function tap(selector, number = 0) {
  corner ??= await until('the place of our page on the screen', async () => { // Android refuses while something still moves
    phone('uiautomator dump /sdcard/view.xml')
    const [, left, top] = phone('cat /sdcard/view.xml').match(/class="android\.webkit\.WebView"[^>]*bounds="\[(\d+),(\d+)\]/)
    return { left: Number(left), top: Number(top), dots: await run('devicePixelRatio') }
  })
  const [x, y] = await run(`(async () => {
    const element = document.querySelectorAll(${JSON.stringify(selector)})[${number}]
    element.scrollIntoView({ block: 'center', behavior: 'instant' })
    await new Promise((done) => setTimeout(done, 150))
    const box = element.getBoundingClientRect()
    return [box.x + box.width / 2, box.y + box.height / 2]
  })()`)
  phone(`input tap ${Math.round(corner.left + x * corner.dots)} ${Math.round(corner.top + y * corner.dots)}`)
}

/** Goes from the first screen to the results with real taps. "picks" are the numbers of the answers, from 0. */
async function answer(language, picks, remember = false) {
  await run("document.querySelector('header .delete')?.click()")
  await run("location.hash = '#/start'")
  await at('#/start')
  await tap(`main button[lang=${language}]`)
  await until('the language', () => run(`document.documentElement.lang === '${language}'`))
  if (remember) await tap('main input[type=checkbox]')
  let last = await run("document.querySelector('main h1').textContent")
  await tap('main .actions .button')
  for (const [i, pick] of picks.entries()) {
    await at(`#/questions/${i + 1}`)
    // The address changes a moment before the words do. Without this line we could tap where the last question was.
    last = await until('the next question', () => run(`((now) => now !== ${JSON.stringify(last)} && now)(document.querySelector('main h1').textContent)`))
    await sleep(100)
    await until('the answers', () => run("document.querySelectorAll('.options .choice').length > 1"))
    await tap('.options .choice', pick)
  }
  await at('#/results')
  return run("[...document.querySelectorAll('.scheme h3')].map((name) => name.textContent).join(', ')")
}

/** Visits every screen in the current language and names those that are empty, wider than the phone or partly in English. */
const badScreens = () => run(`(async () => {
  const bad = []
  // Old phones do not know every language. Then a small English word could end up inside a sentence in another language.
  const english = /\\b(and|or|the|of|January|February|March|April|May|June|July|August|September|October|November|December)\\b/
  for (const name of ['start', 'questions/1', 'questions/2', 'questions/3', 'questions/4', 'questions/5', 'scheme/pm_kisan', 'scheme/pm_jay',
    'scheme/scholarships', 'scheme/pmkvy', 'pathways', 'help', 'how', 'about', 'feedback', 'results']) {
    location.hash = '#/' + name
    await new Promise((done) => setTimeout(done, 120))
    if (!document.querySelector('main h1')?.textContent || document.documentElement.scrollWidth > document.documentElement.clientWidth) bad.push(name)
    const words = document.body.innerText.replaceAll('Install and create shortcut', '').replaceAll('(Recognition of Prior Learning)', '')
    if (document.documentElement.lang !== 'en' && english.test(words)) bad.push(name + ' has the English word "' + words.match(english)[0] + '"')
  }
  return bad.join(', ')
})()`)

/** 1 lays the phone on its side, 0 puts it upright again. */
const turn = (side) => phone(`settings put system accelerometer_rotation 0; settings put system user_rotation ${side}; cmd window user-rotation lock ${side} || cmd window set-user-rotation lock ${side}`)
const saved = () => run('JSON.stringify({ ...localStorage })')
/** The files of the app that contain an answer. "daily_wage" is an answer that we give in the tests below. */
const filesWithAnswers = () => phone(`run-as ${APP} grep -rlaE 'daily_wage|"answers"' . || true`).replaceAll('\n', ', ')

/** Android counts the internet data of every app. This adds up what it has written down for ours, and for all together. */
let ourNumber // Android gives every app its own user number
function dataUsed() {
  ourNumber ??= phone(`dumpsys package ${APP}`).match(/(?:userId|appId)=(\d+)/)[1]
  phone('dumpsys netstats --poll') // Android writes down the newest numbers
  const report = phone('dumpsys netstats --full --uid --tag')
  return { ours: addBytes(report, ourNumber), all: addBytes(report, '\\d+'), lines: report.split('\n').filter((line) => new RegExp(`uid=${ourNumber}\\b`).test(line)), report }
}
function addBytes(report, number) {
  let ours = false, bytes = 0
  for (const line of report.split('\n')) {
    if (line.includes('ident=')) ours = new RegExp(`\\buid=${number}\\b`).test(line) && /\btag=0x0\b/.test(line)
    else if (ours) for (const [, count] of line.matchAll(/\b(?:rb|tb|rxBytes|txBytes)=(\d+)/g)) bytes += Number(count)
  }
  return bytes
}

/**
 * Newer versions of Android's WebView ask Google Play services for an emoji font, and no app can stop that (see
 * docs/ANDROID_APP.md). We accept this font and nothing else: every file in Android's diary must come from Google's
 * font server, and our app may not have more data than these files need. 10 % more is for the technical extras.
 */
async function onlyFonts(bytes, diary) {
  const files = [...new Set([...diary.matchAll(/Download finished for (https?:[^\s;]+)/g)].map(([, address]) => address))]
  const known = files.length > 0 && files.every((address) => address.startsWith('https://fonts.gstatic.com/'))
  let size = 0
  if (known) for (const address of files) { // "HEAD" asks only for the size
    size += Number((await fetch(address, { method: 'HEAD', headers: { 'accept-encoding': 'gzip' } })).headers.get('content-length') ?? NaN)
  }
  return { fine: bytes === 0 || (known && bytes > 0 && bytes <= size * 1.1), files, size }
}

/** What Android wrote down about our app: windows made, restarted or closed, and changed settings of the phone. */
const diary = () => phone(`logcat -b events -d | grep -E 'configuration_changed|${APP}' | grep -E 'configuration_changed|wm_(create|relaunch|destroy)|am_(proc_start|proc_died|kill|crash)' | tail -25 || true`)

/** One part of the test. If something goes wrong in it, the other parts still run. */
async function part(name, test) {
  console.log(`\n${name}`)
  try {
    corner = undefined // the part before may have changed the size of the screen
    turn(0)
    if (page) await openApp()
    await test()
  } catch (error) {
    check('this part ran to the end', false, error.stack)
    try { picture(`stopped-in-${name.replace(/\W+/g, '-')}`) } catch { /* the phone is gone */ }
    if (page?.errors.length) console.log(`     errors in the page: ${page.errors.join(' | ').slice(0, 600)}`)
    console.log(`     crashes that Android wrote down: ${phone('logcat -b crash -d -t 25 || true') || 'none'}`)
    console.log(`     what Android did:\n${diary()}`)
    phone(`am force-stop ${APP} || true`) // so the next part does not start with a broken page
  }
}

await part('Install and first start, without internet', async () => {
  phone('cmd connectivity airplane-mode enable')
  adb('install', '-r', apk)
  const info = phone(`dumpsys package ${APP}`)
  check('the app does not ask for the internet permission', !info.includes('android.permission.INTERNET'))
  check('Android may not copy the saved answers to a backup', !/ALLOW_BACKUP/.test(info.match(/\bflags=\[[^\]]*\]/)?.[0] ?? 'ALLOW_BACKUP'))
  phone(`am start -W -n ${APP}/school.schemehelper.MainActivity`)
  await sleep(20_000) // a phone that has just started still changes its own settings
  console.log(`     what Android did in the first 20 seconds:\n${diary()}`)
  await openApp()
  console.log(`     Android ${phone('getprop ro.build.version.release')}, ${await run("navigator.userAgent.match(/Chrome.[0-9.]+/)[0].replace('Chrome', 'WebView')")}, ` +
    `${await run('`${innerWidth} x ${innerHeight}`')}, airplane mode ${phone('settings get global airplane_mode_on') === '1' ? 'on' : 'OFF'}`)
  await page.send('Page.reload')
  await sleep(1500)
  await until('the first screen', () => run("!!document.querySelector('main h1')"))
  picture('1-first-screen')
  check('it opens straight into the assistant', await run("document.querySelectorAll('main button[lang]').length === 4 && !document.querySelector('footer a[href=\"#/\"]')"))
})

await part('All screens in four languages, with real taps', async () => {
  for (const [language, picks, expected] of [
    ['ta', [2, 0, 0, 0, 0], 'PM-KISAN'],
    ['hi', [1, 1, 0, 1, 2], 'PM-JAY'],
    ['ml', [2, 0, 0, 0, 0], 'PM-KISAN'],
    ['en', [1, 4, 0, 3, 1], 'PMKVY'],
  ]) {
    const schemes = await answer(language, picks)
    await sleep(400)
    picture(`2-results-${language}`)
    check(`five questions with taps in "${language}"`, schemes.includes(expected), schemes)
    const bad = await badScreens()
    check(`every screen in "${language}" has text, fits and is in one language`, bad === '', bad)
  }
  check('Tamil, Hindi and Malayalam letters come from the app itself', await run("document.fonts.ready.then(() => [...document.fonts].filter((font) => font.status === 'loaded').length >= 3 && [...document.fonts].every((font) => font.status !== 'error'))"))
  const loaded = await run("performance.getEntriesByType('resource').map((file) => file.name)")
  check('every file came from inside the app', loaded.length > 0 && loaded.every((name) => name.startsWith('https://localhost/')), `${loaded.length} files`)
  check('nothing is saved while "Remember" is off', await saved() === '{}' && filesWithAnswers() === '', `${await saved()} ${filesWithAnswers()}`)
  check('no errors in the page', page.errors.length === 0, page.errors.join(' | ').slice(0, 400))
})

await part('Turning the phone, and the Back button', async () => {
  await answer('en', [1, 1, 0, 1, 2])
  turn(1)
  await sleep(3000)
  console.log(`     the page is now ${await run('`${innerWidth} x ${innerHeight}`')}; the phone says ${phone('dumpsys window displays | grep -oE "(mCurrentRotation|mRotation|mUserRotation|cur)=[^ ]+" | sort -u').replaceAll('\n', ' ')}`)
  await until('the wide screen', () => run('innerWidth > innerHeight'), 5)
  picture('3-turned')
  check('turning the phone keeps the answers', await run("location.hash === '#/results' && document.querySelectorAll('.scheme h3').length > 0"))
  turn(0)
  await until('the tall screen', () => run('innerWidth < innerHeight'))
  key('BACK')
  await at('#/questions/5')
  check('the Back button goes one screen back', true)
  await run("location.hash = '#/start'")
  await at('#/start')
  key('BACK')
  // Android names the window that is in front. We wait until it names another one, not only until ours is missing.
  const inFront = () => phone('dumpsys window | grep -E "mCurrentFocus=Window" || true')
  const pressed = Date.now()
  const next = await until('another window in front', async () => { const now = inFront(); return now && !now.includes(APP) && now }, 10).catch(() => '')
  check('Back on the first screen closes the app', next !== '', next ? `${next.match(/\S+\}/)?.[0]} after ${Date.now() - pressed} ms` : `still in front: ${inFront()}`)
  await sleep(2000) // the closing movement
  picture('4-closed')
  await openApp()
  check('after that, the answers are forgotten', await run("!document.querySelector('header .delete')"))
})

await part('Remember and Delete', async () => {
  await answer('hi', [1, 1, 0, 1, 1], true)
  check('"Remember" saves the answers', (await saved()).includes('daily_wage'))
  key('HOME')
  await sleep(6000) // Android writes the file a few seconds later
  phone(`am force-stop ${APP}`)
  await openApp()
  check('the search finds the answers in the files of the app', filesWithAnswers() !== '', filesWithAnswers())
  check('they are still there after closing the app', (await saved()).includes('daily_wage') && await run("document.documentElement.lang === 'hi'"))
  await run("location.hash = '#/results'")
  await at('#/results')
  await tap('header .delete')
  await at('#/start')
  await sleep(1500)
  picture('5-deleted')
  check('"Delete my answers" empties the storage', await saved() === '{}', await saved())
  check('no file on the phone holds an old answer', filesWithAnswers() === '', filesWithAnswers())
  phone(`am force-stop ${APP}`)
  await openApp()
  check('nothing comes back after the next start', await saved() === '{}' && filesWithAnswers() === '' && await run("!document.querySelector('header .delete')"))
})

await part('Links', async () => {
  await run("document.querySelector('main button[lang=en]').click()")
  // Android writes down who starts what. A browser often starts a second screen of its own, so we count only our app.
  const us = phone(`dumpsys package ${APP}`).match(/(?:userId|appId)=(\d+)/)[1]
  const all = () => phone('logcat -d -s ActivityTaskManager:I').split('\n').filter((line) => line.includes('START') && line.includes('act=android.intent.action.VIEW'))
  const started = () => all().filter((line) => new RegExp(`from uid ${us}\\b`).test(line))
  for (const [screen, start] of [['scheme/pm_kisan', 'https://pmkisan.gov.in'], ['scheme/pm_jay', 'https://'], ['help', 'tel:'], ['help', 'mailto:']]) {
    phone('logcat -c')
    await run(`location.hash = '#/${screen}'`)
    await at(`#/${screen}`)
    const there = await run(`!!document.querySelector('main a[href^="${start}"]')`)
    if (there) await tap(`main a[href^="${start}"]`)
    for (let i = 0; i < 16 && !started().length; i++) await sleep(500) // a simulated phone can be slow
    await sleep(1500) // time for a second start, which would be wrong
    const lines = started()
    check(`a ${start} link leaves the app`, there && lines.length === 1 && lines[0].includes(start.split(':')[0]), `${lines[0]?.match(/dat=\S+/)?.[0] ?? 'nothing opened'} (started by us: ${lines.length}, by the browser: ${all().length - lines.length})`)
    if (start.endsWith('.in')) picture('6-official-link')
    phone(`am start -W -n ${APP}/school.schemehelper.MainActivity`)
    await sleep(500)
    check('  and the app is still on the same screen', await run('location.hash') === `#/${screen}`)
  }
  phone('logcat -c')
  await run(`for (const bad of ['https://example.com/', 'http://pmkisan.gov.in/', 'intent://x#Intent;scheme=https;end', 'market://details?id=x', 'tel:*21*1#']) {
    const link = document.body.appendChild(document.createElement('a')); link.href = bad; link.target = '_blank'; link.click(); link.remove() }`)
  await sleep(1500)
  check('other links are refused', all().length === 0 && await run("location.origin === 'https://localhost'"), all().join(' '))
})

await part('The smallest phone, and large letters', async () => {
  phone('wm size 640x1136')
  phone('wm density 320') // together: 320 CSS pixels wide
  for (const size of ['1.0', '1.3', '2.0']) {
    phone(`settings put system font_scale ${size}`)
    phone(`am force-stop ${APP}`)
    corner = undefined
    await openApp()
    const wide = []
    for (const language of ['en', 'ta', 'hi', 'ml']) {
      await answer(language, [2, 0, 0, 0, 0])
      if (language === 'ta') { await sleep(300); picture(`7-small-phone-letters-${size}`) }
      const bad = await badScreens()
      if (bad) wide.push(`${language}: ${bad}`)
    }
    check(`${await run('document.documentElement.clientWidth')} pixels wide with letters x ${size}`, wide.length === 0, wide.join('; '))
  }
  phone('settings put system font_scale 1.0')
  phone('wm size reset')
  phone('wm density reset')
})

await part('With internet: the app still cannot reach it', async () => {
  // We measure step by step, also while the app is closed.
  const measure = (when) => {
    const { ours, all, lines, report } = dataUsed()
    console.log(`     bytes that Android counts ${when}: ${ours} for our app, ${all} for all apps`)
    if (ours) console.log(`     written down for our app: ${lines.slice(0, 8).join(' || ')}`)
    if (!all) console.log(`     no numbers found, the report starts with: ${report.slice(0, 700)}`)
    return { ours, all }
  }
  measure('before going online')
  phone(`am force-stop ${APP}`)
  phone('cmd connectivity airplane-mode disable')
  const online = await until('the internet', async () => phone('dumpsys connectivity').includes('&VALIDATED') && 'yes', 40).catch(() => 'no')
  await sleep(10_000)
  const closed = measure('online, with the app closed')
  phone('logcat -c')
  await openApp()
  await answer('ta', [2, 0, 0, 0, 0])
  await sleep(10_000)
  const used = measure('online, after using the app')
  // Another program could load something for us, for example Google Play services. Android's diary shows who did what.
  const about = () => phone('logcat -d').split('\n').filter((line) => /FontLog|emoji|safe.?browsing|safetynet/i.test(line) || (line.includes(APP) && /font|download|http|network/i.test(line)))
  const show = (lines) => console.log(lines.slice(0, 30).map((line) => `       ${line.slice(0, 260)}`).join('\n'))
  const diary = about()
  const { fine, files, size } = await onlyFonts(used.ours - closed.ours, diary.join('\n'))
  console.log(`     files that Play services loaded meanwhile: ${files.join(', ') || 'none'} (${size} bytes)`)
  if (!fine) show(diary)
  // The same once more: a font that the phone already has must not be loaded again.
  phone(`am force-stop ${APP}`)
  phone('logcat -c')
  await openApp()
  await answer('ta', [2, 0, 0, 0, 0])
  await sleep(10_000)
  const again = measure('online, after opening it a second time')
  show(about().filter((line) => again.ours !== used.ours || /Noto Color Emoji|Download/.test(line)))
  console.log(`     other apps with our number ${ourNumber}: ${phone(`pm list packages --uid ${ourNumber}`).split('\n').filter((line) => !line.includes(APP)).join(' ') || 'none'}`)
  check('using the app with internet adds no data, except the font that WebView asks for', fine && used.all > 0, `${used.ours - closed.ours} bytes`)
  check('the second opening adds no data at all', again.ours === used.ours && again.all > 0, `${again.ours - used.ours} bytes`)
  // We also knock on the door ourselves: once with the rights of our app, once with those of the test tool.
  const knock = 'toybox nc -w 5 -W 2 8.8.8.8 53 </dev/null 2>&1; echo "result $?"'
  const asApp = [], asTool = [] // three times each, so one lost connection does not decide it
  for (let i = 0; i < 3; i++) {
    asApp.push(phone(`run-as ${APP} sh -c '${knock}'`).replaceAll('\n', ' '))
    asTool.push(phone(knock).replaceAll('\n', ' '))
  }
  check('no connection gets out with the rights of our app', asApp.every((line) => /result [1-9]/.test(line)) && asTool.every((line) => line.endsWith('result 0')),
    `our app: ${asApp.join(', ')} | test tool: ${asTool.join(', ')}`)
  const { errorText = 'it opened' } = await page.send('Page.navigate', { url: 'https://pmkisan.gov.in/' })
  check('Android blocks the internet for the app', errorText !== 'it opened', `${errorText} (the phone itself is online: ${online})`)
  key('HOME')
  await sleep(1000)
  phone('input swipe 540 1900 540 500')
  await sleep(1500)
  picture('8-icon')
  phone(`am start -W -a android.settings.APPLICATION_DETAILS_SETTINGS -d package:${APP}`)
  await sleep(2000)
  measure('at the end')
  phone('uiautomator dump /sdcard/info.xml')
  const info = [...phone('cat /sdcard/info.xml').matchAll(/ text="([^"]+)"/g)].map(([, text]) => text)
  console.log(`     Android's own page about our app says: ${info.filter((text) => /\bdata\b|\d [KMG]?B used/i.test(text)).join(' | ') || 'nothing about data'}`)
  picture('9-app-info') // Android's own page about our app, with the icon and the name
})

const result = failed ? `${failed} check(s) failed, ${passed} passed` : `Every check passed (${passed})`
console.log(result)
note('notice', result)
process.exit(failed ? 1 : 0)
