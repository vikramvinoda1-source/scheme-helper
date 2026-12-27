/* Checks the texts, facts and dates that the screens depend on. */
import { describe, expect, test } from 'vitest'
import { FEATURES, model, options, schemes } from '../src/ai/recommend'
import metrics from '../ml/metrics.json'
import file from '../src/data/pathways.json'
import { getText, statusNote } from '../src/i18n'
import { detectDevice } from '../src/platform'

test('every answer has a reason text, and every tree question has a text', () => {
  for (const field of FEATURES) {
    for (const { id } of options[field]) expect(getText('en', `reasons.${field}.${id}`)).toBeTruthy()
  }
  for (const column of model.columns) {
    const ids = 'order' in column ? column.order.slice(0, -1) : [column.value]
    for (const id of ids) expect(getText('en', `treeQuestions.${column.field}.${id}`)).toMatch(/\?$/)
  }
  for (const { id } of schemes) expect(getText<unknown[]>('en', `words.${id}`).length).toBeGreaterThan(0)
})

test('the score table has a name for every group in metrics.json', () => {
  for (const group of Object.keys({ ...metrics.accuracyByGender, ...metrics.accuracyBySetting })) {
    expect(getText('en', `how.groupNames.${group}`)).toBeTruthy()
  }
})

test('the group scores on the screen are not rounded twice', () => {
  const shown = (value: number) => (value * 100).toFixed(1)
  for (const { accuracy, profiles } of Object.values({ ...metrics.accuracyByGender, ...metrics.accuracyBySetting })) {
    const right = Math.round(accuracy * profiles) // the number of families with the right answer
    expect(shown(accuracy)).toBe(shown(right / profiles))
  }
})

test('pathways use known needs and ages, have sources, and never list a scheme we do not have', () => {
  const ids = (field: 'need' | 'age_group') => options[field].map((o) => o.id)
  for (const p of file.pathways) {
    expect(ids('need')).toEqual(expect.arrayContaining(p.needs))
    expect(ids('age_group')).toEqual(expect.arrayContaining(p.ages))
    if ('scheme' in p) expect(schemes.map((s) => s.id)).toContain(p.scheme)
    else expect(p.sources!.every((id) => id in file.sources) && p.sources!.length > 0).toBe(true)
  }
})

describe('notes that change with the date', () => {
  const note = (id: string, date: string) => statusNote(schemes.find((s) => s.id === id)!, new Date(`${date}T12:00:00`))
  test('PMKVY says "may have ended" only after 31 March 2027', () => {
    expect(note('pmkvy', '2027-03-31')).toMatch(/still running on 24 December 2026/)
    expect(note('pmkvy', '2027-04-01')).toMatch(/may have ended/)
  })
  test('Scholarships change after 31 December 2026', () => {
    expect(note('scholarships', '2026-12-31')).toMatch(/close on 31 December 2026/)
    expect(note('scholarships', '2027-01-01')).toMatch(/have probably passed/)
  })
})

test('the device is recognised for the install steps', () => {
  const device = (userAgent: string, maxTouchPoints = 0) => detectDevice({ userAgent, maxTouchPoints })
  expect(device('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140')).toBe('windows')
  expect(device('Mozilla/5.0 (Linux; Android 13; SM-A135F) Chrome/140 Mobile', 5)).toBe('android')
  expect(device('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari', 5)).toBe('ios')
  expect(device('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari', 5)).toBe('ios') // an iPad
  expect(device('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari', 0)).toBeNull()
})
