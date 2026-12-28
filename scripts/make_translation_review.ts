/*
 * Writes docs/TRANSLATION_REVIEW.md: every Tamil, Hindi and Malayalam text with the English beside it.
 * Run it again after changing a text:  npm run review
 * A status that a person has filled in is kept, as long as that row's texts have not changed.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { allTexts } from './all_texts.ts'

const FILE = 'docs/TRANSLATION_REVIEW.md'
const WAITING = 'needs human check'
const PARTS: Record<string, string> = {
  app: 'On every screen', nav: 'Links and menus', delete: 'Delete button', welcome: 'Welcome screen', remember: 'Remember switch',
  questions: 'Questions', results: 'Results', scheme: 'Scheme details: headings', pathways: 'Training and jobs: headings',
  feedback: 'Feedback', help: 'Help from a volunteer', how: 'How it works', about: 'About', home: 'Home page',
  reasons: 'Reasons (they follow "Suggested because")', treeQuestions: 'Questions the decision tree asks', words: 'Difficult words explained',
  answers: 'Answers to tap', schemes: 'Scheme facts (most important to check)', pathwayTexts: 'Training and jobs: facts',
}
const cell = (text: string) => text.replaceAll('|', '\\|')

const old = new Map<string, string>()
if (existsSync(FILE)) {
  for (const line of readFileSync(FILE, 'utf8').split(/\r?\n/)) {
    const row = /^(\| .* \|) ([^|]*) \|$/.exec(line)
    if (row) old.set(row[1]!, row[2]!)
  }
}

let waiting = 0
function table(lang: 'ta' | 'hi' | 'ml', name: string): string {
  const seen = new Set<string>()
  const parts = Object.entries(PARTS).map(([part, title]) => {
    const rows: string[] = []
    for (const [key, english] of allTexts.en) {
      const text = allTexts[lang].get(key)
      if (key.split(' > ')[0] !== part || !text || text === english) continue // same text = a name such as PM-KISAN
      const row = `| ${cell(english)} | ${cell(text)} |`
      if (seen.has(row)) continue
      seen.add(row)
      const status = old.get(row) ?? WAITING
      if (status === WAITING) waiting++
      rows.push(`${row} ${status} |`)
    }
    return `### ${name}: ${title}\n\n| English | ${name} | Status |\n|---|---|---|\n${rows.join('\n')}\n`
  })
  return `## ${name}\n\n${parts.join('\n')}`
}

const tables = `${table('ta', 'Tamil')}\n${table('hi', 'Hindi')}\n${table('ml', 'Malayalam')}`
writeFileSync(FILE, `# Translation review

**Status: needs human check.** Claude, an AI, wrote all Tamil, Hindi and Malayalam texts. No person has read them yet.
${waiting} rows are still waiting.

## How to check

1. Ask someone who reads Tamil well to read the Tamil part. Do the same for Hindi and Malayalam. A teacher or a grandparent is ideal.
2. For each row, ask: Is the meaning the same as the English? Would a person with little schooling understand it? Are all numbers the same?
3. If it is fine, change "${WAITING}" to "OK" and add your initials, for example "OK, RK".
4. If it is not fine, write the better words in the Status column. Then change them in \`src/i18n/ta.json\` (Tamil), \`hi.json\` (Hindi) or \`ml.json\` (Malayalam) and run \`npm.cmd run review\`.

Check "Scheme facts" first. A small mistake there could send a family the wrong way.

Words in curly brackets, such as \`{date}\` or \`{scheme}\`, are filled in by the app. Keep them exactly as they are.

## Please look at these first

- **Income words.** Tamil "ஆண்டு வருமானம்", Hindi "साल भर की कमाई" and Malayalam "വാർഷിക വരുമാനം" must mean the income of the whole family in one year.
- **PM-KISAN land rule.** It must be clear that the land record has to be in the person's own name, and that tenant farmers do not qualify.
- **PM-JAY.** It must be clear that low income alone is not enough below age 70.
- **Group names.** OBC, EBC and DNT are written as "சீர்மரபினர்", "विमुक्त जनजातियाँ" and "വിമുക്ത ഗോത്രങ്ങൾ" (for DNT). Please check that these are the respectful official words.
- **Names we wrote by sound:** Jan Shikshan Sansthan and Krishi Vigyan Kendra in Tamil and Malayalam, and Avadi in Hindi (आवडी) and Malayalam (ആവടി).
- **Install steps.** The button names are in English. A phone set to Tamil, Hindi or Malayalam may show them in that language.

${tables}`)
console.log(`${FILE}: ${waiting} rows need a human check.`)
