/*
 * All words on the screen come from here.
 *
 * i18n/en.json, ta.json, hi.json and ml.json hold the texts of the screens. The scheme facts are in
 * data/schemes.json in English. Their Tamil, Hindi and Malayalam versions are in the other three files under
 * "answers", "schemes" and "pathwayTexts", so rules, links and dates exist only once.
 */
import { options, schemes, type Field, type Option, type Scheme } from './ai/recommend'
import en from './i18n/en.json'
import hi from './i18n/hi.json'
import ml from './i18n/ml.json'
import ta from './i18n/ta.json'
import type { Lang } from './languages'
import { useStore } from './store'

const TEXTS: Record<Lang, unknown> = { en, ta, hi, ml }

function find(texts: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>(
    (part, name) => (part && typeof part === 'object' ? (part as Record<string, unknown>)[name] : undefined), texts)
}

/** Get a text by its key. A missing text is an error while testing, so it cannot reach a user unnoticed. */
export function getText<T = string>(lang: Lang, key: string): T {
  const text = find(TEXTS[lang], key) ?? find(en, key)
  if (text === undefined) throw new Error(`Missing text: ${key}`)
  return text as T
}

/** The translated words of one scheme. Lists are in the same order as in schemes.json. */
interface SchemeWords {
  name: string; fullName: string; area: string; benefit: string; whoFor: string
  conditions: string[]; exclusions: string[]; documents: Record<string, string>
  stateNote?: { state: string; text: string }; helplines: Record<string, string>
  note: string; noteAfterReview?: string; rules: Record<string, string>
}

/** One scheme in the chosen language: the same facts, links, rules and dates, with translated words. */
export function getScheme(lang: Lang, id: string): Scheme {
  const scheme = schemes.find((s) => s.id === id)!
  if (lang === 'en') return scheme
  const words = getText<SchemeWords>(lang, `schemes.${id}`)
  const { name, fullName, area, benefit, whoFor, stateNote, note, noteAfterReview } = words
  return {
    ...scheme, name, fullName, area, benefit, whoFor, stateNote,
    conditions: scheme.conditions.map((fact, i) => ({ ...fact, text: words.conditions[i]! })),
    exclusions: scheme.exclusions.map((fact, i) => ({ ...fact, text: words.exclusions[i]! })),
    documents: scheme.documents.map((d) => ({ ...d, text: words.documents[d.id]! })),
    helplines: scheme.helplines.map((line) => ({ ...line, label: words.helplines[line.value]! })),
    status: { ...scheme.status, note, noteAfterReview },
    rules: scheme.rules.map((rule) => ({ ...rule, why: words.rules[rule.id]! })),
  }
}

export function getOption(lang: Lang, field: Field, id: string): Option {
  const option = options[field].find((o) => o.id === id)!
  return lang === 'en' ? option : { ...option, ...getText<Pick<Option, 'label' | 'hint'>>(lang, `answers.${field}.${id}`) }
}

export function useText() {
  const { lang } = useStore()
  const t = (key: string, values: Record<string, string | number> = {}) =>
    getText(lang, key).replace(/\{(\w+)\}/g, (_, name: string) => String(values[name]))
  return {
    lang,
    t,
    /** For lists and groups of texts. */
    many: <T,>(key: string) => getText<T>(lang, key),
    /*
     * The words for lists and dates are our own. The browser could make them too (with "Intl"), but some older
     * Android phones do not know them in Tamil and then write an English "and" into a Tamil sentence.
     */
    /** "a", "a and b" or "a, b and c". */
    list: (items: string[]) =>
      items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${t('app.and')} ${items[items.length - 1]}`,
    /** 2026-12-26 becomes 26 December 2026. */
    date: (iso: string) => {
      const [year, month, day] = iso.split('-').map(Number)
      return `${day} ${getText<string[]>(lang, 'app.months')[month! - 1]} ${year}`
    },
    /** 0.425 becomes 42.5%. All our languages write it the same way, and every phone knows English numbers. */
    percent: (value: number, decimals = 0) =>
      new Intl.NumberFormat('en-IN', { style: 'percent', maximumFractionDigits: decimals }).format(value),
    option: (field: Field, id: string) => getOption(lang, field, id),
    scheme: (id: string) => getScheme(lang, id),
    /** Name and text of a training option that is not one of our four schemes. */
    pathway: (p: { id: string; name?: string; text?: string }) =>
      lang === 'en' ? { name: p.name!, text: p.text! } : getText<{ name: string; text: string }>(lang, `pathwayTexts.${p.id}`),
    /** The name of a tree result: a scheme name, or "No clear match". */
    className: (id: string) => (schemes.some((scheme) => scheme.id === id) ? getScheme(lang, id).name : t('how.noMatch')),
  }
}

/** After the review date a fact may be old, so the more careful note is shown. Uses the device's date. */
export function statusNote(scheme: Scheme, today: Date = new Date()): string {
  const { note, noteAfterReview, reviewAfter } = scheme.status
  const pad = (n: number) => String(n).padStart(2, '0')
  const date = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`
  return reviewAfter && noteAfterReview && date > reviewAfter ? noteAfterReview : note
}
