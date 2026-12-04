import type { MathTopic } from './psychotechMath'
import type { Figure, NumberRule, Question, Statement } from './psychotech'

// The three hints of a psychotechnical question (a clue, the method, the solution), made from the kind of
// question and its own numbers, never written by hand. The words live in the locales
// (psychotech.hint_<id>); a hint carries its id and what fills it.

type Id =
  | 'numberClue'
  | `number_${NumberRule}`
  | 'letterClue'
  | 'letterStep'
  | 'letterAlternate'
  | 'letterGrowing'
  | 'solveLetter'
  | 'solveAdd'
  | 'solveTimes'
  | 'solveMinus'
  | 'solveSquare'
  | 'syllogismClue'
  | 'syllogismChain'
  | 'syllogismApart'
  | 'syllogismSome'
  | 'solveStatement'
  | 'matrixClue'
  | 'matrixRows'
  | 'matrixShift'
  | 'matrixAll'
  | 'solveFigure'
  | `mathClue_${MathTopic}`
  | `mathMethod_${MathTopic}`
  | 'solveMath'
  | 'analogyClue'
  | 'analogyMethod'
  | 'solveAnalogy'
  | 'synonymClue'
  | 'synonymMethod'
  | 'solveSynonym'
  | 'oddClue'
  | 'oddMethod'
  | 'solveOdd'

export type PsychotechHint = {
  id: Id
  params?: Record<string, string | number>
  /** Filled by the screen with the figure's words (the matrix's missing piece). */
  figure?: Figure
  /** Filled by the screen with the sentence (the syllogism's conclusion). */
  statement?: Statement
}

export type HintSet = [clue: PsychotechHint, method: PsychotechHint, solution: PsychotechHint]

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const position = (letter: string) => ALPHABET.indexOf(letter)
/** Steps forward in the alphabet, going round after Z. */
const letterStep = (from: string, to: string) => (position(to) - position(from) + 26) % 26

/** " + 3", " − 3" or nothing: the constant added to a square. */
const signed = (value: number) => (value === 0 ? '' : value > 0 ? ` + ${value}` : ` − ${-value}`)

function numberSolution(rule: NumberRule, t: number[], answer: string): PsychotechHint {
  const last = t[t.length - 1]
  switch (rule) {
    case 'arithmetic':
      return { id: 'solveAdd', params: { a: last, b: t[1] - t[0], answer } }
    case 'geometric':
      return { id: 'solveTimes', params: { a: last, b: t[1] / t[0], answer } }
    case 'growingStep': {
      const growth = t[2] - t[1] - (t[1] - t[0])
      return { id: 'solveAdd', params: { a: last, b: last - t[3] + growth, answer } }
    }
    case 'alternateOps':
      return { id: 'solveTimes', params: { a: last, b: 2, answer } }
    case 'fibonacci':
      return { id: 'solveAdd', params: { a: t[3], b: last, answer } }
    case 'squares': {
      // (f + 1)² − f² = 2f + 1, so the first difference gives the first base and then the constant.
      const first = (t[1] - t[0] - 1) / 2
      return { id: 'solveSquare', params: { n: first + 5, offset: signed(t[0] - first ** 2), answer } }
    }
    case 'interleaved':
      // The 6th term belongs to the series in the even places (2nd, 4th, 6th), which goes down.
      return { id: 'solveMinus', params: { a: t[3], b: t[1] - t[3], answer } }
  }
}

const LETTER_METHOD = { easy: 'letterStep', medium: 'letterAlternate', hard: 'letterGrowing' } as const

function letterSolution(level: Question['level'], terms: string[], answer: string): PsychotechHint {
  const steps = terms.slice(1).map((letter, i) => letterStep(terms[i], letter))
  const next =
    level === 'easy' ? steps[0] : level === 'medium' ? steps[steps.length - 2] : steps[steps.length - 1] + 1
  return { id: 'solveLetter', params: { last: terms[terms.length - 1], step: next, answer } }
}

/** The three groups of a syllogism, in the order its method sentence names them. */
function groups(level: Question['level'], premises: Statement[]) {
  if (level === 'hard') {
    const all = premises.find((premise) => premise.q === 'all') ?? premises[0]
    const some = premises.find((premise) => premise.q === 'some') ?? premises[1]
    return { a: all.a, b: all.b, c: some.a }
  }
  const [first, second] = premises
  return { a: first.a, b: first.b, c: level === 'easy' ? second.b : second.a }
}

const SYLLOGISM_METHOD = { easy: 'syllogismChain', medium: 'syllogismApart', hard: 'syllogismSome' } as const
const MATRIX_METHOD = { easy: 'matrixRows', medium: 'matrixShift', hard: 'matrixAll' } as const

/** Numbers the method sentences need that the question does not show directly. */
function mathParams(topic: MathTopic, params: Record<string, number | string>) {
  const n = (key: string) => Number(params[key])
  switch (topic) {
    case 'marbles':
      return { ...params, total: n('red') + n('blue') + n('green') }
    case 'squareFromPerimeter':
      return { ...params, side: n('perimeter') / 4 }
    case 'twoDraws':
      return { ...params, total: n('red') + n('blue'), less: n('red') + n('blue') - 1, redLess: n('red') - 1 }
    case 'arrangements':
      return { ...params, less: n('people') - 1 }
    case 'polygonAngles':
      return { ...params, less: n('sides') - 2 }
    case 'discount':
      return { ...params, pay: 100 - n('percent') }
    default:
      return params
  }
}

/** The clue, the method and the solution of a question. */
export function psychotechHints(question: Question): HintSet {
  const answer =
    question.kind === 'matrix' || question.kind === 'syllogism' ? '' : question.options[question.answer]
  switch (question.kind) {
    case 'series':
      if (question.skill === 'numerical')
        return [
          { id: 'numberClue' },
          { id: `number_${question.rule}` },
          numberSolution(question.rule, question.terms.map(Number), answer),
        ]
      return [
        { id: 'letterClue' },
        { id: LETTER_METHOD[question.level] },
        letterSolution(question.level, question.terms, answer),
      ]
    case 'syllogism':
      return [
        { id: 'syllogismClue' },
        { id: SYLLOGISM_METHOD[question.level], params: groups(question.level, question.premises) },
        { id: 'solveStatement', statement: question.options[question.answer] },
      ]
    case 'matrix':
      return [
        { id: 'matrixClue' },
        { id: MATRIX_METHOD[question.level] },
        { id: 'solveFigure', figure: question.options[question.answer] },
      ]
    case 'math': {
      const params = mathParams(question.topic, question.params)
      return [
        { id: `mathClue_${question.topic}`, params },
        { id: `mathMethod_${question.topic}`, params },
        { id: 'solveMath', params: { answer } },
      ]
    }
    case 'analogy': {
      const params = { a: question.a, b: question.b, c: question.c, answer }
      return [
        { id: 'analogyClue', params },
        { id: 'analogyMethod', params },
        { id: 'solveAnalogy', params },
      ]
    }
    case 'synonym': {
      const params = { word: question.word, answer }
      return [
        { id: 'synonymClue', params },
        { id: 'synonymMethod', params },
        { id: 'solveSynonym', params },
      ]
    }
    case 'odd': {
      const common = question.options.find((symbol) => symbol !== answer) ?? ''
      return [
        { id: 'oddClue' },
        { id: 'oddMethod', params: { odd: answer, common } },
        {
          id: 'solveOdd',
          params: {
            row: Math.floor(question.answer / question.columns) + 1,
            column: (question.answer % question.columns) + 1,
          },
        },
      ]
    }
  }
}
