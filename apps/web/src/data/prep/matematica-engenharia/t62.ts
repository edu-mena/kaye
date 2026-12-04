import { dec, frac } from '../kit'
import { topic } from './topic'

// Topic 62: infinite geometric series. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.4; written from
// scratch.

/** Ratios with |r| < 1, as [numerator, denominator], and the multiple of u₁ that makes the sum whole. */
const RATIOS = [
  [1, 2, 1],
  [1, 3, 2],
  [1, 4, 3],
  [-1, 2, 3],
  [2, 3, 1],
  [1, 5, 4],
  [-1, 3, 4],
] as const

export default topic({
  id: 't62',
  intro: [
    'Somar infinitos termos pode dar um número finito. Numa PG com |r| < 1, rⁿ aproxima-se de 0 quando n cresce, e a fórmula Sₙ = u₁ (1 − rⁿ)/(1 − r) aproxima-se de S = u₁ / (1 − r). Diz-se que a série converge e que S é a sua soma.',
    'Se |r| ≥ 1, os termos não se aproximam de zero e a soma não fica num valor: a série diverge. Por isso, antes de usar a fórmula, verifica-se sempre que −1 < r < 1.',
    'É assim que se passam dízimas infinitas periódicas a fração: 0,777… = 0,7 + 0,07 + 0,007 + … = 0,7 / (1 − 0,1) = 7/9. E é o que dá a distância total de uma bola que ressalta sempre a uma fração da altura anterior.',
  ],
  rule: 'Se |r| < 1: u₁ + u₁r + u₁r² + … = u₁ / (1 − r) · se |r| ≥ 1: diverge · 0,ddd… = d/9 · 0,ababab… = ab/99.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '8 + 4 + 2 + 1 + … = 8 / (1 − 1/2) = 16', note: 'r = 1/2.' },
        { text: '9 − 3 + 1 − … = 9 / (1 + 1/3) = 6,75', note: 'r = −1/3: atenção ao sinal.' },
        { text: '0,363636… = 36/99 = 4/11', note: 'Período de 2 algarismos: 99.' },
        {
          text: 'Bola largada de 10 m que sobe a metade: 10 + 2 × 10 = 30 m',
          note: 'Cada ressalto sobe e desce.',
        },
        {
          text: '1 + 2 + 4 + … = 1 / (1 − 2) = −1?',
          note: 'Erro comum: com |r| ≥ 1 a série diverge, a fórmula não serve.',
        },
      ],
    },
  ],
  points: [
    'Converge só se |r| < 1.',
    'S = u₁ / (1 − r).',
    'Dízimas: d/9, ab/99.',
    'Ressaltos: sobe e desce, conta duas vezes.',
  ],
  quiz: [
    { prompt: 'Quanto é 1 + 1/2 + 1/4 + 1/8 + …?', options: ['2', '1', 'Infinito'], answer: 0 },
    {
      prompt: 'A série 1 + 3 + 9 + 27 + … converge?',
      options: ['Sim, para 1/(1 − 3)', 'Não', 'Sim, para 40'],
      answer: 1,
    },
    { prompt: 'Que fração é 0,333…?', options: ['3/10', '33/100', '1/3'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [[p, q, unit], k] = [c.pick(RATIOS), c.int(1, 6)]
      const u1 = k * unit * q
      const sum = u1 / (1 - p / q)
      return c.num(
        `Quanto é a soma da série geométrica com u₁ = ${u1} e razão ${frac(p, q)}? (decimal)`,
        sum,
        `|r| < 1, logo S = ${u1} / (1 − (${frac(p, q)})) = ${u1} / ${frac(q - p, q)} = ${dec(sum)}.`,
        0.001,
      )
    },
    (c) => {
      const r = c.pick([0.5, -0.5, 0.9, -0.9, 1, -1, 1.5, 2, -2, 0.1] as const)
      const converges = Math.abs(r) < 1
      return c.ask(
        `Uma série geométrica tem razão ${dec(r)}. Converge?`,
        converges ? 'Sim' : 'Não',
        [converges ? 'Não' : 'Sim'],
        `|r| = ${dec(Math.abs(r))}, ${converges ? 'menor que 1: converge' : 'não é menor que 1: diverge'}.`,
      )
    },
    (c) => {
      const d = c.int(1, 8)
      return c.ask(
        `Que fração é a dízima 0,${String(d).repeat(4)}…?`,
        frac(d, 9),
        [frac(d, 10), frac(11 * d, 100), frac(d, 99)],
        `0,${d} + 0,0${d} + … = 0,${d} / (1 − 0,1) = ${d}/9${frac(d, 9) === `${d}/9` ? '' : ` = ${frac(d, 9)}`}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(1, 9), c.int(0, 9)]
      const period = 10 * a + b
      const digits = `${a}${b}`
      return c.ask(
        `Que fração é a dízima 0,${digits.repeat(3)}…?`,
        frac(period, 99),
        [frac(period, 100), frac(period, 9), frac(period, 999)],
        `0,${digits} + 0,00${digits} + … = 0,${digits} / (1 − 0,01) = ${period}/99${frac(period, 99) === `${period}/99` ? '' : ` = ${frac(period, 99)}`}.`,
      )
    },
    (c) => {
      const [[p, q], k] = [
        c.pick([
          [1, 2],
          [1, 3],
          [1, 4],
          [2, 3],
          [3, 4],
        ] as const),
        c.int(1, 5),
      ]
      const h = k * (q - p) * 3
      const distance = h + (2 * h * p) / (q - p)
      return c.num(
        `Larga-se uma bola de ${h} m de altura. Em cada ressalto sobe ${frac(p, q)} da altura anterior. Que distância vertical percorre ao todo?`,
        distance,
        `Desce ${h}; depois sobe e desce ${dec((h * p) / q)} + … : ${h} + 2 × ${dec((h * p) / q)} / (1 − ${frac(p, q)}) = ${dec(distance)} m.`,
        0.001,
      )
    },
    (c) => {
      const [[p, q, unit], k] = [c.pick(RATIOS), c.int(1, 6)]
      const u1 = k * unit * q
      const sum = u1 / (1 - p / q)
      return c.ask(
        `Uma série geométrica tem u₁ = ${u1} e soma ${dec(sum)}. Qual é a razão?`,
        frac(p, q),
        [frac(-p, q), frac(q - p, q), frac(q, p)],
        `${dec(sum)} = ${u1} / (1 − r) ⇔ 1 − r = ${frac(u1 * (q - p), u1 * q)} ⇔ r = ${frac(p, q)}.`,
      )
    },
    (c) => {
      const [[p, q, unit], k] = [c.pick(RATIOS), c.int(1, 6)]
      const u1 = k * unit * q
      const sum = u1 / (1 - p / q)
      return c.num(
        `Uma série geométrica de razão ${frac(p, q)} tem soma ${dec(sum)}. Quanto é u₁?`,
        u1,
        `u₁ = S × (1 − r) = ${dec(sum)} × ${frac(q - p, q)} = ${u1}.`,
      )
    },
    (c) => {
      const d = c.int(2, 40) * 10
      return c.num(
        `Uma pessoa anda metade de um caminho de ${d} m, depois metade do que falta, depois metade do resto, e assim sem fim. Que distância percorre ao todo?`,
        d,
        `${d / 2} + ${dec(d / 4)} + … = ${d / 2} / (1 − 1/2) = ${d} m.`,
      )
    },
    (c) => {
      const [q, k] = [c.int(2, 6), c.int(1, 8)]
      const top = k * (q - 1)
      return c.num(
        `Quanto é ${top}/${q} + ${top}/${q * q} + ${top}/${q ** 3} + …?`,
        k,
        `u₁ = ${top}/${q} e r = 1/${q}: (${top}/${q}) / (1 − 1/${q}) = ${top}/${q - 1} = ${k}.`,
      )
    },
  ],
})
