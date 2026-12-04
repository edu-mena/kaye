import { dec, raise, roots, sup } from '../kit'
import { topic } from './topic'

// Topic 34: exponential equations. Theme from College Algebra 2e (CC BY 4.0), section 6.6; written from scratch.

/** Powers of a common base c: [c, i, j] gives (cⁱ)ˣ = cʲ, so x = j/i. */
const SAME = [
  [2, 2, 3],
  [2, 3, 2],
  [2, 2, 5],
  [2, 3, 4],
  [2, 4, 3],
  [3, 2, 3],
  [3, 3, 2],
  [5, 2, 3],
  [2, 2, 1],
] as const

export default topic({
  id: 't34',
  intro: [
    'Uma equação exponencial tem a incógnita no expoente, como 2ˣ = 32. A ideia é escrever os dois membros como potências da MESMA base; depois, como a função exponencial é injetiva, os expoentes têm de ser iguais: aᵐ = aⁿ ⇔ m = n.',
    'Muitas vezes é preciso reconhecer a base comum: 32 = 2⁵, 81 = 3⁴, 1/9 = 3⁻², 1 = a⁰. Em 4ˣ = 8, os dois são potências de 2: (2²)ˣ = 2³ ⇔ 2x = 3 ⇔ x = 3/2. As regras das potências fazem o resto: aˣ × a³ = aˣ⁺³.',
    'Como aˣ é sempre positivo, uma equação como 2ˣ = −4 ou 2ˣ = 0 não tem solução. Quando não há base comum (2ˣ = 7), usa-se o logaritmo, que se vê mais à frente.',
  ],
  rule: 'aᵐ = aⁿ ⇔ m = n · escreve tudo na mesma base · 1 = a⁰, 1/aⁿ = a⁻ⁿ, (aᵐ)ˣ = aᵐˣ · aˣ > 0: aˣ = 0 ou aˣ < 0 é impossível.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '3ˣ = 81 ⇔ 3ˣ = 3⁴ ⇔ x = 4', note: 'A mesma base, os expoentes iguais.' },
        { text: '2ˣ⁺¹ = 16 ⇔ x + 1 = 4 ⇔ x = 3', note: 'O expoente pode ser uma expressão.' },
        { text: '5ˣ = 1/25 ⇔ 5ˣ = 5⁻² ⇔ x = −2', note: 'O inverso dá expoente negativo.' },
        { text: '9ˣ = 27 ⇔ 3²ˣ = 3³ ⇔ x = 3/2', note: 'Base comum 3.' },
        { text: '2ˣ = 8 ⇔ x = 8/2 = 4?', note: 'Erro comum: dividir pela base. 2³ = 8, x = 3.' },
      ],
    },
  ],
  points: [
    'Escreve os dois membros na mesma base.',
    'Bases iguais: iguala os expoentes.',
    '1 = a⁰ e 1/aⁿ = a⁻ⁿ.',
    'aˣ nunca é zero nem negativo.',
  ],
  quiz: [
    { prompt: 'Resolve 2ˣ = 8.', options: ['x = 3', 'x = 4', 'x = 2'], answer: 0 },
    { prompt: 'Resolve 3ˣ = 1.', options: ['x = 1', 'x = 0', 'x = 3'], answer: 1 },
    { prompt: 'Resolve 2ˣ = −4.', options: ['x = −2', 'x = 2', 'Não tem solução'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, n] = [c.int(2, 5), c.int(1, 5)]
      return c.num(`Resolve ${a}ˣ = ${a ** n}.`, n, `${a ** n} = ${a}${sup(n)}, logo x = ${n}.`)
    },
    (c) => {
      const [a, n, p] = [c.int(2, 3), c.int(1, 6), c.int(1, 5)]
      return c.num(
        `Resolve ${a}${raise(`x + ${p}`)} = ${a ** n}.`,
        n - p,
        `${a ** n} = ${a}${sup(n)}: x + ${p} = ${n}, logo x = ${dec(n - p)}.`,
      )
    },
    (c) => {
      const [base, i, j] = c.pick(SAME)
      return c.num(
        `Resolve ${base ** i}ˣ = ${base ** j}.`,
        j / i,
        `Base comum ${base}: ${base}${raise(`${i}x`)} = ${base}${sup(j)}, logo ${i}x = ${j} e x = ${dec(j / i)}.`,
        0.001,
      )
    },
    (c) => {
      const [a, n] = [c.int(2, 5), c.int(1, 4)]
      return c.num(`Resolve ${a}ˣ = 1/${a ** n}.`, -n, `1/${a ** n} = ${a}${sup(-n)}, logo x = ${dec(-n)}.`)
    },
    (c) => {
      const [a, x, p] = [c.int(2, 3), c.int(1, 4), c.int(1, 5)]
      const q = 2 * x - p
      return c.num(
        `Resolve ${a}${raise(`2x − ${p}`)} = ${q >= 0 ? a ** q : `1/${a ** -q}`}.`,
        x,
        `O segundo membro é ${a}${sup(q)}: 2x − ${p} = ${dec(q)}, logo x = ${x}.`,
      )
    },
    (c) => {
      const [a, k] = [c.int(2, 3), c.int(1, 3)]
      return c.ask(
        `Resolve ${a}^(x²) = ${a ** (k * k)}.`,
        roots(-k, k),
        [`x = ${k}`, `x = ${k * k}`, roots(-k * k, k * k)],
        `${a ** (k * k)} = ${a}${sup(k * k)}: x² = ${k * k}, logo x = ±${k}.`,
      )
    },
    (c) => {
      const [a, p, n] = [c.int(2, 3), c.int(1, 4), c.int(5, 8)]
      return c.num(
        `Resolve ${a}ˣ × ${a}${sup(p)} = ${a ** n}.`,
        n - p,
        `${a}ˣ × ${a}${sup(p)} = ${a}${raise(`x + ${p}`)} = ${a}${sup(n)}: x = ${n - p}.`,
      )
    },
    (c) => {
      const [a, n] = [c.int(2, 5), c.int(1, 3)]
      return c.ask(
        `Resolve ${a}ˣ = ${dec(-(a ** n))}.`,
        'Não tem solução',
        [`x = ${dec(-n)}`, `x = ${n}`, 'x = 0'],
        `${a}ˣ é sempre positivo: nunca dá ${dec(-(a ** n))}.`,
      )
    },
    (c) => {
      const [a, n] = [c.int(2, 4), c.int(1, 4)]
      return c.num(
        `Resolve (1/${a})ˣ = ${a ** n}.`,
        -n,
        `(1/${a})ˣ = ${a}${raise('−x')} e ${a ** n} = ${a}${sup(n)}: −x = ${n}, x = ${dec(-n)}.`,
      )
    },
  ],
})
