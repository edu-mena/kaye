import { dec, frac, poly, sup, thousands } from '../kit'
import { topic } from './topic'

// Topic 64: the sigma notation and known sums. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.4;
// written from scratch.

/** "Σ (2k + 3), com k de 1 a 10". */
const sigma = (term: string, from: number, to: number) => `Σ ${term}, com k de ${from} a ${to}`

export default topic({
  id: 't64',
  intro: [
    'O símbolo Σ (sigma, o S grego) escreve uma soma longa de forma curta: Σ (2k + 1), com k de 1 a 5, quer dizer 3 + 5 + 7 + 9 + 11. A letra k é o índice; toma todos os valores inteiros entre o limite de baixo e o de cima, e há (cima − baixo + 1) parcelas.',
    'O Σ é linear: Σ (aₖ + bₖ) = Σ aₖ + Σ bₖ e Σ (c × aₖ) = c × Σ aₖ. Uma constante somada n vezes dá n × c. Com isto, e com algumas somas conhecidas, calcula-se quase tudo: Σ k = n(n + 1)/2, Σ k² = n(n + 1)(2n + 1)/6, Σ 2ᵏ (k de 0 a n) = 2ⁿ⁺¹ − 1.',
    'Algumas somas «encaixam»: em Σ 1/(k(k + 1)), cada parcela é 1/k − 1/(k + 1) e quase tudo se cancela, sobrando 1 − 1/(n + 1) = n/(n + 1). Chama-se soma telescópica.',
  ],
  rule: 'Σ (aₖ + bₖ) = Σ aₖ + Σ bₖ · Σ c aₖ = c Σ aₖ · Σ c (n parcelas) = nc · Σ k = n(n + 1)/2 · Σ k² = n(n + 1)(2n + 1)/6 · Σ 2ᵏ (0 a n) = 2ⁿ⁺¹ − 1.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Σ (3k − 1), com k de 1 a 10 = 3 × 55 − 10 = 155', note: 'Separar: 3 Σ k − Σ 1.' },
        { text: 'Σ k², com k de 1 a 5 = 5 × 6 × 11 / 6 = 55', note: '1 + 4 + 9 + 16 + 25.' },
        { text: 'Σ k, com k de 4 a 10 = 55 − 6 = 49', note: 'Tudo até 10 menos até 3.' },
        { text: 'Σ 1/(k(k + 1)), com k de 1 a 9 = 9/10', note: 'Telescópica.' },
        { text: 'Σ 5, com k de 1 a 8 = 5?', note: 'Erro comum: são 8 parcelas iguais a 5, dá 40.' },
      ],
    },
  ],
  points: [
    'Parcelas: cima − baixo + 1.',
    'Σ separa somas e tira constantes.',
    'Σ k = n(n + 1)/2; Σ k² = n(n + 1)(2n + 1)/6.',
    'Constante: n × c.',
  ],
  quiz: [
    { prompt: 'Quanto é Σ k, com k de 1 a 4?', options: ['10', '4', '16'], answer: 0 },
    { prompt: 'Quanto é Σ 3, com k de 1 a 6?', options: ['3', '18', '21'], answer: 1 },
    { prompt: 'Quantas parcelas tem Σ k, com k de 5 a 12?', options: ['7', '12', '8'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const n = c.int(10, 100)
      return c.num(
        `Quanto é ${sigma('k', 1, n)}?`,
        (n * (n + 1)) / 2,
        `${n} × ${n + 1} / 2 = ${thousands((n * (n + 1)) / 2)}.`,
      )
    },
    (c) => {
      const [value, n] = [c.int(2, 20) * c.pick([1, -1] as const), c.int(5, 40)]
      return c.num(
        `Quanto é ${sigma(dec(value), 1, n)}?`,
        value * n,
        `São ${n} parcelas iguais a ${dec(value)}: ${dec(value * n)}.`,
      )
    },
    (c) => {
      const [a, b, n] = [c.int(1, 6) * c.pick([1, -1] as const), c.int(-9, 9) || 1, c.int(5, 30)]
      const sum = (a * n * (n + 1)) / 2 + b * n
      return c.num(
        `Quanto é ${sigma(`(${poly([a, b], 'k')})`, 1, n)}?`,
        sum,
        `${dec(a)} × Σ k + ${b < 0 ? `(${dec(b)})` : b} × ${n} = ${dec(a)} × ${(n * (n + 1)) / 2} ${b < 0 ? '−' : '+'} ${Math.abs(b * n)} = ${dec(sum)}.`,
      )
    },
    (c) => {
      const n = c.int(4, 25)
      const sum = (n * (n + 1) * (2 * n + 1)) / 6
      return c.num(
        `Quanto é ${sigma('k²', 1, n)}?`,
        sum,
        `${n} × ${n + 1} × ${2 * n + 1} / 6 = ${thousands(sum)}.`,
      )
    },
    (c) => {
      const [from, to] = [c.int(3, 20), c.int(30, 80)]
      const sum = (to * (to + 1)) / 2 - ((from - 1) * from) / 2
      return c.num(
        `Quanto é ${sigma('k', from, to)}?`,
        sum,
        `Tudo até ${to} menos tudo até ${from - 1}: ${(to * (to + 1)) / 2} − ${((from - 1) * from) / 2} = ${thousands(sum)}.`,
      )
    },
    (c) => {
      const n = c.int(4, 15)
      return c.num(
        `Quanto é ${sigma('2ᵏ', 0, n)}?`,
        2 ** (n + 1) - 1,
        `1 + 2 + … + 2${sup(n)}: 2${sup(n + 1)} − 1 = ${thousands(2 ** (n + 1) - 1)}.`,
      )
    },
    (c) => {
      const [m, n] = [c.int(2, 9), c.int(8, 40)]
      return c.ask(
        `Como se escreve ${m} + ${2 * m} + ${3 * m} + … + ${m * n} com Σ?`,
        sigma(`${m}k`, 1, n),
        [sigma(`${m}k`, 1, m * n), sigma(`k + ${m}`, 1, n), sigma(`${m}k`, m, m * n)],
        `A parcela k é ${m}k, e ${m * n} = ${m} × ${n}: k vai de 1 a ${n}.`,
      )
    },
    (c) => {
      const [x, y, p, q] = [
        c.int(-30, 60),
        c.int(-30, 60),
        c.int(2, 5),
        c.int(1, 5) * c.pick([1, -1] as const),
      ]
      return c.num(
        `Sabe-se que Σ xₖ = ${dec(x)} e Σ yₖ = ${dec(y)} (com k de 1 a 20). Quanto é Σ (${p}xₖ ${q < 0 ? '−' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}yₖ)?`,
        p * x + q * y,
        `${p} × ${x < 0 ? `(${dec(x)})` : x} ${q < 0 ? '−' : '+'} ${Math.abs(q)} × ${y < 0 ? `(${dec(y)})` : y} = ${dec(p * x + q * y)}.`,
      )
    },
    (c) => {
      const n = c.int(3, 30)
      return c.ask(
        `Quanto é ${sigma('1/(k(k + 1))', 1, n)}?`,
        frac(n, n + 1),
        [frac(1, n + 1), frac(n + 1, n), frac(n, n + 2)],
        `Cada parcela é 1/k − 1/(k + 1); cancela-se tudo menos 1 − 1/${n + 1} = ${frac(n, n + 1)}.`,
      )
    },
  ],
})
