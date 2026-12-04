import { dec, factor, vector } from '../kit'
import { topic } from './topic'

// Topic 89: vectors in the plane. Theme from OpenStax Algebra and Trigonometry 2e (CC BY 4.0), section 10.8; written
// from scratch.

/** Steps with a whole length: (x, y, length). */
const STEPS = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [8, 15, 17],
  [4, 3, 5],
  [12, 5, 13],
] as const

const two = (value: number) => Math.round(value * 100) / 100

export default topic({
  id: 't89',
  intro: [
    'Um vetor tem direção, sentido e comprimento (norma): é uma seta, e não depende de onde começa. No plano escreve-se pelas componentes, u = (a, b): anda a na horizontal e b na vertical. O vetor de A(x₁, y₁) para B(x₂, y₂) é AB = B − A = (x₂ − x₁, y₂ − y₁).',
    'Somam-se componente a componente: (a, b) + (c, d) = (a + c, b + d), e multiplicar por um número k estica (ou inverte, se k < 0): k(a, b) = (ka, kb). A norma é ‖(a, b)‖ = √(a² + b²), pelo teorema de Pitágoras.',
    'Dois vetores são colineares (paralelos) se um é múltiplo do outro. Um vetor unitário tem norma 1; obtém-se dividindo um vetor pela sua norma. Em Física, forças e velocidades são vetores: a resultante é a soma.',
  ],
  rule: 'AB = B − A · (a, b) + (c, d) = (a + c, b + d) · k(a, b) = (ka, kb) · ‖(a, b)‖ = √(a² + b²) · colineares: u = k v · unitário: u/‖u‖.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'A(1, 2), B(4, 6): AB = (3, 4), ‖AB‖ = 5', note: 'B − A.' },
        { text: '(2, −1) + 3(1, 2) = (5, 5)', note: 'Primeiro o escalar, depois a soma.' },
        { text: '(6, −8) tem norma 10; unitário: (0,6; −0,8)', note: 'Dividir pela norma.' },
        { text: '(2, 3) e (−4, −6) são colineares', note: '(−4, −6) = −2 × (2, 3).' },
        { text: '‖(3, 4)‖ = 3 + 4 = 7?', note: 'Erro comum: é √(9 + 16) = 5.' },
      ],
    },
  ],
  points: [
    'AB = B − A.',
    'Soma e escalar: componente a componente.',
    'Norma: √(a² + b²).',
    'Colineares: um é múltiplo do outro.',
  ],
  quiz: [
    { prompt: 'Qual é a norma do vetor (3, 4)?', options: ['5', '7', '25'], answer: 0 },
    { prompt: 'Quanto é (1, 2) + (3, −1)?', options: ['(3, −2)', '(4, 1)', '(2, 3)'], answer: 1 },
    { prompt: 'Quanto é 2 × (3, −1)?', options: ['(5, 1)', '(6, −1)', '(6, −2)'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [x1, y1, x2, y2] = [c.int(-6, 6), c.int(-6, 6), c.int(-6, 6), c.int(-6, 6)]
      const [dx, dy] = [x2 - x1, y2 - y1 === 0 ? 1 : y2 - y1]
      return c.ask(
        `Quais são as componentes do vetor AB, com A${vector(x1, y1)} e B${vector(x1 + dx, y1 + dy)}?`,
        vector(dx, dy),
        [vector(-dx, -dy), vector(2 * x1 + dx, 2 * y1 + dy), vector(dy, dx)],
        `B − A = (${dec(x1 + dx)} − ${factor(x1)}, ${dec(y1 + dy)} − ${factor(y1)}) = ${vector(dx, dy)}.`,
      )
    },
    (c) => {
      const [a, b, cc, d, k] = [
        c.int(-6, 6),
        c.int(-6, 6),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(-6, 6),
        c.int(2, 4) * c.pick([1, -1] as const),
      ]
      return c.ask(
        `u = ${vector(a, b)} e v = ${vector(cc, d)}. Quanto é u + ${dec(k)}v?`,
        vector(a + k * cc, b + k * d),
        [vector(k * (a + cc), k * (b + d)), vector(a + cc, b + d), vector(k * a + cc, k * b + d)],
        `${dec(k)}v = ${vector(k * cc, k * d)}; somando u: ${vector(a + k * cc, b + k * d)}.`,
      )
    },
    (c) => {
      const [[x, y, length], sx, sy] = [c.pick(STEPS), c.pick([1, -1] as const), c.pick([1, -1] as const)]
      return c.num(
        `Qual é a norma do vetor ${vector(sx * x, sy * y)}?`,
        length,
        `√(${x * x} + ${y * y}) = √${length * length} = ${length}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(1, 9) * c.pick([1, -1] as const)]
      const length = Math.sqrt(a * a + b * b)
      return c.num(
        `Qual é a norma do vetor ${vector(a, b)}? (2 casas decimais)`,
        two(length),
        `√(${a * a} + ${b * b}) = √${a * a + b * b} ≈ ${dec(two(length))}.`,
        0.011,
      )
    },
    (c) => {
      const [[x, y, length], sx, sy] = [c.pick(STEPS), c.pick([1, -1] as const), c.pick([1, -1] as const)]
      const [ux, uy] = [(sx * x) / length, (sy * y) / length]
      return c.ask(
        `Qual é o vetor unitário com a mesma direção e sentido de ${vector(sx * x, sy * y)}?`,
        `(${dec(ux)}; ${dec(uy)})`,
        [`(${dec(-ux)}; ${dec(-uy)})`, `(${dec(uy)}; ${dec(ux)})`, `(${dec(sx * x)}; ${dec(sy * y)})`],
        `Divide pela norma ${length}: (${dec(sx * x)}/${length}; ${dec(sy * y)}/${length}) = (${dec(ux)}; ${dec(uy)}).`,
      )
    },
    (c) => {
      const [a, b, k, aligned] = [
        c.int(1, 6),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(2, 4) * c.pick([1, -1] as const),
        c.int(0, 1) === 1,
      ]
      const [cc, d] = [k * a, k * b + (aligned ? 0 : 1)]
      return c.ask(
        `Os vetores ${vector(a, b)} e ${vector(cc, d)} são colineares?`,
        aligned ? 'Sim' : 'Não',
        [aligned ? 'Não' : 'Sim'],
        aligned
          ? `${vector(cc, d)} = ${dec(k)} × ${vector(a, b)}.`
          : `${dec(cc)}/${a} = ${dec(k)} mas ${dec(d)}/${factor(b)} ≠ ${dec(k)}: não são múltiplos.`,
      )
    },
    (c) => {
      const [a, b, k] = [
        c.int(1, 6),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(2, 5) * c.pick([1, -1] as const),
      ]
      return c.num(
        `Para que valor de m são colineares ${vector(a, b)} e (${dec(k * a)}, m)?`,
        k * b,
        `A primeira componente foi multiplicada por ${dec(k)}; a segunda também: m = ${dec(k)} × ${factor(b)} = ${dec(k * b)}.`,
      )
    },
    (c) => {
      const [f1, f2, f3] = [
        [c.int(-9, 9), c.int(-9, 9)],
        [c.int(-9, 9), c.int(-9, 9)],
        [c.int(-9, 9), c.int(-9, 9)],
      ]
      const total = [f1[0] + f2[0] + f3[0], f1[1] + f2[1] + f3[1]]
      return c.ask(
        `Três forças atuam num ponto: ${vector(f1[0], f1[1])}, ${vector(f2[0], f2[1])} e ${vector(f3[0], f3[1])} (em newtons). Qual é a resultante?`,
        vector(total[0], total[1]),
        [vector(total[1], total[0]), vector(-total[0], -total[1]), vector(total[0] + 1, total[1])],
        `Soma componente a componente: ${vector(total[0], total[1])}.`,
      )
    },
    (c) => {
      const [x, y, a, b] = [c.int(-5, 5), c.int(-5, 5), c.int(-5, 5), c.int(-5, 5)]
      return c.ask(
        `A tem coordenadas ${vector(x, y)} e AB = ${vector(a, b)}. Quais são as coordenadas de B?`,
        vector(x + a, y + b),
        [vector(x - a, y - b), vector(a - x, b - y), vector(x + a + 1, y + b)],
        `B = A + AB = ${vector(x + a, y + b)}.`,
      )
    },
  ],
})
