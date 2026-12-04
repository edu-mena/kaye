import { dec, factor, vector } from '../kit'
import { topic } from './topic'

// Topic 91: vectors in space and the cross product. Written from scratch by Kayé; the formulas are standard.

/** Vectors in space with a whole length: (x, y, z, length). */
const BOXES = [
  [1, 2, 2, 3],
  [2, 3, 6, 7],
  [1, 4, 8, 9],
  [2, 6, 9, 11],
  [4, 4, 7, 9],
  [3, 4, 12, 13],
] as const

type Three = [number, number, number]

const cross = ([a, b, cc]: Three, [d, e, f]: Three): Three => [b * f - cc * e, cc * d - a * f, a * e - b * d]

export default topic({
  id: 't91',
  intro: [
    'No espaço, um vetor tem três componentes, u = (a, b, c), e tudo o que se faz no plano continua a valer: soma e produto por um número componente a componente, norma ‖u‖ = √(a² + b² + c²), produto escalar u · v = ad + be + cf, perpendiculares quando u · v = 0.',
    'O produto vetorial u × v é um vetor perpendicular a u e a v ao mesmo tempo: u × v = (bf − ce, cd − af, ae − bd), para u = (a, b, c) e v = (d, e, f). A sua norma é a área do paralelogramo construído com u e v (metade disso é a área do triângulo).',
    'O produto vetorial não é comutativo: v × u = −(u × v). E é nulo quando os vetores são colineares. Usa-se em Física para o momento de uma força e para encontrar a direção perpendicular a um plano.',
  ],
  rule: '‖(a, b, c)‖ = √(a² + b² + c²) · u · v = ad + be + cf · u × v = (bf − ce, cd − af, ae − bd) · ‖u × v‖ = área do paralelogramo · v × u = −(u × v).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '‖(2, 3, 6)‖ = √49 = 7', note: 'Três quadrados.' },
        { text: '(1, 2, 3) · (4, −1, 2) = 4 − 2 + 6 = 8', note: 'Produto escalar.' },
        { text: '(1, 0, 0) × (0, 1, 0) = (0, 0, 1)', note: 'i × j = k.' },
        {
          text: '(1, 2, 0) × (3, 1, 0) = (0, 0, −5): área do paralelogramo 5',
          note: 'Norma do produto vetorial.',
        },
        { text: 'u × v = v × u?', note: 'Erro comum: muda de sinal, v × u = −(u × v).' },
      ],
    },
  ],
  points: [
    'Norma: √(a² + b² + c²).',
    'Produto escalar: soma dos produtos.',
    'u × v é perpendicular a u e a v.',
    '‖u × v‖ = área do paralelogramo.',
  ],
  quiz: [
    { prompt: 'Qual é a norma de (1, 2, 2)?', options: ['3', '5', '9'], answer: 0 },
    { prompt: 'Quanto é (1, 0, 0) × (0, 1, 0)?', options: ['0', '(0, 0, 1)', '(1, 1, 0)'], answer: 1 },
    {
      prompt: 'O produto vetorial de dois vetores colineares é…',
      options: ['um número', 'o maior possível', 'o vetor nulo'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [[x, y, z, length], s] = [c.pick(BOXES), c.pick([1, -1] as const)]
      return c.num(
        `Qual é a norma do vetor ${vector(x, s * y, -s * z)}?`,
        length,
        `√(${x * x} + ${y * y} + ${z * z}) = √${length * length} = ${length}.`,
      )
    },
    (c) => {
      const [u, v] = [
        [c.int(-6, 6), c.int(-6, 6), c.int(-6, 6)],
        [c.int(-6, 6), c.int(-6, 6), c.int(-6, 6)],
      ]
      const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2]
      return c.num(
        `Quanto é ${vector(...u)} · ${vector(...v)}?`,
        dot,
        `${dec(u[0])} × ${factor(v[0])} + ${dec(u[1])} × ${factor(v[1])} + ${dec(u[2])} × ${factor(v[2])} = ${dec(dot)}.`,
      )
    },
    (c) => {
      const [u, v, k] = [
        [c.int(-6, 6), c.int(-6, 6), c.int(-6, 6)],
        [c.int(-6, 6), c.int(-6, 6), c.int(-6, 6)],
        c.int(2, 3),
      ]
      const result = [0, 1, 2].map((at) => u[at] - k * v[at])
      return c.ask(
        `u = ${vector(...u)} e v = ${vector(...v)}. Quanto é u − ${k}v?`,
        vector(...result),
        [
          vector(...[0, 1, 2].map((at) => u[at] + k * v[at])),
          vector(...[0, 1, 2].map((at) => k * (u[at] - v[at]))),
          vector(...[0, 1, 2].map((at) => k * u[at] - v[at])),
        ],
        `${k}v = ${vector(...v.map((part) => k * part))}; u − ${k}v = ${vector(...result)}.`,
      )
    },
    (c) => {
      const [a, b, t, d] = [
        c.int(1, 5),
        c.int(1, 5) * c.pick([1, -1] as const),
        c.int(1, 3) * c.pick([1, -1] as const),
        c.int(-5, 5),
      ]
      // u = (a, b, 1) and v = (d, e, k) with a d + b e + k = 0, using e = t a.
      const e = t * a
      const k = -(a * d + b * e)
      return c.num(
        `Para que valor de k são perpendiculares ${vector(a, b, 1)} e (${dec(d)}, ${dec(e)}, k)?`,
        k,
        `${dec(a * d)} + ${factor(b * e)} + k = 0 ⇔ k = ${dec(k)}.`,
      )
    },
    (c) => {
      const [u, v]: [Three, Three] = [
        [c.int(-4, 4), c.int(-4, 4), c.int(-4, 4)],
        [c.int(-4, 4), c.int(-4, 4), c.int(-4, 4)],
      ]
      const w = cross(u, v)
      return c.ask(
        `Quanto é ${vector(...u)} × ${vector(...v)}?`,
        vector(...w),
        [vector(...cross(v, u)), vector(u[0] * v[0], u[1] * v[1], u[2] * v[2]), vector(w[0] + 1, w[1], w[2])],
        `(${dec(u[1])} × ${factor(v[2])} − ${factor(u[2])} × ${factor(v[1])}, ${dec(u[2])} × ${factor(v[0])} − ${factor(u[0])} × ${factor(v[2])}, ${dec(u[0])} × ${factor(v[1])} − ${factor(u[1])} × ${factor(v[0])}) = ${vector(...w)}.`,
      )
    },
    (c) => {
      const [a, b, d, e] = [c.int(-6, 6), c.int(1, 6), c.int(1, 6), c.int(-6, 6)]
      const area = Math.abs(a * e - b * d)
      return c.num(
        `Qual é a área do paralelogramo definido por ${vector(a, b, 0)} e ${vector(d, e, 0)}?`,
        area,
        `O produto vetorial é ${vector(0, 0, a * e - b * d)}; a norma é ${area}.`,
      )
    },
    (c) => {
      const [u, v]: [Three, Three] = [
        [c.int(-4, 4), c.int(-4, 4), c.int(1, 4)],
        [c.int(-4, 4), c.int(1, 4), c.int(-4, 4)],
      ]
      const w = cross(u, v)
      return c.num(
        `Quanto é o produto escalar de ${vector(...u)} com ${vector(...u)} × ${vector(...v)}?`,
        0,
        `u × v = ${vector(...w)} é perpendicular a u, por isso o produto escalar é 0.`,
      )
    },
    (c) => {
      const [a, b, d, e] = [c.int(-6, 6), c.int(1, 6), c.int(1, 6), c.int(-6, 6)]
      const twice = Math.abs(a * e - b * d)
      return c.num(
        `Qual é a área do triângulo de vértices O(0, 0, 0), A${vector(a, b, 0)} e B${vector(d, e, 0)}? (decimal)`,
        twice / 2,
        `Metade da norma de OA × OB = ${vector(0, 0, a * e - b * d)}: ${twice}/2 = ${dec(twice / 2)}.`,
        0.001,
      )
    },
    (c) => {
      const [u, k]: [Three, number] = [
        [c.int(-5, 5), c.int(-5, 5), c.int(1, 5)],
        c.int(2, 4) * c.pick([1, -1] as const),
      ]
      return c.ask(
        `Quanto é ${vector(...u)} × ${vector(...u.map((part) => k * part))}?`,
        vector(0, 0, 0),
        [vector(...u.map((part) => k * part * part)), vector(k, k, k), vector(...u)],
        `Os vetores são colineares (o segundo é ${dec(k)} vezes o primeiro): o produto vetorial é nulo.`,
      )
    },
  ],
})
