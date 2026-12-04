import { dec, poly, sub } from '../kit'
import { topic } from './topic'

// Topic 58: arithmetic progressions. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.2; written from
// scratch.

/** "uₙ = 3n − 2". */
const general = (a: number, b: number) => `uₙ = ${poly([a, b], 'n')}`

/** "(−3)" for a negative factor, "3" otherwise. */
const wrap = (value: number) => (value < 0 ? `(${dec(value)})` : dec(value))

export default topic({
  id: 't58',
  intro: [
    'Uma progressão aritmética (PA) é uma sucessão em que se passa de um termo ao seguinte somando sempre o mesmo número r, a razão: uₙ₊₁ = uₙ + r. Se r > 0 é crescente, se r < 0 é decrescente. Exemplo: 4, 7, 10, 13, … tem razão 3.',
    'Para chegar ao termo de ordem n somam-se n − 1 razões ao primeiro: uₙ = u₁ + (n − 1)r. Com dois termos quaisquer, uₖ e uₘ, a razão sai de r = (uₘ − uₖ)/(m − k).',
    'Em três termos seguidos de uma PA, o do meio é a média dos outros dois: b = (a + c)/2. Para verificar se uma lista é uma PA, calculam-se as diferenças entre termos seguidos: têm de ser todas iguais.',
  ],
  rule: 'uₙ₊₁ − uₙ = r · uₙ = u₁ + (n − 1)r · r = (uₘ − uₖ)/(m − k) · termo do meio = média dos vizinhos.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'u₁ = 5, r = 3: u₂₀ = 5 + 19 × 3 = 62', note: '19 razões, não 20.' },
        { text: 'u₄ = 10 e u₉ = 30: r = 20/5 = 4', note: 'Diferença de termos sobre diferença de ordens.' },
        { text: '7, ?, 15: o termo do meio é 11', note: 'Média de 7 e 15.' },
        { text: 'u₁ = 2, r = 5: termo geral uₙ = 5n − 3', note: '2 + (n − 1) × 5.' },
        { text: 'u₁ = 5, r = 3: u₂₀ = 5 + 20 × 3 = 65?', note: 'Erro comum: são n − 1 razões.' },
      ],
    },
  ],
  points: [
    'Razão: soma-se sempre o mesmo r.',
    'uₙ = u₁ + (n − 1)r.',
    'r = diferença de termos / diferença de ordens.',
    'Termo do meio: média dos vizinhos.',
  ],
  quiz: [
    { prompt: 'Qual é a razão da PA 2, 6, 10, 14, …?', options: ['4', '2', '3'], answer: 0 },
    {
      prompt: 'Numa PA com u₁ = 3 e razão 2, quanto é u₁₀?',
      options: ['23', '21', '20'],
      answer: 1,
    },
    { prompt: 'Qual é o termo que falta na PA 8, ?, 20?', options: ['12', '16', '14'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [u1, r, n] = [c.int(-10, 20), c.int(1, 9) * c.pick([1, -1] as const), c.int(5, 50)]
      return c.num(
        `Numa PA, u₁ = ${dec(u1)} e a razão é ${dec(r)}. Quanto é u${sub(n)}?`,
        u1 + (n - 1) * r,
        `u${sub(n)} = ${dec(u1)} + ${n - 1} × ${wrap(r)} = ${dec(u1 + (n - 1) * r)}.`,
      )
    },
    (c) => {
      const [u1, r, k, gap] = [
        c.int(-10, 20),
        c.int(1, 9) * c.pick([1, -1] as const),
        c.int(1, 6),
        c.int(2, 8),
      ]
      const m = k + gap
      const [uk, um] = [u1 + (k - 1) * r, u1 + (m - 1) * r]
      return c.num(
        `Numa PA, u${sub(k)} = ${dec(uk)} e u${sub(m)} = ${dec(um)}. Qual é a razão?`,
        r,
        `r = (${dec(um)} − ${wrap(uk)}) / (${m} − ${k}) = ${dec(um - uk)} / ${gap} = ${dec(r)}.`,
      )
    },
    (c) => {
      const [u1, r, k] = [c.int(-10, 20), c.int(1, 9) * c.pick([1, -1] as const), c.int(4, 20)]
      const uk = u1 + (k - 1) * r
      return c.num(
        `Numa PA de razão ${dec(r)}, u${sub(k)} = ${dec(uk)}. Quanto é u₁?`,
        u1,
        `u₁ = u${sub(k)} − ${k - 1} × ${wrap(r)} = ${dec(uk)} − ${wrap((k - 1) * r)} = ${dec(u1)}.`,
      )
    },
    (c) => {
      const [u1, r] = [c.int(-9, 12), c.int(1, 7) * c.pick([1, -1] as const)]
      return c.ask(
        `Qual é o termo geral da PA com u₁ = ${dec(u1)} e razão ${dec(r)}?`,
        general(r, u1 - r),
        [general(r, u1), general(u1, r), general(r, u1 + r)],
        `uₙ = ${dec(u1)} + (n − 1) × ${wrap(r)} = ${poly([r, u1 - r], 'n')}.`,
      )
    },
    (c) => {
      const [u1, r, n] = [c.int(-10, 20), c.int(2, 9), c.int(5, 80)]
      const value = u1 + (n - 1) * r
      return c.num(
        `Numa PA com u₁ = ${dec(u1)} e razão ${r}, que ordem tem o termo ${dec(value)}?`,
        n,
        `${dec(u1)} + (n − 1) × ${r} = ${dec(value)} ⇔ n − 1 = ${(value - u1) / r} ⇔ n = ${n}.`,
      )
    },
    (c) => {
      const [u1, r, later] = [c.int(-10, 20), c.int(1, 9) * c.pick([1, -1] as const), c.int(8, 30)]
      const [u3, u7] = [u1 + 2 * r, u1 + 6 * r]
      return c.num(
        `Numa PA, u₃ = ${dec(u3)} e u₇ = ${dec(u7)}. Quanto é u${sub(later)}?`,
        u1 + (later - 1) * r,
        `r = (${dec(u7)} − ${wrap(u3)}) / 4 = ${dec(r)}; u${sub(later)} = u₃ + ${later - 3} × ${wrap(r)} = ${dec(u1 + (later - 1) * r)}.`,
      )
    },
    (c) => {
      const [a, half] = [c.int(-20, 30), c.int(1, 15) * c.pick([1, -1] as const)]
      const [middle, last] = [a + half, a + 2 * half]
      return c.num(
        `Os números ${dec(a)}, x e ${dec(last)} são termos seguidos de uma PA. Quanto é x?`,
        middle,
        `O termo do meio é a média: (${dec(a)} + ${wrap(last)}) / 2 = ${dec(middle)}.`,
      )
    },
    (c) => {
      const [first, more, row] = [c.int(8, 20), c.int(1, 4), c.int(10, 30)]
      return c.num(
        `Numa sala de espetáculos, a fila 1 tem ${first} lugares e cada fila tem mais ${more} do que a anterior. Quantos lugares tem a fila ${row}?`,
        first + (row - 1) * more,
        `PA com u₁ = ${first} e r = ${more}: ${first} + ${row - 1} × ${more} = ${first + (row - 1) * more}.`,
      )
    },
    (c) => {
      const [u1, r, is] = [c.int(-5, 10), c.int(2, 7), c.int(0, 1) === 1]
      const list = [0, 1, 2, 3].map((at) => u1 + at * r + (!is && at === 3 ? 1 : 0))
      const gaps = list.slice(1).map((value, at) => value - list[at])
      return c.ask(
        `A sucessão ${list.map((value) => dec(value)).join(', ')}, … pode ser uma PA?`,
        is ? 'Sim' : 'Não',
        [is ? 'Não' : 'Sim'],
        `As diferenças são ${gaps.join(', ')}: ${is ? 'todas iguais' : 'não são todas iguais'}.`,
      )
    },
  ],
})
