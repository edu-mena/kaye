import { dec, frac, sup } from '../kit'
import { topic } from './topic'

// Topic 33: the exponential function. Theme from College Algebra 2e (CC BY 4.0), section 6.1; written from scratch.

/** Bases for "growing or shrinking": the text shown and the value. */
const BASES = [
  ['2', 2],
  ['3', 3],
  ['10', 10],
  ['1,5', 1.5],
  ['(1/2)', 0.5],
  ['0,8', 0.8],
  ['(2/3)', 2 / 3],
  ['0,1', 0.1],
] as const

/** " + 3", " − 2", or nothing. */
const shift = (k: number) => (k === 0 ? '' : ` ${k < 0 ? '−' : '+'} ${Math.abs(k)}`)

export default topic({
  id: 't33',
  intro: [
    'Na função exponencial f(x) = aˣ (com a > 0 e a ≠ 1), a variável está no expoente. Cada vez que x aumenta 1, o valor é multiplicado por a: é o modelo de tudo o que cresce ou diminui em percentagem fixa, como os juros, as populações e a radioatividade.',
    'Se a > 1, a função é crescente (e cresce cada vez mais depressa); se 0 < a < 1, é decrescente. Em qualquer caso, a⁰ = 1, por isso o gráfico passa em (0, 1), e aˣ é sempre positivo: o contradomínio é ]0, +∞[ e a reta y = 0 é uma assíntota horizontal.',
    'Em f(x) = aˣ + k, o gráfico sobe k: a assíntota passa a y = k e o contradomínio a ]k, +∞[. E em f(x) = c × aˣ, o valor inicial f(0) é c.',
  ],
  rule: 'f(x) = aˣ, a > 0 e a ≠ 1 · a > 1: crescente; 0 < a < 1: decrescente · a⁰ = 1, passa em (0, 1) · aˣ > 0, assíntota y = 0 · aˣ + k: assíntota y = k.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = 3ˣ: f(2) = 9, f(0) = 1, f(−1) = 1/3', note: 'O expoente negativo dá o inverso.' },
        { text: 'g(x) = (1/2)ˣ é decrescente', note: 'A base está entre 0 e 1.' },
        { text: 'h(x) = 2ˣ − 3: assíntota y = −3, contradomínio ]−3, +∞[', note: 'O −3 desce tudo.' },
        { text: 'P(t) = 500 × 2ᵗ: P(0) = 500, P(3) = 4000', note: 'O valor inicial é o fator da frente.' },
        { text: '2ˣ = 0 para algum x?', note: 'Erro comum: aˣ nunca é zero nem negativo.' },
      ],
    },
  ],
  points: [
    'a > 1 cresce; 0 < a < 1 decresce.',
    'a⁰ = 1: o gráfico passa em (0, 1).',
    'aˣ é sempre positivo; assíntota y = 0.',
    'aˣ + k: assíntota y = k; c × aˣ começa em c.',
  ],
  quiz: [
    { prompt: 'Quanto é 2⁰?', options: ['1', '0', '2'], answer: 0 },
    { prompt: 'Quanto é 3⁻²?', options: ['−9', '1/9', '−1/9'], answer: 1 },
    { prompt: 'A função y = (1/2)ˣ é…', options: ['crescente', 'constante', 'decrescente'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, n] = [c.int(2, 5), c.int(0, 4)]
      return c.num(`Se f(x) = ${a}ˣ, quanto é f(${n})?`, a ** n, `${a}${sup(n)} = ${a ** n}.`)
    },
    (c) => {
      const [a, n] = [c.int(2, 5), c.int(1, 3)]
      return c.ask(
        `Se f(x) = ${a}ˣ, quanto é f(${dec(-n)})?`,
        frac(1, a ** n),
        [dec(-(a ** n)), frac(-1, a ** n), dec(a ** n)],
        `${a}${sup(-n)} = 1/${a}${sup(n)} = 1/${a ** n}.`,
      )
    },
    (c) => {
      const [shown, value] = c.pick(BASES)
      const growing = value > 1
      return c.ask(
        `A função f(x) = ${shown}ˣ é…`,
        growing ? 'crescente' : 'decrescente',
        [growing ? 'decrescente' : 'crescente', 'constante'],
        `A base é ${growing ? 'maior que 1' : 'entre 0 e 1'}.`,
      )
    },
    (c) => {
      const [k, a] = [c.int(2, 900), c.int(2, 5)]
      return c.num(
        `Uma cultura tem N(t) = ${k} × ${a}ᵗ bactérias (t em horas). Quantas havia no início?`,
        k,
        `No início, t = 0 e ${a}⁰ = 1: N(0) = ${k}.`,
      )
    },
    (c) => {
      const [a, k] = [c.int(2, 9), c.int(-9, 9) || 4]
      return c.num(
        `Em que valor de y o gráfico de f(x) = ${a}ˣ${shift(k)} corta o eixo dos y?`,
        1 + k,
        `f(0) = ${a}⁰${shift(k)} = 1${shift(k)} = ${dec(1 + k)}.`,
      )
    },
    (c) => {
      const [a, k] = [c.int(2, 9), c.int(-9, 9) || -2]
      return c.ask(
        `Qual é a assíntota horizontal de f(x) = ${a}ˣ${shift(k)}?`,
        `y = ${dec(k)}`,
        ['y = 0', `x = ${dec(k)}`, `y = ${dec(1 + k)}`],
        `${a}ˣ aproxima-se de 0 sem lá chegar, por isso f(x) aproxima-se de ${dec(k)}.`,
      )
    },
    (c) => {
      const [m, n, a] = [c.int(-5, 8), c.int(-5, 8), c.int(2, 5)]
      const second = n === m ? m + 1 : n
      const up = c.int(0, 1) === 1
      const [low, high] = m < second ? [m, second] : [second, m]
      const base = up ? String(a) : `(1/${a})`
      return c.ask(
        `Qual é o maior: ${base}${sup(m)} ou ${base}${sup(second)}?`,
        `${base}${sup(up ? high : low)}`,
        [`${base}${sup(up ? low : high)}`, 'São iguais'],
        up
          ? `Base maior que 1: ganha o maior expoente.`
          : `Base entre 0 e 1: a função decresce, ganha o menor expoente.`,
      )
    },
    (c) => {
      const [k, a, n] = [c.int(2, 50), c.int(2, 4), c.int(1, 5)]
      return c.num(
        `Se f(x) = ${k} × ${a}ˣ, quanto é f(${n})?`,
        k * a ** n,
        `${k} × ${a}${sup(n)} = ${k} × ${a ** n} = ${k * a ** n}.`,
      )
    },
    (c) => {
      const [a, k] = [c.int(2, 9), c.int(-9, 9)]
      return c.ask(
        `Qual é o contradomínio de f(x) = ${a}ˣ${shift(k)}?`,
        `]${dec(k)}, +∞[`,
        [`[${dec(k)}, +∞[`, 'ℝ', `]${dec(1 + k)}, +∞[`],
        `${a}ˣ > 0, por isso f(x) > ${dec(k)}, sem nunca chegar a ${dec(k)}.`,
      )
    },
  ],
})
