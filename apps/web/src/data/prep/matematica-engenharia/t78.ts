import { dec, derive, evaluate, factor, frac, poly } from '../kit'
import { topic } from './topic'

// Topic 78: tangent lines and linear approximation. Theme from OpenStax Precalculus 2e (CC BY 4.0), section 12.4;
// written from scratch.

/** "y = 2x − 3". */
const line = (m: number, b: number) => `y = ${poly([m, b])}`

export default topic({
  id: 't78',
  intro: [
    'A reta tangente ao gráfico de f no ponto de abcissa a passa por (a, f(a)) e tem declive f′(a). A equação é y − f(a) = f′(a)(x − a), ou seja, y = f′(a) x + (f(a) − a f′(a)).',
    'A tangente é horizontal onde f′(x) = 0 (nos vértices, máximos e mínimos). Para encontrar o ponto onde a tangente tem um declive dado m, resolve-se f′(x) = m. A reta normal, perpendicular à tangente, tem declive −1/f′(a).',
    'Perto de a, o gráfico confunde-se com a tangente: f(a + h) ≈ f(a) + f′(a) × h. É a aproximação linear, muito usada em Engenharia para fazer contas de cabeça: √101 ≈ 10 + 1/20 = 10,05.',
  ],
  rule: 'Tangente em a: y = f(a) + f′(a)(x − a) · horizontal: f′(x) = 0 · normal: declive −1/f′(a) · aproximação linear: f(a + h) ≈ f(a) + f′(a) h.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = x² em a = 3: f(3) = 9, f′(3) = 6, y = 6x − 9', note: '9 + 6(x − 3).' },
        { text: 'f(x) = x² − 4x: tangente horizontal em x = 2', note: 'f′(x) = 2x − 4 = 0.' },
        { text: 'Tangente a eˣ em 0: y = x + 1', note: 'f(0) = 1, f′(0) = 1.' },
        { text: '√101 ≈ 10 + 1/(2 × 10) = 10,05', note: 'f(x) = √x, a = 100, h = 1.' },
        { text: 'Tangente a x² em 3: y = 6x?', note: 'Erro comum: esquecer que a reta passa por (3, 9).' },
      ],
    },
  ],
  points: [
    'Declive da tangente: f′(a).',
    'Passa por (a, f(a)).',
    'Horizontal: f′(x) = 0.',
    'f(a + h) ≈ f(a) + f′(a) h.',
  ],
  quiz: [
    {
      prompt: 'Qual é o declive da tangente ao gráfico de f no ponto de abcissa a?',
      options: ['f′(a)', 'f(a)', 'a'],
      answer: 0,
    },
    {
      prompt: 'Qual é a tangente a f(x) = x² em x = 1?',
      options: ['y = 2x', 'y = 2x − 1', 'y = x + 1'],
      answer: 1,
    },
    {
      prompt: 'Onde é horizontal a tangente a f(x) = x² − 6x?',
      options: ['x = 6', 'x = 0', 'x = 3'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [coefs, a] = [[c.int(1, 3) * c.pick([1, -1] as const), c.int(-6, 6), c.int(-9, 9)], c.int(-3, 3)]
      const [fa, m] = [evaluate(coefs, a), evaluate(derive(coefs), a)]
      const b = fa - a * m
      return c.ask(
        `Qual é a equação da reta tangente ao gráfico de f(x) = ${poly(coefs)} no ponto de abcissa ${dec(a)}?`,
        line(m, b),
        [line(m, fa), line(m, -b), line(m + 1, b)],
        `f(${dec(a)}) = ${dec(fa)} e f′(${dec(a)}) = ${dec(m)}: y = ${dec(fa)} + ${factor(m)}(x − ${factor(a)}) = ${poly([m, b])}.`,
      )
    },
    (c) => {
      const [coefs, a] = [[1, c.int(-3, 3), c.int(-6, 6), c.int(-9, 9)], c.int(-2, 2)]
      return c.num(
        `Qual é o declive da reta tangente ao gráfico de f(x) = ${poly(coefs)} em x = ${dec(a)}?`,
        evaluate(derive(coefs), a),
        `f′(x) = ${poly(derive(coefs))}; f′(${dec(a)}) = ${dec(evaluate(derive(coefs), a))}.`,
      )
    },
    (c) => {
      const [coefs, a] = [[c.int(1, 3) * c.pick([1, -1] as const), c.int(-6, 6), c.int(-9, 9)], c.int(-3, 3)]
      const [fa, m] = [evaluate(coefs, a), evaluate(derive(coefs), a)]
      return c.num(
        `A reta tangente ao gráfico de f(x) = ${poly(coefs)} em x = ${dec(a)} corta o eixo dos yy em que ordenada?`,
        fa - a * m,
        `y = ${dec(fa)} + ${factor(m)}(x − ${factor(a)}); com x = 0: ${dec(fa)} − ${factor(m)} × ${factor(a)} = ${dec(fa - a * m)}.`,
      )
    },
    (c) => {
      const [a, x0] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-6, 6)]
      const b = -2 * a * x0
      return c.num(
        `Em que abcissa é horizontal a tangente ao gráfico de f(x) = ${poly([a, b, c.int(-9, 9)])}?`,
        x0,
        `f′(x) = ${poly([2 * a, b])} = 0 ⇔ x = ${dec(x0)}.`,
      )
    },
    (c) => {
      const [a, b, x0] = [c.int(1, 4), c.int(-8, 8), c.int(-4, 4)]
      const m = 2 * a * x0 + b
      return c.num(
        `Em que ponto do gráfico de f(x) = ${poly([a, b, 0])} a tangente tem declive ${dec(m)}? (dá a abcissa)`,
        x0,
        `f′(x) = ${poly([2 * a, b])} = ${dec(m)} ⇔ x = ${dec(x0)}.`,
      )
    },
    (c) => {
      const [a, m, k] = [c.int(-3, 3), c.pick([1, 2, 3, 4, 5, -1, -2, -3, -4] as const), c.int(-9, 9)]
      const coefs = [1, m - 2 * a, k]
      return c.ask(
        `Qual é o declive da reta normal (perpendicular à tangente) ao gráfico de f(x) = ${poly(coefs)} em x = ${dec(a)}?`,
        frac(-1, m),
        [frac(1, m), dec(m), dec(-m)],
        `f′(x) = ${poly(derive(coefs))}, f′(${dec(a)}) = ${dec(m)}; a normal tem declive −1/f′(${dec(a)}) = ${frac(-1, m)}.`,
      )
    },
    (c) => {
      const a = c.int(1, 6) * c.pick([1, -1] as const)
      return c.ask(
        `A tangente ao gráfico de f(x) = 1/x em x = ${dec(a)} corta o eixo dos yy em que ordenada?`,
        frac(2, a),
        [frac(1, a), frac(-1, a * a), frac(-2, a)],
        `f(${dec(a)}) = ${frac(1, a)}, f′(${dec(a)}) = ${frac(-1, a * a)}; em x = 0: ${frac(1, a)} − (${frac(-1, a * a)}) × ${factor(a)} = ${frac(2, a)}.`,
      )
    },
    (c) => {
      const k = c.int(1, 5)
      return c.ask(
        `Qual é a reta tangente ao gráfico de f(x) = e${k === 1 ? 'ˣ' : `^(${k}x)`} em x = 0?`,
        line(k, 1),
        [line(1, 1), line(k, 0), line(1, k)],
        `f(0) = 1 e f′(0) = ${k}: y = ${poly([k, 1])}.`,
      )
    },
    (c) => {
      const [s, h] = [c.pick([5, 10, 20] as const), c.int(1, 4) * c.pick([1, -1] as const)]
      const value = s + h / (2 * s)
      return c.num(
        `Usa a aproximação linear de f(x) = √x em ${s * s} para estimar √${s * s + h}. (decimal)`,
        value,
        `f(${s * s}) = ${s}, f′(${s * s}) = 1/${2 * s}: √${s * s + h} ≈ ${s} ${h < 0 ? '−' : '+'} ${Math.abs(h)}/${2 * s} = ${dec(value)}.`,
        0.0001,
      )
    },
  ],
})
