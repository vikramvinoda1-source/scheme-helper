/*
 * Every text of the app as one flat list per language, for the translation tests and for
 * docs/TRANSLATION_REVIEW.md. The English scheme facts live in data/schemes.json, so they are put
 * into the same shape as "answers", "schemes" and "pathwayTexts" in the other languages first.
 */
import { readFileSync } from 'node:fs'
import type { Lang } from '../src/languages.ts'

const read = (path: string) => JSON.parse(readFileSync(path, 'utf8'))
const toObject = <T>(list: T[], key: (item: T) => string, value: (item: T) => unknown) =>
  Object.fromEntries(list.map((item) => [key(item), value(item)]))

function englishFacts() {
  const { answers, schemes } = read('src/data/schemes.json')
  const { pathways } = read('src/data/pathways.json')
  const texts = (facts: { text: string }[]) => facts.map((fact) => fact.text)
  return {
    answers: Object.fromEntries(Object.entries<any[]>(answers).map(([field, list]) =>
      [field, toObject(list, (o) => o.id, ({ label, hint }) => (hint ? { label, hint } : { label }))])),
    schemes: toObject<any>(schemes, (s) => s.id, (s) => ({
      name: s.name, fullName: s.fullName, area: s.area, benefit: s.benefit, whoFor: s.whoFor,
      conditions: texts(s.conditions), exclusions: texts(s.exclusions),
      documents: toObject<any>(s.documents, (d) => d.id, (d) => d.text),
      ...(s.stateNote && { stateNote: { state: s.stateNote.state, text: s.stateNote.text } }),
      helplines: toObject<any>(s.helplines, (h) => h.value, (h) => h.label),
      note: s.status.note, ...(s.status.noteAfterReview && { noteAfterReview: s.status.noteAfterReview }),
      rules: toObject<any>(s.rules, (r) => r.id, (r) => r.why),
    })),
    pathwayTexts: toObject<any>(pathways.filter((p: any) => !p.scheme), (p) => p.id, ({ name, text }) => ({ name, text })),
  }
}

/** { "home > steps > 0 > title": "Answer", ... } */
function flatten(part: unknown, path = ''): [string, string][] {
  if (typeof part === 'string') return [[path, part]]
  return Object.entries(part as object).flatMap(([key, value]) => flatten(value, path ? `${path} > ${key}` : key))
}

export const allTexts: Record<Lang, Map<string, string>> = {
  en: new Map(flatten({ ...read('src/i18n/en.json'), ...englishFacts() })),
  ta: new Map(flatten(read('src/i18n/ta.json'))),
  hi: new Map(flatten(read('src/i18n/hi.json'))),
  ml: new Map(flatten(read('src/i18n/ml.json'))),
}
