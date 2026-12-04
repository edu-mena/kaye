import { dec, frac, logOf, sup } from '../kit'
import { topic } from './topic'

// Topic 37: properties of logarithms. Theme from College Algebra 2e (CC BY 4.0), section 6.5; written from scratch.

/** Pairs whose product is 10ⁿ: [p, q, n]. */
const TENS = [
  [4, 25, 2],
  [2, 50, 2],
  [5, 20, 2],
  [8, 125, 3],
  [2, 500, 3],
  [4, 250, 3],
  [25, 40, 3],
  [16, 625, 4],
] as const

/** Powers of a common base for the change of base: [c, i, j] gives log of cʲ in base cⁱ = j/i. */
const CHANGE = [
  [2, 2, 3],
  [2, 3, 2],
  [2, 2, 5],
  [2, 3, 4],
  [3, 2, 3],
  [3, 2, 1],
  [2, 4, 2],
  [5, 2, 3],
] as const

export default topic({
  id: 't37',
  intro: [
    'Como os logaritmos são expoentes, herdam as regras das potências. O logaritmo de um produto é a soma dos logaritmos: log(xy) = log x + log y (porque aᵐ × aⁿ = aᵐ⁺ⁿ). O de um quociente é a diferença: log(x/y) = log x − log y. E o de uma potência traz o expoente para a frente: log(xⁿ) = n log x.',
    'Estas regras servem nos dois sentidos: desenvolver (log(x³y) = 3 log x + log y) e condensar (log 4 + log 25 = log 100 = 2). Para calcular um logaritmo numa base que a calculadora não tem, usa-se a mudança de base: logₐ x = log x / log a (ou com ln).',
    'Não há regra para a soma: log(x + y) NÃO é log x + log y. E log x × log y não é log(xy). Estes dois erros aparecem em quase todos os exames.',
  ],
  rule: 'log(xy) = log x + log y · log(x/y) = log x − log y · log(xⁿ) = n log x · logₐ x = log x / log a · log(x + y) ≠ log x + log y.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'log 4 + log 25 = log 100 = 2', note: 'Somar logaritmos é multiplicar dentro.' },
        { text: 'log₂ 48 − log₂ 3 = log₂ 16 = 4', note: 'Subtrair é dividir dentro.' },
        { text: 'log(x³y) = 3 log x + log y', note: 'Produto e potência.' },
        { text: 'log₄ 8 = log₂ 8 / log₂ 4 = 3/2', note: 'Mudança para a base 2.' },
        { text: 'log(2 + 3) = log 2 + log 3?', note: 'Erro comum: não há regra para a soma.' },
      ],
    },
  ],
  points: [
    'Produto: soma. Quociente: diferença.',
    'Potência: o expoente passa para a frente.',
    'Mudança de base: logₐ x = log x / log a.',
    'log(x + y) e log x × log y não se simplificam.',
  ],
  quiz: [
    { prompt: 'log(ab) é igual a…', options: ['log a + log b', 'log a × log b', 'log(a + b)'], answer: 0 },
    { prompt: 'log(x³) é igual a…', options: ['log(3x)', '3 log x', '(log x)³'], answer: 1 },
    { prompt: 'Quanto é log₂ 12 − log₂ 3?', options: ['log₂ 9', '4', '2'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [p, q, n] = c.pick(TENS)
      return c.num(`Calcula log ${p} + log ${q}.`, n, `log(${p} × ${q}) = log ${p * q} = ${n}.`)
    },
    (c) => {
      const [b, q, n] = [c.pick([2, 3] as const), c.pick([3, 5, 6, 7] as const), c.int(1, 4)]
      const p = q * b ** n
      return c.num(
        `Calcula ${logOf(b)} ${p} − ${logOf(b)} ${q}.`,
        n,
        `${logOf(b)}(${p}/${q}) = ${logOf(b)} ${b ** n} = ${n}.`,
      )
    },
    (c) => {
      const [m, k] = [c.int(-5, 5) || 2, c.int(2, 6)]
      return c.num(
        `Se log x = ${dec(m)}, quanto é log(x${sup(k)})?`,
        k * m,
        `log(x${sup(k)}) = ${k} log x = ${k} × (${dec(m)}) = ${dec(k * m)}.`,
      )
    },
    (c) => {
      const [m, n, p, q, divide] = [c.int(-4, 5), c.int(-4, 5), c.int(1, 3), c.int(1, 3), c.int(0, 1) === 1]
      const inside = divide
        ? `x${p > 1 ? sup(p) : ''}/y${q > 1 ? sup(q) : ''}`
        : `x${p > 1 ? sup(p) : ''}y${q > 1 ? sup(q) : ''}`
      const answer = p * m + (divide ? -q * n : q * n)
      return c.num(
        `Se log x = ${dec(m)} e log y = ${dec(n)}, quanto é log(${inside})?`,
        answer,
        `${p} log x ${divide ? '−' : '+'} ${q} log y = ${p} × (${dec(m)}) ${divide ? '−' : '+'} ${q} × (${dec(n)}) = ${dec(answer)}.`,
      )
    },
    (c) => {
      const k = c.int(2, 5)
      return c.ask(
        `Desenvolve log(x${sup(k)}y).`,
        `${k} log x + log y`,
        [`log ${k}x + log y`, `${k} log x × log y`, `${k}(log x + log y)`],
        `Produto → soma; a potência traz o ${k} para a frente, só no x.`,
      )
    },
    (c) => {
      const [r, s, q] = [c.int(2, 6), c.int(2, 9), c.int(2, 9)]
      const p = r * s
      return c.ask(
        `Escreve log ${p} + log ${q} − log ${r} como um só logaritmo.`,
        `log ${s * q}`,
        [`log ${p + q - r}`, `log ${p * q * r}`, `log ${p * q}`],
        `log(${p} × ${q} / ${r}) = log ${s * q}.`,
      )
    },
    (c) => {
      const [base, i, j] = c.pick(CHANGE)
      return c.ask(
        `Quanto é ${logOf(base ** i)} ${base ** j}?`,
        frac(j, i),
        [frac(i, j), dec(j - i), frac(j, i + 1)],
        `Muda para a base ${base}: ${logOf(base)} ${base ** j} / ${logOf(base)} ${base ** i} = ${j}/${i}.`,
      )
    },
    (c) => {
      const [m, n] = [c.int(1, 6), c.int(1, 6)]
      return c.num(
        `Quanto é log₂ ${2 ** m} + log₂ ${2 ** n}?`,
        m + n,
        `${m} + ${n} = ${m + n}, que é log₂ ${2 ** (m + n)} (o produto), não log₂ ${2 ** m + 2 ** n} (a soma).`,
      )
    },
    (c) => {
      const [b, n] = [c.pick([2, 3, 5, 10] as const), c.int(1, 4)]
      return c.num(
        `Quanto é ${logOf(b)}(1/${b ** n})?`,
        -n,
        `${logOf(b)} 1 − ${logOf(b)} ${b ** n} = 0 − ${n} = ${dec(-n)}.`,
      )
    },
  ],
})
