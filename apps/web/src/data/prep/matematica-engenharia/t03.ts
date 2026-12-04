import { dec, frac, sup } from '../kit'
import { topic } from './topic'

// Topic 3: powers and the rules of exponents. Theme from OpenStax Prealgebra 2e (CC BY 4.0), section 10.2, and College
// Algebra 2e, section 1.2; written from scratch.

export default topic({
  id: 't03',
  intro: [
    'Uma potência aⁿ é uma multiplicação repetida: a (a base) multiplicado por si mesmo n vezes (n é o expoente). Assim, 2⁵ = 2 × 2 × 2 × 2 × 2 = 32. Em Engenharia aparecem a toda a hora: áreas (m²), volumes (m³), potências de 10 nas unidades.',
    'As regras vêm todas da definição. Ao multiplicar potências da mesma base, juntam-se os fatores, por isso somam-se os expoentes; ao dividir, cortam-se fatores, por isso subtraem-se. Uma potência de uma potência multiplica os expoentes. Daqui sai também que a⁰ = 1 e que a⁻ⁿ = 1/aⁿ, sempre com a ≠ 0.',
    'O sinal da base conta: uma base negativa com expoente par dá um resultado positivo, com expoente ímpar dá negativo. E as regras só valem para a mesma base: 2³ × 3² não se junta numa só potência.',
  ],
  rule: 'aᵐ × aⁿ = aᵐ⁺ⁿ · aᵐ ÷ aⁿ = aᵐ⁻ⁿ · (aᵐ)ⁿ = aᵐˣⁿ · (a × b)ⁿ = aⁿ × bⁿ · a⁰ = 1 · a⁻ⁿ = 1/aⁿ (a ≠ 0).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '3⁴ × 3² = 3⁶ = 729', note: 'A mesma base: somam-se os expoentes.' },
        { text: '5⁷ ÷ 5⁵ = 5² = 25', note: 'A mesma base: subtraem-se os expoentes.' },
        { text: '(2³)² = 2⁶ = 64', note: 'Potência de potência: multiplicam-se os expoentes.' },
        { text: '2⁻³ = 1/2³ = 1/8', note: 'O expoente negativo dá o inverso, não um número negativo.' },
        { text: '2³ × 2⁴ ≠ 4⁷', note: 'Erro comum: multiplicar as bases. A base fica 2: 2⁷ = 128.' },
      ],
    },
  ],
  points: [
    'Multiplicar com a mesma base: somar expoentes. Dividir: subtrair.',
    'Potência de potência: multiplicar expoentes.',
    'a⁰ = 1 e a⁻ⁿ = 1/aⁿ, com a ≠ 0.',
    'Base negativa: expoente par dá positivo, ímpar dá negativo.',
  ],
  quiz: [
    { prompt: 'Quanto é 2³ × 2²?', options: ['4⁵', '2⁶', '2⁵'], answer: 2 },
    { prompt: 'Quanto é 4⁻¹?', options: ['1/4', '−4', '−1/4'], answer: 0 },
    { prompt: 'Quanto é (−2)⁴?', options: ['−16', '16', '−8'], answer: 1 },
  ],
  exercises: [
    (c) => {
      const [a, m, n] = [c.int(2, 9), c.int(2, 9), c.int(2, 9)]
      return c.num(
        `Escreve ${a}${sup(m)} × ${a}${sup(n)} como uma só potência de ${a}. Qual é o expoente?`,
        m + n,
        `A mesma base: somam-se os expoentes, ${m} + ${n} = ${m + n}.`,
      )
    },
    (c) => {
      const [a, n] = [c.int(2, 9), c.int(2, 6)]
      const m = n + c.int(1, 8)
      return c.num(
        `Escreve ${a}${sup(m)} ÷ ${a}${sup(n)} como uma só potência de ${a}. Qual é o expoente?`,
        m - n,
        `A mesma base: subtraem-se os expoentes, ${m} − ${n} = ${m - n}.`,
      )
    },
    (c) => {
      const [a, m, n] = [c.int(2, 9), c.int(2, 6), c.int(2, 5)]
      return c.num(
        `Escreve (${a}${sup(m)})${sup(n)} como uma só potência de ${a}. Qual é o expoente?`,
        m * n,
        `Potência de potência: multiplicam-se os expoentes, ${m} × ${n} = ${m * n}.`,
      )
    },
    (c) => {
      const [a, n] = [c.int(2, 5), c.int(1, 3)]
      return c.ask(
        `Quanto é ${a}${sup(-n)}?`,
        frac(1, a ** n),
        [dec(-(a ** n)), frac(-1, a ** n), dec(-a * n)],
        `O expoente negativo dá o inverso: ${a}${sup(-n)} = 1/${a}${sup(n)} = 1/${a ** n}.`,
      )
    },
    (c) => {
      const [a, n] = [c.int(2, 4), c.int(2, 5)]
      return c.num(
        `Calcula (−${a})${sup(n)}.`,
        (-a) ** n,
        `Expoente ${n % 2 === 0 ? 'par: o resultado é positivo' : 'ímpar: o resultado é negativo'}; ${a}${sup(n)} = ${a ** n}.`,
      )
    },
    (c) => {
      const [a, b, n] = c.pick([
        [2, 5, c.int(2, 4)],
        [4, 25, c.int(2, 3)],
        [5, 20, c.int(2, 3)],
        [2, 50, c.int(2, 3)],
      ] as const)
      return c.num(
        `Calcula ${a}${sup(n)} × ${b}${sup(n)} sem calcular cada potência.`,
        (a * b) ** n,
        `O mesmo expoente: (${a} × ${b})${sup(n)} = ${a * b}${sup(n)} = ${(a * b) ** n}.`,
      )
    },
    (c) => {
      const a = c.int(2, 99)
      return c.ask(
        `Quanto é ${a}⁰?`,
        '1',
        ['0', String(a), 'Não existe'],
        'Qualquer base diferente de zero elevada a zero dá 1: aⁿ ÷ aⁿ = a⁰ = 1.',
      )
    },
    (c) => {
      const [m, n] = [c.int(2, 7), c.int(2, 7)]
      const k = c.int(1, m + n - 1)
      return c.ask(
        `Simplifica (x${sup(m)} × x${sup(n)}) ÷ x${sup(k)}, com x ≠ 0.`,
        `x${sup(m + n - k)}`,
        [`x${sup(m * n - k)}`, `x${sup(m + n + k)}`, `x${sup(m * n * k)}`],
        `Soma e depois subtrai: ${m} + ${n} − ${k} = ${m + n - k}.`,
      )
    },
    (c) => {
      const n = c.int(1, 4)
      return c.num(
        `Escreve 10${sup(-n)} em número decimal (com vírgula).`,
        10 ** -n,
        `10${sup(-n)} = 1/10${sup(n)} = ${dec(10 ** -n)}.`,
        1e-9,
      )
    },
  ],
})
