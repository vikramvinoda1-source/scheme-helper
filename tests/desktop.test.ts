/* The Windows app: it opens only official links (read from our real data), and it tidies up only its own leftovers. */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { expect, test } from 'vitest'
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

test('only a folder with nothing but our own program is tidied up', async () => {
  const temp = mkdtempSync(join(tmpdir(), 'scheme-helper-test-'))
  const make = (file: string) => { mkdirSync(dirname(join(temp, file)), { recursive: true }); writeFileSync(join(temp, file), 'x') }
  const keep = [
    'nsRUN1.tmp/app/Scheme Helper.exe', 'nsRUN1.tmp/app/resources/app.asar', 'nsRUN1.tmp/splash.bmp', // a running copy
    'nsRUN2.tmp/app/Scheme Helper.exe', 'nsRUN2.tmp/splash.bmp', // a copy that is still unpacking
    'nsOTHER.tmp/app/Other.exe', 'nsOTHER2.tmp/setup.dll', 'photos/app/Scheme Helper.exe', 'Scheme Helper.exe', // not ours
  ]
  for (const file of [...keep, 'nsOLD1.tmp/app/Scheme Helper.exe', 'nsOLD2.tmp/app/Scheme Helper.exe']) make(file)
  await removeLeftovers(temp, 'Scheme Helper.exe')
  expect(keep.filter((file) => !existsSync(join(temp, file)))).toEqual([])
  expect(['nsOLD1.tmp', 'nsOLD2.tmp'].filter((name) => existsSync(join(temp, name)))).toEqual([])
  rmSync(temp, { recursive: true })
})
