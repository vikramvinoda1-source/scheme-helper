/*
 * The suggestion logic in the app: decision tree first, then the rule check.
 *
 * This is the same logic as ml/recommend.py, with the same function names, so the two files can
 * be read side by side. tests/parity.test.ts proves they agree for every possible answer set.
 */
import modelFile from '../data/model.json'
import schemesFile from '../data/schemes.json'

export const FEATURES = ['age_group', 'occupation', 'income_range', 'need', 'setting'] as const
export type Field = (typeof FEATURES)[number]
export type Answers = Record<Field, string>
const NO_MATCH = 'no_clear_match'

/** A yes/no column ("is the need health?") or an ordered column (age and income: 0, 1, 2, 3, 4). */
export type Column = { field: Field; value: string } | { field: Field; order: string[] }
type Question = { id: number; samples: number; column: number; threshold: number; left: number; right: number; decides: boolean }
type Leaf = { id: number; samples: number; probabilities: number[] }
export interface Model { columns: Column[]; classes: string[]; minProbability: number; nodes: (Question | Leaf)[] }

interface Fact { text: string; sources: string[] }
export interface Rule { id: string; basis: string; why: string; anyOf: { field: Field; in: string[] }[] }
export interface Scheme {
  id: string; name: string; fullName: string; area: string; benefit: string; whoFor: string
  conditions: Fact[]; exclusions: Fact[]; documents: (Fact & { id: string })[]
  stateNote?: { state: string; text: string }
  officialLink: string; sourceUrl: string
  helplines: { label: string; value: string; type: string }[]
  status: { note: string; noteAfterReview?: string; reviewAfter: string | null }
  rules: Rule[]; verified: boolean; lastVerified: string
}
export interface Option { id: string; label: string; hint?: string }

// JSON files carry no types, so we state once what they contain.
export const model = modelFile as unknown as Model
export const schemes = schemesFile.schemes as unknown as Scheme[]
export const options = schemesFile.answers as unknown as Record<Field, Option[]>

/** One question the tree asked. "is" for yes/no questions, "upTo" for ordered ones. */
export type Step = { field: Field; yes: boolean; decides: boolean } & ({ is: string } | { upTo: string })
export interface Match { id: string; because: Field[] }
export interface Result {
  leaf: number; path: Step[]; probabilities: Record<string, number>; samples: number
  ai: (Match & { probability: number })[]; removedByRules: string[]; alsoWorthChecking: Match[]
}

/** True when EVERY rule passes. One rule passes when ANY of its options matches. */
export function passesRule(rule: Rule, answers: Answers): boolean {
  return rule.anyOf.some((option) => option.in.includes(answers[option.field]))
}
export function passesRules(scheme: Scheme, answers: Answers): boolean {
  return scheme.rules.every((rule) => passesRule(rule, answers))
}

/** Follow the questions from the top of the tree to a leaf. value <= threshold goes left. */
export function walkTree(tree: Model, answers: Answers): { leaf: Leaf; path: Step[] } {
  const path: Step[] = []
  let node = tree.nodes[0]!
  while (!('probabilities' in node)) {
    const column = tree.columns[node.column]!
    const { field } = column
    let value: number
    if ('order' in column) {
      value = column.order.indexOf(answers[field])
      if (value < 0) throw new Error(`Unknown answer for ${field}: ${answers[field]}`)
      // Threshold 1.5 means "is it one of positions 0 or 1?", so we name position 1.
      path.push({ field, upTo: column.order[Math.floor(node.threshold)]!, yes: value <= node.threshold, decides: node.decides })
    } else {
      value = answers[field] === column.value ? 1 : 0
      path.push({ field, is: column.value, yes: value === 1, decides: node.decides })
    }
    node = tree.nodes[value <= node.threshold ? node.left : node.right]!
  }
  return { leaf: node, path }
}

/** The user's answers that really led the tree to its result. */
function fieldsThatMattered(tree: Model, path: Step[]): Set<Field> {
  const fields = new Set<Field>()
  for (const step of path) {
    // 'decides' is false when both sides of a question end in the same suggestion.
    // Such a question could not change the result, so it is not a reason.
    if (step.decides && ('upTo' in step || step.yes)) fields.add(step.field)
  }
  // "Not farming, not education, not housing, not employment" can only mean health.
  for (const field of new Set(path.filter((step) => 'is' in step).map((step) => step.field))) {
    const choices = tree.columns.flatMap((c) => (c.field === field && 'value' in c ? [c.value] : []))
    const saidNo = path.flatMap((s) => (s.field === field && 'is' in s && !s.yes ? [s.is] : []))
    if (choices.filter((choice) => !saidNo.includes(choice)).length === 1) fields.add(field)
  }
  return fields
}

/** Which answers led to this scheme? They mattered in the tree, or made one of its rules pass. */
function reasons(scheme: Scheme, answers: Answers, fromTree: Set<Field>): Field[] {
  const fromRules = new Set(scheme.rules.flatMap((rule) =>
    rule.anyOf.filter((option) => option.in.includes(answers[option.field])).map((option) => option.field)))
  return FEATURES.filter((field) => fromRules.has(field) || fromTree.has(field))
}

export function recommend(answers: Answers, tree: Model = model, list: Scheme[] = schemes): Result {
  const { leaf, path } = walkTree(tree, answers)
  const probabilities = Object.fromEntries(tree.classes.map((name, i) => [name, leaf.probabilities[i]!]))
  const chance = (id: string) => probabilities[id]!
  const allowed = list.filter((scheme) => passesRules(scheme, answers)).map((scheme) => scheme.id)

  // Highest probability first. If two are equal, keep the order used in schemes.json.
  const order = list.map((scheme) => scheme.id)
  const ranked = [...order].sort((a, b) => chance(b) - chance(a) || order.indexOf(a) - order.indexOf(b))

  // If "no clear match" is the tree's best answer, the AI suggests nothing.
  const picked = chance(ranked[0]!) > chance(NO_MATCH) ? ranked.filter((id) => chance(id) >= tree.minProbability) : []

  const byId = (id: string) => list.find((scheme) => scheme.id === id)!
  const ai = picked.filter((id) => allowed.includes(id))
  const fromTree = fieldsThatMattered(tree, path)
  return {
    leaf: leaf.id, path, probabilities, samples: leaf.samples,
    ai: ai.map((id) => ({ id, probability: chance(id), because: reasons(byId(id), answers, fromTree) })),
    removedByRules: picked.filter((id) => !allowed.includes(id)),
    // Rule matches only, so the tree path is not part of their reason.
    alsoWorthChecking: allowed.filter((id) => !ai.includes(id))
      .map((id) => ({ id, because: reasons(byId(id), answers, new Set()) })),
  }
}
