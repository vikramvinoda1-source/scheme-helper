/*
 * Parity test: Python and TypeScript must give the same result for EVERY possible answer set.
 * ml/train_model.py writes the Python results to ml/parity_expected.json.
 * "npm run build" runs this first, so the site cannot be built if one single case differs.
 */
import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { FEATURES, model, options, recommend, type Answers, type Field, type Match } from '../src/ai/recommend'

interface Case {
  answers: string[]; leaf: number; probabilities: number[]
  ai: [string, Field[]][]; removedByRules: string[]; alsoWorthChecking: [string, Field[]][]
}
const expected = JSON.parse(readFileSync('ml/parity_expected.json', 'utf8')) as { features: string[]; cases: Case[] }
const total = FEATURES.reduce((product, field) => product * options[field].length, 1)

test('the Python list covers every possible answer set once', () => {
  expect(expected.features).toEqual([...FEATURES])
  expect(expected.cases).toHaveLength(total)
  expect(new Set(expected.cases.map((c) => c.answers.join('|'))).size).toBe(total)
  for (const c of expected.cases) {
    FEATURES.forEach((field, i) => expect(options[field].some((o) => o.id === c.answers[i])).toBe(true))
  }
})

test(`Python and TypeScript agree on all ${total} answer sets`, () => {
  const pairs = (matches: Match[]) => matches.map((m) => [m.id, m.because])
  const different: unknown[] = []
  for (const c of expected.cases) {
    const answers = Object.fromEntries(FEATURES.map((field, i) => [field, c.answers[i]])) as Answers
    const r = recommend(answers)
    const app = {
      answers: c.answers, leaf: r.leaf, probabilities: model.classes.map((name) => r.probabilities[name]),
      ai: pairs(r.ai), removedByRules: r.removedByRules, alsoWorthChecking: pairs(r.alsoWorthChecking),
    }
    // Compared as exact text, so even the last decimal place must match.
    if (JSON.stringify(app) !== JSON.stringify(c)) different.push({ python: c, app })
  }
  expect(different.length, `${different.length} answer sets differ, for example ${JSON.stringify(different[0])}`).toBe(0)
})
