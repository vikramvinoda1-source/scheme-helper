/*
 * Uses the app like a person does: tap, read, go back, delete.
 * These are the checks from the project brief that can run without a real phone.
 */
import { readFileSync } from 'node:fs'
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { App } from '../src/App'
import { options, type Answers, type Field } from '../src/ai/recommend'
import { StoreProvider } from '../src/store'

const user = userEvent.setup()
const openApp = () => render(<StoreProvider><App /></StoreProvider>)
const button = (name: string | RegExp) => screen.findByRole('button', { name })
const tap = async (name: string | RegExp) => user.click(await button(name))
const visit = (path: string) => act(async () => { window.location.hash = path; window.dispatchEvent(new HashChangeEvent('hashchange')) })
const exact = (text: string) => new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const FARMER: Answers = { age_group: '36_59', occupation: 'farming', income_range: 'up_to_1_2_lakh', need: 'farming', setting: 'rural' }

async function answerAll(answers: Answers) {
  await visit('#/start')
  await tap('I agree, start')
  for (const field of Object.keys(FARMER) as Field[]) {
    const option = options[field].find((o) => o.id === answers[field])!
    await tap(answers[field] === 'unspecified' ? 'Skip' : exact(option.label))
  }
  await screen.findByRole('heading', { name: 'Your suggestions' })
}
/** The scheme cards under one heading, for example "Suggested for you". */
const cards = (heading: string) => {
  const title = screen.queryByRole('heading', { name: heading })
  return title ? within(title.closest('section')!).getAllByRole('heading', { level: 3 }).map((h) => h.textContent) : []
}
const saved = () => localStorage.length + sessionStorage.length + document.cookie.length

beforeEach(() => { vi.spyOn(console, 'error') })

describe('consent and privacy', () => {
  test('no question appears before consent, even with a typed address', async () => {
    openApp()
    for (const path of ['#/questions/1', '#/questions/5', '#/results']) {
      await visit(path)
      await button('I agree, start')
      expect(screen.queryByText(/Which age group/)).toBeNull()
    }
  })
  test('consent refused: a kind message and no questions', async () => {
    openApp()
    await visit('#/start')
    await tap('No, thanks')
    expect(screen.getByText(/We will not ask you anything/)).toBeTruthy()
    expect(screen.queryByText(/Which age group/)).toBeNull()
    expect(screen.queryByRole('button', { name: 'Delete my answers' })).toBeNull()
  })
  test('nothing is saved unless "Remember on this device" is on, and it is off at first', async () => {
    openApp()
    await visit('#/start')
    expect((screen.getByRole('checkbox', { name: /Remember/ }) as HTMLInputElement).checked).toBe(false)
    await answerAll(FARMER)
    expect(saved()).toBe(0)
    await user.click(screen.getByRole('checkbox', { name: /Remember/ }))
    expect(JSON.parse(localStorage.getItem('scheme-helper')!).answers).toEqual(FARMER)
    await user.click(screen.getByRole('checkbox', { name: /Remember/ }))
    expect(saved()).toBe(0)
  })
  test('remembered answers come back after closing, and broken saved data does no harm', async () => {
    localStorage.setItem('scheme-helper', JSON.stringify({ consent: true, answers: FARMER, ticks: { pm_kisan: ['bank', 'x'] }, feedback: 'up' }))
    const first = openApp()
    await visit('#/results')
    expect(cards('Suggested for you')).toEqual(['PM-KISAN'])
    first.unmount()
    for (const broken of ['{oops', '7', '{"consent":true,"answers":{"need":"gold"},"ticks":5}']) {
      localStorage.setItem('scheme-helper', broken)
      const view = openApp()
      await visit('#/results')
      expect(screen.queryByRole('heading', { name: 'Your suggestions' })).toBeNull()
      view.unmount()
    }
  })
  test('"Delete my answers" is on every screen after the start and leaves nothing', async () => {
    openApp()
    await answerAll(FARMER)
    await user.click(screen.getByRole('checkbox', { name: /Remember/ }))
    await visit('#/scheme/pm_kisan')
    await user.click(screen.getByRole('checkbox', { name: 'Aadhaar card' }))
    await visit('#/feedback')
    await tap('Yes, it helped')
    expect(localStorage.getItem('scheme-helper')).toContain('"up"')
    for (const path of ['', '#/start', '#/questions/2', '#/results', '#/scheme/pm_jay', '#/pathways', '#/feedback', '#/help', '#/how', '#/about']) {
      await visit(path)
      await button('Delete my answers')
    }
    await tap('Delete my answers')
    expect(saved()).toBe(0)
    await screen.findByText(/are deleted/)
    // Nothing left in memory either: the old screens are closed or empty again.
    await visit('#/results')
    await button('I agree, start')
    await visit('#/scheme/pm_kisan')
    expect((screen.getByRole('checkbox', { name: 'Aadhaar card' }) as HTMLInputElement).checked).toBe(false)
    await visit('#/feedback')
    expect((await button('Yes, it helped')).getAttribute('aria-pressed')).toBe('false')
    expect(saved()).toBe(0)
  })
  test('the app never asks the user to type anything', async () => {
    openApp()
    await answerAll(FARMER)
    for (const path of ['', '#/start', '#/questions/1', '#/results', '#/scheme/pm_kisan', '#/pathways', '#/feedback', '#/help', '#/how', '#/about']) {
      await visit(path)
      expect(document.querySelectorAll('input:not([type=checkbox]), textarea, select, form')).toHaveLength(0)
    }
  })
})

describe('example families', () => {
  test('farmer, rural, low income, needs farming: PM-KISAN with a reason', async () => {
    openApp()
    await answerAll(FARMER)
    expect(cards('Suggested for you')).toEqual(['PM-KISAN'])
    expect(screen.getByText('Suggested because you work in farming and you need help with farming.')).toBeTruthy()
    expect(cards('Also worth checking')).toEqual(['Ayushman Bharat PM-JAY'])
    expect(screen.getAllByText(/Last verified: 26 December 2026/)).toHaveLength(2)
    expect(screen.getByText(/This is a student project/)).toBeTruthy()
  })
  test('student, urban, low income, needs education: Scholarships', async () => {
    openApp()
    await answerAll({ ...FARMER, age_group: '18_35', occupation: 'student', need: 'education', setting: 'urban' })
    expect(cards('Suggested for you')).toContain('Scholarships')
  })
  test('unemployed, 18 to 35, needs employment: PMKVY', async () => {
    openApp()
    await answerAll({ ...FARMER, age_group: '18_35', occupation: 'unemployed', need: 'employment', setting: 'unspecified' })
    expect(cards('Suggested for you')).toContain('PMKVY')
  })
  test('aged 70 or above, high income, needs health: PM-JAY is not blocked', async () => {
    openApp()
    await answerAll({ age_group: '70_plus', occupation: 'other', income_range: 'above_8_lakh', need: 'health', setting: 'urban' })
    expect([...cards('Suggested for you'), ...cards('Also worth checking')]).toContain('Ayushman Bharat PM-JAY')
  })
  test('not farming at all: PM-KISAN is not shown', async () => {
    openApp()
    await answerAll({ ...FARMER, occupation: 'daily_wage', need: 'health' })
    expect([...cards('Suggested for you'), ...cards('Also worth checking')]).not.toContain('PM-KISAN')
  })
  test('needs housing: an honest message and no AI suggestion', async () => {
    openApp()
    await answerAll({ ...FARMER, occupation: 'daily_wage', need: 'housing' })
    expect(screen.getByText(/None of our four schemes helps with housing/)).toBeTruthy()
    expect(cards('Suggested for you')).toEqual([])
  })
  test('nothing fits: a kind message that points to a volunteer', async () => {
    openApp()
    await answerAll({ age_group: '36_59', occupation: 'other', income_range: 'above_8_lakh', need: 'health', setting: 'urban' })
    expect(screen.getByText(/A volunteer or your local office may know other schemes/)).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'Also worth checking' })).toBeNull()
  })
})

describe('moving around', () => {
  test('every answer can be seen, also Skip', async () => {
    // The Skip button once shared a style with a hidden link and was off the screen, so use the real styles here.
    const style = document.head.appendChild(document.createElement('style'))
    style.textContent = readFileSync('src/styles.css', 'utf8')
    openApp()
    await visit('#/start')
    await tap('I agree, start')
    for (const answer of ['36 to 59', 'Farming', /^Up to/, 'Farming', 'Skip']) {
      for (const choice of document.querySelectorAll('.options .choice')) expect(getComputedStyle(choice).position).toBe('static')
      await tap(answer)
    }
    style.remove()
  })
  test('Back keeps the earlier answer, and changing one answer returns to the results', async () => {
    openApp()
    await visit('#/start')
    await tap('I agree, start')
    await tap('36 to 59')
    await user.click(await screen.findByRole('link', { name: 'Back' }))
    expect((await button('36 to 59')).getAttribute('aria-pressed')).toBe('true')
    await visit('#/start')
    await tap('Continue') // goes on at the first question without an answer
    await tap('Farming')
    await tap(/^Up to ₹1\.2 lakh/)
    await tap('Farming')
    await tap('Skip')
    await user.click(await screen.findByRole('link', { name: /Change: What do you need help with most/ }))
    await tap('Housing')
    await screen.findByText(/None of our four schemes helps with housing/)
  })
  test('the decision path shown is the real one for these answers', async () => {
    openApp()
    await answerAll(FARMER)
    await visit('#/how')
    expect(screen.getByText('This is the real path for your own answers.')).toBeTruthy()
    const steps = document.querySelectorAll('.path > li:not(.end)')
    expect(steps).toHaveLength(5)
    expect(steps[0]!.textContent).toBe('Is farming your main need?Yes')
    expect(screen.getByRole('heading', { name: 'End point: PM-KISAN' })).toBeTruthy()
  })
})
