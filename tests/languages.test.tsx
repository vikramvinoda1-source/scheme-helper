/* English, Tamil, Hindi and Malayalam: every text exists, says the same numbers, and really appears on the screens. */
import { readFileSync } from 'node:fs'
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import { allTexts } from '../scripts/all_texts'
import { App } from '../src/App'
import { FEATURES, schemes, type Answers } from '../src/ai/recommend'
import { getOption, getScheme, getText } from '../src/i18n'
import { deviceLanguage } from '../src/languages'
import { StoreProvider } from '../src/store'

const LANGS = ['ta', 'hi', 'ml'] as const
const LETTERS = { ta: /[\u0B80-\u0BFF]/, hi: /[\u0900-\u097F]/, ml: /[\u0D00-\u0D7F]/ }
/** Names and codes that stay in English letters in every language. */
const NAMES = ['Scheme Helper', 'XII-A2', 'PM-KISAN', 'PMKVY', 'e-KYC', 'IFSC', 'CGHS', 'Post-matric', 'OBC, EBC, DNT', 'Windows', 'Android',
  'Mrs. Bhuvanalakshmi', 'Aryan', 'V.M. Shashank', 'Raveendhiraa', 'Vikram Vinod', 'helpdesk@nsp.gov.in']

describe.each(LANGS)('all texts in %s', (lang) => {
  const words = allTexts[lang]
  test('no text is missing and none is left over', () => {
    expect([...words.keys()].sort()).toEqual([...allTexts.en.keys()].sort())
  })
  test('numbers and {places to fill in} are the same as in English', () => {
    const numbers = (text: string) => (text.match(/\{\w+\}|\d+(?:[.,]\d+)*/g) ?? []).sort()
    const different = [...allTexts.en].filter(([key, english]) => String(numbers(english)) !== String(numbers(words.get(key)!)))
    expect(different.map(([key, english]) => ({ key, english, translated: words.get(key) }))).toEqual([])
  })
  test('every text is in the right script', () => {
    const others = LANGS.filter((other) => other !== lang).map((other) => LETTERS[other])
    expect([...words].filter(([, text]) => others.some((other) => other.test(text)) || (!LETTERS[lang].test(text) && !NAMES.includes(text)))).toEqual([])
  })
  test('scheme facts keep their links, rules, dates and paper names', () => {
    for (const scheme of schemes) {
      const { rules, documents, helplines, officialLink, sourceUrl, lastVerified, status } = getScheme(lang, scheme.id)
      expect(rules.map((r) => r.anyOf)).toEqual(scheme.rules.map((r) => r.anyOf))
      expect(documents.map((d) => d.id)).toEqual(scheme.documents.map((d) => d.id))
      expect(helplines.map((h) => h.value)).toEqual(scheme.helplines.map((h) => h.value))
      expect([officialLink, sourceUrl, lastVerified, status.reviewAfter]).toEqual([scheme.officialLink, scheme.sourceUrl, scheme.lastVerified, scheme.status.reviewAfter])
    }
  })
})

test('every letter used is in one of the bundled font files', () => {
  const ranges = [...readFileSync('src/fonts.css', 'utf8').matchAll(/U\+([0-9A-F]+)(?:-([0-9A-F]+))?/g)]
    .map(([, from, to]) => [parseInt(from!, 16), parseInt(to ?? from!, 16)] as const)
  const letters = new Set(Object.values(allTexts).flatMap((texts) => [...texts.values()].flatMap((text) => [...text])))
  expect([...letters].filter((c) => !ranges.some(([from, to]) => c.codePointAt(0)! >= from && c.codePointAt(0)! <= to))).toEqual([])
})

test('the app starts in the language of the device, or in English', () => {
  expect(deviceLanguage(['ta-IN', 'en-US'])).toBe('ta')
  expect(deviceLanguage(['fr-FR', 'hi'])).toBe('hi')
  expect(deviceLanguage(['ml-IN', 'en-IN'])).toBe('ml')
  expect(deviceLanguage(['en-IN', 'ta-IN'])).toBe('en')
  expect(deviceLanguage(['te-IN'])).toBe('en')
  expect(deviceLanguage([])).toBe('en')
})

const user = userEvent.setup()
const visit = (path: string) => act(async () => { window.location.hash = path; window.dispatchEvent(new HashChangeEvent('hashchange')) })
const openApp = () => render(<StoreProvider><App /></StoreProvider>)
const FARMER: Answers = { age_group: '36_59', occupation: 'farming', income_range: 'up_to_1_2_lakh', need: 'farming', setting: 'rural' }

test('switching language keeps the answers and the screen, without a reload', async () => {
  openApp()
  await visit('#/start')
  await user.click(screen.getByRole('button', { name: 'தமிழ்' }))
  expect(document.documentElement.lang).toBe('ta')
  expect(localStorage).toHaveLength(0) // the choice of language is not saved either while "Remember" is off
  await user.click(screen.getByRole('button', { name: getText('ta', 'welcome.agree') }))
  for (const field of FEATURES) {
    expect((await screen.findByRole('heading', { level: 1 })).textContent).toBe(getText('ta', `questions.${field}`))
    const { label } = getOption('ta', field, FARMER[field])
    await user.click(within(document.querySelector<HTMLElement>('.options')!).getByText(label))
  }
  const cards = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
  await screen.findByRole('heading', { name: 'உங்களுக்கான பரிந்துரைகள்' })
  expect(cards()).toEqual(['PM-KISAN', 'ஆயுஷ்மான் பாரத் PM-JAY'])
  expect(screen.getByText('பரிந்துரைக்கக் காரணம்: உங்கள் வேலை விவசாயம் மற்றும் உங்களுக்கு விவசாயத்தில் உதவி தேவை.')).toBeTruthy()

  await user.click(screen.getByRole('button', { name: 'हिन्दी' }))
  expect(window.location.hash).toBe('#/results')
  expect(cards()).toEqual(['PM-KISAN', 'आयुष्मान भारत PM-JAY'])
  expect(screen.getByText('सुझाव का कारण: आपका काम खेती है और आपको खेती में मदद चाहिए।')).toBeTruthy()
  expect(document.title).toBe('आपके लिए सुझाव | Scheme Helper')

  await user.click(screen.getByRole('button', { name: 'മലയാളം' }))
  expect(cards()).toEqual(['PM-KISAN', 'ആയുഷ്മാൻ ഭാരത് PM-JAY'])
  expect(screen.getByText('നിർദ്ദേശിക്കാൻ കാരണം: നിങ്ങളുടെ ജോലി കൃഷിയാണ് കൂടാതെ നിങ്ങൾക്ക് കൃഷിയിൽ സഹായം വേണം.')).toBeTruthy()

  await user.click(screen.getByRole('button', { name: 'English' }))
  expect(screen.getByRole('heading', { name: 'Your suggestions' })).toBeTruthy()
})

const FAMILIES: Partial<Answers>[] = [
  {}, { need: 'housing', occupation: 'daily_wage' }, { need: 'education', occupation: 'student', age_group: '18_35' },
  { need: 'employment', occupation: 'unemployed', age_group: '18_35', setting: 'unspecified' },
  { need: 'health', occupation: 'other', income_range: 'above_8_lakh' },
]
const SCREENS = ['', '#/start', '#/questions/1', '#/questions/2', '#/questions/3', '#/questions/4', '#/questions/5', '#/results',
  ...schemes.map((s) => `#/scheme/${s.id}`), '#/pathways', '#/feedback', '#/help', '#/how', '#/about']

/** Everything a person can read or a screen reader can say, except the names of the languages. */
function visibleTexts(): string[] {
  const texts: string[] = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) if (!walker.currentNode.parentElement!.closest('button[lang]')) texts.push(walker.currentNode.textContent!)
  for (const element of document.querySelectorAll('[aria-label]')) texts.push(element.getAttribute('aria-label')!)
  return texts.map((text) => text.trim())
}

/** Small words that would be left inside a sentence if a phone made our lists or dates in English. */
const SMALL_ENGLISH = new RegExp(`\\b(and|or|the|of|${getText<string[]>('en', 'app.months').join('|')})\\b`)

test('the names of the months are the usual ones', () => {
  for (const lang of ['en', ...LANGS] as const) {
    const usual = [...Array(12).keys()].map((month) => new Intl.DateTimeFormat(lang, { month: 'long', timeZone: 'UTC' }).format(Date.UTC(2026, month, 1)))
    expect(getText<string[]>(lang, 'app.months')).toEqual(usual)
  }
})

test.each(LANGS)('no English is left on any screen in %s, even on a phone that does not know the language', async (lang) => {
  vi.stubGlobal('Intl', { NumberFormat: Intl.NumberFormat }) // this phone cannot make lists or dates for us
  const left = new Set<string>()
  for (const family of FAMILIES) {
    localStorage.setItem('scheme-helper', JSON.stringify({ consent: true, answers: { ...FARMER, ...family }, feedback: 'up', lang }))
    const app = openApp()
    for (const path of SCREENS) {
      await visit(path)
      for (const text of visibleTexts()) {
        const onlyEnglish = /[A-Za-z]{3}/.test(text) && !LETTERS[lang].test(text) && !NAMES.includes(text)
        // Four English words in a row can only be a forgotten sentence, except these two official names.
        const rest = text.replace('Install and create shortcut', '').replace('(Recognition of Prior Learning)', '')
        const sentence = /[A-Za-z]+(?: [A-Za-z]+){3}/.test(rest)
        if (onlyEnglish || sentence || SMALL_ENGLISH.test(rest)) left.add(`${path}: ${text}`)
      }
    }
    app.unmount()
  }
  vi.unstubAllGlobals()
  expect([...left]).toEqual([])
})
