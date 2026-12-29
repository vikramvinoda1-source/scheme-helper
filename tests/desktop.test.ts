/* The Windows app: it opens only official links (read from our real data), and it tidies up only its own leftovers. */
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { expect, test, vi } from 'vitest'
import { removeLeftovers } from '../desktop/leftovers.js'
import { mayOpenOutside } from '../desktop/links.js'
import desktop from '../desktop/package.json'
import website from '../package.json'

const DATA = ['src/data/schemes.json', 'src/data/pathways.json', 'src/screens/Home.tsx'].map((file) => readFileSync(file, 'utf8')).join('\n')

test('every website, phone number and email address in our data opens', () => {
  const links = [...DATA.matchAll(/https?:\/\/[^"'\s)]+/g)].map(([link]) => link)
  const contacts = [...DATA.matchAll(/"value": "([^"]+)", "type": "(phone|email)"/g)].map(([, value, type]) => `${type === 'email' ? 'mailto' : 'tel'}:${value}`)
  expect(links.length).toBeGreaterThan(20)
  expect(contacts).toHaveLength(4)
  expect([...links, ...contacts].filter((link) => !mayOpenOutside(link))).toEqual([])
})

test('anything else is refused', () => {
  for (const bad of [
    'https://example.com', 'http://pmkisan.gov.in', 'https://pmkisan.gov.in.example.com', 'https://fakegov.in',
    'file:///C:/Windows/System32/calc.exe', 'javascript:alert(1)', 'ms-settings:', 'mailto:a@b.in?body=x', 'tel:', 'app://scheme-helper/', '',
  ]) expect(mayOpenOutside(bad), bad).toBe(false)
})

test('the Windows app has the same version number as the website', () => expect(desktop.version).toBe(website.version))

test('only old folders of our own program are tidied up', async () => {
  const temp = mkdtempSync(join(tmpdir(), 'scheme-helper-test-'))
  const make = (file: string) => { mkdirSync(dirname(join(temp, file)), { recursive: true }); writeFileSync(join(temp, file), 'x') }
  const keep = [
    'nsNEW.tmp/app/Scheme Helper.exe', 'nsNEW.tmp/app/ffmpeg.dll', 'nsNEW.tmp/splash.bmp', // a copy that is unpacking just now
    'nsOTHER.tmp/app/Other.exe', 'nsOTHER2.tmp/setup.dll', 'photos/app/Scheme Helper.exe', 'Scheme Helper.exe', // not ours
  ]
  const remove = [
    'nsLEFT1.tmp/app/Scheme Helper.exe', // Windows was still reading the program
    'nsLEFT2.tmp/app/Scheme Helper.exe', 'nsLEFT2.tmp/app/ffmpeg.dll', 'nsLEFT2.tmp/app/locales/en-US.pak', 'nsLEFT2.tmp/splash.bmp', // a busy laptop
  ]
  for (const file of [...keep, ...remove]) make(file)
  const tenMinutesAgo = Date.now() / 1000 - 600
  for (const folder of ['nsLEFT2.tmp/app', 'nsOTHER.tmp/app', 'photos/app']) utimesSync(join(temp, folder), tenMinutesAgo, tenMinutesAgo)
  await removeLeftovers(temp, 'Scheme Helper.exe')
  expect(keep.filter((file) => !existsSync(join(temp, file)))).toEqual([])
  expect(['nsLEFT1.tmp', 'nsLEFT2.tmp'].filter((name) => existsSync(join(temp, name)))).toEqual([])
  rmSync(temp, { recursive: true })
})

// Windows itself protects a running program, so this needs a real one: a copy of "ping" under our name.
test.runIf(process.platform === 'win32')('a copy that has been running for a long time keeps all its files', async () => {
  const temp = mkdtempSync(join(tmpdir(), 'scheme-helper-test-'))
  const folder = join(temp, 'nsRUN.tmp', 'app')
  mkdirSync(folder, { recursive: true })
  copyFileSync(join(process.env.SystemRoot!, 'System32', 'ping.exe'), join(folder, 'Scheme Helper.exe'))
  writeFileSync(join(folder, 'ffmpeg.dll'), 'x')
  const running = spawn(join(folder, 'Scheme Helper.exe'), ['-n', '60', '127.0.0.1'], { stdio: 'ignore' })
  await once(running, 'spawn')
  const tenMinutesAgo = Date.now() / 1000 - 600
  utimesSync(folder, tenMinutesAgo, tenMinutesAgo)
  await removeLeftovers(temp, 'Scheme Helper.exe')
  expect(readdirSync(folder).sort()).toEqual(['Scheme Helper.exe', 'ffmpeg.dll'])

  running.kill()
  await once(running, 'exit')
  await vi.waitFor(async () => { await removeLeftovers(temp, 'Scheme Helper.exe'); expect(readdirSync(temp)).toEqual([]) }, 4000)
  rmSync(temp, { recursive: true })
})
