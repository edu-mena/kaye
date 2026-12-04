import { seeded, type Random } from '../../domain/daily'
import { choice, numeric } from '../../domain/exercises/build'
import type { Exercise } from '../../domain/exercises/types'
import type { TopicMeta } from '../kursos/topicCourse'
import { topicUnit } from '../kursos/topicUnit'
import type { Block, ChoiceItem, UnitContent } from '../kursos/types'

// Tools to write a mathematics topic of the Preparação (ADR 0033): every right answer is computed here from the
// numbers of the day's variant, never written by hand. Angolan notation: decimal comma ("0,75").

export type MathCtx = {
  int: (min: number, max: number) => number
  pick: <T>(list: readonly T[]) => T
  /** A choice question; the right option lands in a random place. Repeated wrong options are dropped. */
  ask: (prompt: string, right: string, wrong: string[], why: string) => Exercise
  /** A number to type: right within `tolerance` (exact by default). */
  num: (prompt: string, answer: number, why: string, tolerance?: number) => Exercise
}

/** 0.75 → "0,75"; -3 → "−3" (the minus sign, not a hyphen). */
export const dec = (value: number) =>
  `${value < 0 ? '−' : ''}${String(Math.round(Math.abs(value) * 1e6) / 1e6).replace('.', ',')}`

/** 250000 → "250 000": a space between thousands, as in Angola. */
export const thousands = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

const SUPERSCRIPT = '⁰¹²³⁴⁵⁶⁷⁸⁹'

/** An exponent written up: 12 → "¹²", −3 → "⁻³" (so "10" + sup(−3) reads 10⁻³). */
export const sup = (value: number) =>
  `${value < 0 ? '⁻' : ''}${[...String(Math.abs(value))].map((digit) => SUPERSCRIPT[Number(digit)]).join('')}`

const SUBSCRIPT = '₀₁₂₃₄₅₆₇₈₉'

/** A term's place written down: u + sub(12) reads u₁₂. */
export const sub = (value: number) => [...String(value)].map((digit) => SUBSCRIPT[Number(digit)]).join('')

/** A sum of terms with the signs written properly: [[3, 'x'], [−1, 'y'], [2, '']] → "3x − y + 2". */
export function terms(list: [coef: number, part: string][]): string {
  const shown = list
    .filter(([coef]) => coef !== 0)
    .map(([coef, part]) => {
      const size = Math.abs(coef)
      return { negative: coef < 0, body: part === '' ? dec(size) : `${size === 1 ? '' : dec(size)}${part}` }
    })
  if (shown.length === 0) return '0'
  return shown
    .map(({ negative, body }, at) =>
      at === 0 ? `${negative ? '−' : ''}${body}` : `${negative ? '−' : '+'} ${body}`,
    )
    .join(' ')
}

/** A polynomial from its coefficients, highest power first: [1, −3, 2] → "x² − 3x + 2". */
export const poly = (coefs: number[], variable = 'x') =>
  terms(
    coefs.map((coef, at) => {
      const power = coefs.length - 1 - at
      return [coef, power === 0 ? '' : `${variable}${power > 1 ? sup(power) : ''}`]
    }),
  )

/** The solutions r and s of an equation, smallest first: "x = −2 ou x = 3", or "x = 4" when they are equal. */
export function roots(r: number, s: number): string {
  const [low, high] = r < s ? [r, s] : [s, r]
  return low === high ? `x = ${dec(low)}` : `x = ${dec(low)} ou x = ${dec(high)}`
}

/** x − r written the usual way: "x − 3", "x + 2", "x". */
export const minusX = (r: number) => poly([1, -r])

/** a(x − h)² + k written the usual way: "(x − 2)² + 3", "−2(x + 1)²". */
export const vertexForm = (a: number, h: number, k: number) =>
  `${a === 1 ? '' : a === -1 ? '−' : dec(a)}(${minusX(h)})²${k === 0 ? '' : ` ${k < 0 ? '−' : '+'} ${Math.abs(k)}`}`

export type Op = '<' | '≤' | '>' | '≥'

/** The set "x op r" as an interval: ray('≤', 3) → "]−∞, 3]". */
export function ray(op: Op, r: number): string {
  if (op === '<') return `]−∞, ${dec(r)}[`
  if (op === '≤') return `]−∞, ${dec(r)}]`
  if (op === '>') return `]${dec(r)}, +∞[`
  return `[${dec(r)}, +∞[`
}

/** The opposite sense (multiplying by a negative) and the strict / non-strict twin of each sign. */
export const FLIP: Record<Op, Op> = { '<': '>', '≤': '≥', '>': '<', '≥': '≤' }
export const STRICT: Record<Op, Op> = { '<': '≤', '≤': '<', '>': '≥', '≥': '>' }

/** p(x) by Horner's rule, coefficients highest power first. */
export const evaluate = (coefs: number[], x: number) => coefs.reduce((total, coef) => total * x + coef, 0)

/** The derivative of a polynomial (highest power first): [1, −3, 2] (x² − 3x + 2) → [2, −3]. */
export const derive = (coefs: number[]) =>
  coefs.slice(0, -1).map((coef, at) => coef * (coefs.length - 1 - at))

const RAISED: Record<string, string> = {
  x: 'ˣ',
  t: 'ᵗ',
  n: 'ⁿ',
  '+': '⁺',
  '−': '⁻',
  '(': '⁽',
  ')': '⁾',
  ' ': '',
}

/** An exponent with letters written up: "2x − 3" → "²ˣ⁻³", so "5" + raise("x + 1") reads 5ˣ⁺¹. */
export const raise = (text: string) =>
  [...text].map((char) => (/\d/.test(char) ? sup(Number(char)) : (RAISED[char] ?? char))).join('')

/** The name of a logarithm: 10 → "log", 2 → "log₂". */
export const logOf = (base: number) => (base === 10 ? 'log' : `log${sub(base)}`)

export type Trig = 'sen' | 'cos' | 'tg'

const EXACT: [number, string][] = [
  [0, '0'],
  [0.5, '1/2'],
  [Math.SQRT2 / 2, '√2/2'],
  [Math.sqrt(3) / 2, '√3/2'],
  [1, '1'],
  [Math.sqrt(3) / 3, '√3/3'],
  [Math.sqrt(3), '√3'],
]

/** The exact value of sen, cos or tg of an angle in degrees: trig('sen', 150) → "1/2"; tg 90° → "Não existe". */
export function trig(fn: Trig, degrees: number): string {
  const angle = (degrees * Math.PI) / 180
  if (fn === 'tg' && Math.abs(Math.cos(angle)) < 1e-9) return 'Não existe'
  const value = fn === 'sen' ? Math.sin(angle) : fn === 'cos' ? Math.cos(angle) : Math.tan(angle)
  const match = EXACT.find(([exact]) => Math.abs(Math.abs(value) - exact) < 1e-9)
  const size = match?.[1] ?? dec(Math.round(Math.abs(value) * 1e4) / 1e4)
  return value < -1e-9 ? `−${size}` : size
}

/** An angle in degrees written in radians: 60 → "π/3", 270 → "3π/2", 180 → "π". */
export function radians(degrees: number): string {
  if (degrees === 0) return '0'
  const divisor = gcd(Math.abs(degrees), 180)
  const [top, bottom] = [Math.abs(degrees) / divisor, 180 / divisor]
  const shown = `${top === 1 ? '' : top}π${bottom === 1 ? '' : `/${bottom}`}`
  return degrees < 0 ? `−${shown}` : shown
}

/** A point with the decimal comma: (1,5; −2). Coordinates are separated by "; " when one has a comma. */
export const point = (x: number, y: number) =>
  Number.isInteger(x) && Number.isInteger(y) ? `(${dec(x)}, ${dec(y)})` : `(${dec(x)}; ${dec(y)})`

/** A limit written in one line: lim("2⁺", "f(x)") → "lim (x → 2⁺) f(x)". */
export const lim = (to: string, expr: string) => `lim (x → ${to}) ${expr}`

/** A factor in a product: "(−3)" when negative, "3" otherwise. */
export const factor = (value: number) => (value < 0 ? `(${dec(value)})` : dec(value))

/** n! (n ≥ 0). */
export const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1))

/** Arrangements without repetition: n × (n − 1) × … (k factors). */
export const arrange = (n: number, k: number) => (k === 0 ? 1 : factorial(n) / factorial(n - k))

/** Combinations: n choose k. */
export const choose = (n: number, k: number) => (k < 0 || k > n ? 0 : arrange(n, k) / factorial(k))

/** A vector with any number of whole components: (3, −4, 1). */
export const vector = (...parts: number[]) => `(${parts.map((part) => dec(part)).join(', ')})`

/** A matrix in one line, rows separated by semicolons: [2 1; −3 4]. */
export const matrix = (rows: number[][]) =>
  `[${rows.map((row) => row.map((cell) => dec(cell)).join(' ')).join('; ')}]`

/** A rows × cols matrix of small whole numbers, from the day's variant. */
export const fillMatrix = (c: MathCtx, rows: number, cols: number, size = 5) =>
  Array.from({ length: rows }, () => Array.from({ length: cols }, () => c.int(-size, size)))

/** The product of two matrices (columns of the first = rows of the second). */
export const matrixProduct = (a: number[][], b: number[][]) =>
  a.map((row) => b[0].map((_, col) => row.reduce((total, cell, at) => total + cell * b[at][col], 0)))

/** The determinant of a square matrix, by expansion along the first row. */
export const determinant = (m: number[][]): number =>
  m.length === 1
    ? m[0][0]
    : m[0].reduce(
        (total, cell, col) =>
          total +
          (col % 2 === 0 ? 1 : -1) *
            cell *
            determinant(m.slice(1).map((row) => row.filter((_, at) => at !== col))),
        0,
      )

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

/** A fraction in lowest terms: "3/4", "−1/2", or a whole number ("2"). */
export function frac(numerator: number, denominator: number): string {
  const sign = numerator * denominator < 0 ? '−' : ''
  const divisor = gcd(numerator, denominator) || 1
  const top = Math.abs(numerator / divisor)
  const bottom = Math.abs(denominator / divisor)
  return bottom === 1 ? `${sign}${top}` : `${sign}${top}/${bottom}`
}

const hash = (text: string) => [...text].reduce((value, char) => (value * 33 + char.charCodeAt(0)) >>> 0, 7)

function context(topic: string, n: number, random: Random, source: string): MathCtx {
  const meta = (key: string, prompt: string) => ({
    id: `${topic}-${n}-${hash(key).toString(36)}`,
    topic,
    source,
    prompt,
  })
  const int = (min: number, max: number) => min + Math.floor(random() * (max - min + 1))
  return {
    int,
    pick: (list) => list[int(0, list.length - 1)] as never,
    ask: (prompt, right, wrong, why) => {
      const options = [...new Set(wrong.filter((option) => option !== right))]
      const answer = int(0, options.length)
      options.splice(answer, 0, right)
      return choice({ ...meta(prompt + right, prompt), options, answer, why })
    },
    num: (prompt, answer, why, tolerance = 0) => numeric({ ...meta(prompt, prompt), answer, tolerance, why }),
  }
}

export type MathTopicSpec = {
  id: string
  intro: string[]
  rule: string
  /** Worked examples or a table, between the rule and the exercises. */
  extra: Block[]
  points: string[]
  /** Three questions for the topic's review. */
  quiz: ChoiceItem[]
  /** 8 or more: the first 5 are in the lesson, all of them in the bank (rounds and training). */
  exercises: ((c: MathCtx) => Exercise)[]
}

/** A topic of a mathematics subject: `topics` is the subject's list, `source` the credit of the themes. */
export function defineMathTopic(spec: MathTopicSpec, topics: TopicMeta[], source: string): UnitContent {
  const title = topics.find((topic) => topic.id === spec.id)?.title
  if (!title) throw new Error(`Unknown topic ${spec.id}`)
  return topicUnit({
    id: spec.id,
    title,
    intro: spec.intro,
    rule: spec.rule,
    blocks: spec.extra,
    points: spec.points,
    quiz: spec.quiz,
    bank: spec.exercises.map(
      (build, at) => (seed: string) =>
        build(context(spec.id, at + 1, seeded(`${seed}|${spec.id}|${at + 1}`), source)),
    ),
  })
}
