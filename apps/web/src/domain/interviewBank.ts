import { GENERAL_QUESTIONS, type InterviewQuestion } from '../data/demo/interviews'
import { seeded, shuffle } from './psychotech'

// The interview bank by group of careers and level (docs/entrevistas): written and reviewed as
// Markdown, turned into JSON by `npm run interviews:build`. Each group has questions common to the
// three levels, questions of each level and, in some groups, extra questions for one specialty
// or subject, marked with a tag such as "(Cardiologia)".

export const LEVELS = ['junior', 'pleno', 'senior'] as const
export type Level = (typeof LEVELS)[number]

export const OUTFITS = [
  'fato',
  'casual',
  'bata',
  'farda-saude',
  'obra',
  'offshore',
  'cozinha',
  'campo',
  'farda',
  'professor',
  'criativo',
] as const
export type Outfit = (typeof OUTFITS)[number]

type BankQuestion = {
  id: string
  text: string
  /** What the recruiter wants to find out. */
  goal: string
  /** The points a good answer touches, at the right level. */
  answer: string
  /** Only for careers that match it, e.g. "Cardiologia" or "Mobile". */
  tag?: string
}

export type BankGroup = {
  id: string
  name: string
  careers: string[]
  outfit: Outfit
  /** What the Kayé guide says to prepare for, before the interview. */
  briefing: string
  common: BankQuestion[]
  levels: Record<Level, BankQuestion[]>
  /** Extra questions of a specialty (Pleno and Sénior) or of a subject (every level). */
  extras: BankQuestion[]
  /** "Por disciplina": the extras are for every level; "Por especialidade": not for the Júnior. */
  extrasEveryLevel: boolean
}

/** The small index the app loads first: which group each career is in and each group's titles. */
export type BankIndex = {
  groups: Record<string, { name: string; file: string; titles: Record<Level, string>; outfit: Outfit }>
  careers: Record<string, string>
}

const SECTION: Record<string, 'common' | Level | 'extras'> = {
  comuns: 'common',
  júnior: 'junior',
  pleno: 'pleno',
  sénior: 'senior',
  por: 'extras',
}
const LEVEL_LETTER: Record<'common' | Level | 'extras', string> = {
  common: 'c',
  junior: 'j',
  pleno: 'p',
  senior: 's',
  extras: 'x',
}

const isOutfit = (value: string): value is Outfit => OUTFITS.includes(value as Outfit)

/** "(Cardiologia) Lê este ECG…" → the tag and the question without it. */
function splitTag(text: string): { text: string; tag?: string } {
  const match = /^\(([^)]+)\)\s+(.+)$/.exec(text)
  return match?.[1] && match[2] ? { tag: match[1], text: match[2] } : { text }
}

function question(group: string, section: keyof typeof LEVEL_LETTER, index: number, raw: string) {
  const { text, tag } = splitTag(raw)
  return { id: `${group}-${LEVEL_LETTER[section]}${index}`, text, ...(tag ? { tag } : {}) }
}

/** Reads one area file (e.g. docs/entrevistas/saude.md) into its groups. Throws on a malformed group. */
export function parseArea(markdown: string): BankGroup[] {
  const groups: BankGroup[] = []
  let group: BankGroup | null = null
  let section: keyof typeof LEVEL_LETTER | null = null
  let pending: { id: string; text: string; tag?: string; goal?: string } | null = null

  const push = (item: BankQuestion) => {
    if (!group || !section) throw new Error(`Question outside a section: ${item.text}`)
    if (section === 'common') group.common.push(item)
    else if (section === 'extras') group.extras.push(item)
    else group.levels[section].push(item)
  }

  // A question started and not finished (no "*Avalia:*" or no "*Boa resposta:*") is an error,
  // never a question silently left out.
  const finished = () => {
    if (pending) throw new Error(`${pending.id}: "${pending.text}" has no *Avalia:* and *Boa resposta:*`)
  }

  for (const line of markdown.split(/\r?\n/)) {
    const heading = /^## ([A-Z]{3}-\d{2}) (.+)$/.exec(line)
    if (heading?.[1] && heading[2]) {
      finished()
      group = {
        id: heading[1],
        name: heading[2].trim(),
        careers: [],
        outfit: 'casual',
        briefing: '',
        common: [],
        levels: { junior: [], pleno: [], senior: [] },
        extras: [],
        extrasEveryLevel: false,
      }
      groups.push(group)
      section = null
      continue
    }
    if (!group) continue

    const careers = /^\*\*Carreiras:\*\* (.+?)\. \*\*Roupa:\*\* `([^`]+)`/.exec(line)
    if (careers?.[1] && careers[2]) {
      if (!isOutfit(careers[2])) throw new Error(`${group.id}: unknown outfit ${careers[2]}`)
      group.careers = careers[1].split(',').map((slug) => slug.trim())
      group.outfit = careers[2]
      continue
    }
    const briefing = /^\*\*Apresentação do Kayé:\*\* "(.+)"$/.exec(line)
    if (briefing?.[1]) {
      group.briefing = briefing[1]
      continue
    }
    if (line.startsWith('---')) {
      finished()
      section = null
      continue
    }
    const sectionHeading = /^### (\S+)/.exec(line)
    if (sectionHeading?.[1]) {
      finished()
      section = SECTION[sectionHeading[1].toLowerCase()] ?? null
      if (!section) throw new Error(`${group.id}: unknown section ${line}`)
      if (section === 'extras') group.extrasEveryLevel = line.startsWith('### Por disciplina')
      continue
    }
    if (!line.trim()) continue
    if (!section) {
      // Prose outside a section is allowed; a question there would be lost, so it is an error.
      if (/^\s*(\d+\.|-) \*\*/.test(line))
        throw new Error(`${group.id}: question outside a section: ${line.trim()}`)
      continue
    }

    const numbered = /^\s*(\d+)\. \*\*(.+)\*\*\s*$/.exec(line)
    if (numbered?.[1] && numbered[2]) {
      finished()
      pending = question(group.id, section, Number(numbered[1]), numbered[2])
      continue
    }
    const goal = /^\s+\*Avalia:\*\s*(.+)$/.exec(line)
    if (goal?.[1] && pending && !pending.goal) {
      pending.goal = goal[1].trim()
      continue
    }
    const answer = /^\s+\*Boa resposta:\*\s*(.+)$/.exec(line)
    if (answer?.[1] && pending?.goal) {
      push({ ...pending, goal: pending.goal, answer: answer[1].trim() })
      pending = null
      continue
    }
    const extra = /^- \*\*(.+?)\*\* \*Avalia:\* (.+?) \*Boa resposta:\* (.+)$/.exec(line)
    if (extra?.[1] && extra[2] && extra[3]) {
      finished()
      // A bullet takes the next number of its own section, after the numbered questions.
      const inSection =
        section === 'common' ? group.common : section === 'extras' ? group.extras : group.levels[section]
      const last = Math.max(0, ...inSection.map((item) => Number(/(\d+)$/.exec(item.id)?.[1] ?? 0)))
      push({
        ...question(group.id, section, last + 1, extra[1]),
        goal: extra[2].trim(),
        answer: extra[3].trim(),
      })
      continue
    }
    throw new Error(`${group.id}: line not understood: ${line.trim()}`)
  }
  finished()

  for (const item of groups) {
    if (item.careers.length === 0) throw new Error(`${item.id}: no careers`)
    if (!item.briefing) throw new Error(`${item.id}: no briefing`)
    // An interview tells its questions apart by id: two the same would merge into one step.
    const ids = [...item.common, ...LEVELS.flatMap((level) => item.levels[level]), ...item.extras].map(
      (entry) => entry.id,
    )
    const repeated = ids.find((id, at) => ids.indexOf(id) !== at)
    if (repeated) throw new Error(`${item.id}: two questions with the id ${repeated}`)
  }
  return groups
}

/** The titles of each level, from the map in docs/entrevistas/README.md: "Júnior / Pleno / Sénior". */
export function parseTitles(readme: string): Record<string, Record<Level, string>> {
  const titles: Record<string, Record<Level, string>> = {}
  for (const line of readme.split(/\r?\n/)) {
    const cells = line.split('|').map((cell) => cell.trim())
    const id = /^([A-Z]{3}-\d{2}) /.exec(cells[2] ?? '')?.[1]
    const parts = (cells[4] ?? '').split(' / ').map((part) => part.trim())
    if (!id) continue
    if (parts.length !== 3 || parts.some((part) => !part)) throw new Error(`${id}: expected three titles`)
    const [junior = '', pleno = '', senior = ''] = parts
    titles[id] = { junior, pleno, senior }
  }
  return titles
}

/** Builds the index from every area's groups and the titles. */
export function buildIndex(
  areas: { file: string; groups: BankGroup[] }[],
  titles: Record<string, Record<Level, string>>,
): BankIndex {
  const index: BankIndex = { groups: {}, careers: {} }
  for (const { file, groups } of areas) {
    for (const group of groups) {
      const groupTitles = titles[group.id]
      if (!groupTitles) throw new Error(`${group.id}: no titles in the README`)
      index.groups[group.id] = { name: group.name, file, titles: groupTitles, outfit: group.outfit }
      for (const slug of group.careers) {
        if (index.careers[slug]) throw new Error(`${slug} is in ${index.careers[slug]} and ${group.id}`)
        index.careers[slug] = group.id
      }
    }
  }
  return index
}

/**
 * Everything `npm run interviews:build` writes to src/data/interviews: `index.json` and one file
 * per area with its groups by id. `areas` maps each area file name (without .md) to its Markdown.
 */
export function buildBankFiles(areas: Record<string, string>, readme: string): Record<string, unknown> {
  const parsed = Object.entries(areas)
    .toSorted(([a], [b]) => a.localeCompare(b))
    .map(([file, markdown]) => ({ file, groups: parseArea(markdown) }))
  const files: Record<string, unknown> = { index: buildIndex(parsed, parseTitles(readme)) }
  for (const { file, groups } of parsed) {
    files[file] = Object.fromEntries(groups.map((group) => [group.id, group]))
  }
  return files
}

// --- Which tagged questions a career gets -------------------------------------------------------

const STOP = new Set(['de', 'do', 'da', 'dos', 'das', 'e', 'ou'])
/** Tags no career name says: the careers they are for. */
const TAG_CAREERS: Record<string, string[]> = {
  uci: ['enfermeiro-cuidados-intensivos'],
  bloco: ['instrumentista-cirurgico'],
  porto: ['gestor-portuario'],
  comandante: ['oficial-da-marinha-mercante'],
  pastelaria: ['pasteleiro'],
  'linguas estrangeiras': ['professor-de-linguas-estrangeiras'],
}

const words = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word && !STOP.has(word))

function commonPrefix(a: string, b: string) {
  let length = 0
  while (length < a.length && a[length] === b[length]) length += 1
  return length
}

/** "cardiologia" and "cardiologista" are the same word; "ortoprotesia" and "ortoptista" are not. */
function sameWord(a: string, b: string) {
  if (a.length < 5 || b.length < 5) return a === b
  const shared = commonPrefix(a, b)
  return shared >= 5 && shared >= Math.min(a.length, b.length) - 3
}

/** Whether a question tagged `tag` is for the career with this slug and name. */
export function tagMatches(tag: string, slug: string, name: string): boolean {
  const key = words(tag).join(' ')
  const listed = TAG_CAREERS[key]
  if (listed) return listed.includes(slug)
  const nameWords = words(name)
  return words(tag).every((word) => nameWords.some((other) => sameWord(word, other)))
}

// --- Building an interview ----------------------------------------------------------------------

const BANK_GENERAL_COUNT = 2
const BANK_SHARED_COUNT = 2
const BANK_LEVEL_COUNT = 3
/** Most of the bank are cases and technical questions: the time the technical ones always had. */
export const BANK_ANSWER_SECONDS = 180
/** The general question about salary expectations: not for a minor. */
const SALARY_QUESTION = 'g-salary'

const toQuestion = (item: BankQuestion): InterviewQuestion => ({
  id: item.id,
  text: item.text,
  goal: item.goal,
  model: item.answer,
  answerSeconds: BANK_ANSWER_SECONDS,
})

/**
 * Seven questions: two general ones, two of the group's common and specialty questions, three of
 * the level. Tagged questions only for the careers they name; no salary question for a minor
 * (`salary: false`).
 */
export function buildBankInterview(
  group: BankGroup,
  level: Level,
  career: { slug: string; name: string },
  seed: number,
  { salary }: { salary: boolean },
): InterviewQuestion[] {
  const random = seeded(seed)
  const forCareer = (item: BankQuestion) => !item.tag || tagMatches(item.tag, career.slug, career.name)
  const ofLevel = group.levels[level].filter(forCareer)
  const extras = level === 'junior' && !group.extrasEveryLevel ? [] : group.extras.filter(forCareer)
  const general = GENERAL_QUESTIONS.filter((item) => salary || item.id !== SALARY_QUESTION)
  return [
    ...shuffle(random, general).slice(0, BANK_GENERAL_COUNT),
    ...shuffle(random, [...group.common.filter(forCareer), ...extras]).slice(0, BANK_SHARED_COUNT),
    ...shuffle(random, ofLevel).slice(0, BANK_LEVEL_COUNT),
  ].map((item) => ('answer' in item ? toQuestion(item) : item))
}
