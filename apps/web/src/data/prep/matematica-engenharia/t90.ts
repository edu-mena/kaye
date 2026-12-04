import { dec, factor, vector } from '../kit'
import { topic } from './topic'

// Topic 90: the dot product and the angle between vectors. Theme from OpenStax Algebra and Trigonometry 2e
// (CC BY 4.0), section 10.8; written from scratch.

/** Pairs of vectors with a whole-degree angle between them: u, v and the angle. */
const ANGLED = [
  [[1, 0], [1, 1], 45],
  [[2, 0], [0, 3], 90],
  [[1, 1], [-1, 1], 90],
  [[1, 0], [-1, 1], 135],
  [[3, 0], [-2, 0], 180],
  [[1, 0], [1, 0], 0],
  [[2, 2], [0, 5], 45],
] as const

const two = (value: number) => Math.round(value * 100) / 100

export default topic({
  id: 't90',
  intro: [
    'O produto escalar de u = (a, b) e v = (c, d) é um número: u · v = ac + bd. Também se escreve u · v = ‖u‖ ‖v‖ cos θ, em que θ é o ângulo entre os vetores. Juntando as duas fórmulas calcula-se o ângulo: cos θ = (u · v) / (‖u‖ ‖v‖).',
    'O sinal diz muito: u · v > 0 quando o ângulo é agudo, u · v < 0 quando é obtuso e u · v = 0 quando os vetores são perpendiculares. Este último é o teste mais usado: (2, 3) e (3, −2) são perpendiculares porque 6 − 6 = 0.',
    'Propriedades: u · v = v · u, u · u = ‖u‖², e (ku) · v = k (u · v). Em Física, o trabalho de uma força F ao longo de um deslocamento d é W = F · d.',
  ],
  rule: '(a, b) · (c, d) = ac + bd · u · v = ‖u‖ ‖v‖ cos θ · perpendiculares ⇔ u · v = 0 · u · u = ‖u‖² · trabalho W = F · d.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '(2, 3) · (4, −1) = 8 − 3 = 5', note: 'Multiplica e soma.' },
        { text: '(1, 0) e (1, 1): cos θ = 1/√2, θ = 45°', note: 'Fórmula do ângulo.' },
        { text: '(k, 2) ⟂ (3, −6) ⇔ 3k − 12 = 0 ⇔ k = 4', note: 'Produto escalar nulo.' },
        { text: 'F = (10, 0) N, d = (3, 4) m: W = 30 J', note: 'Trabalho.' },
        {
          text: '(2, 3) · (4, −1) = (8, −3)?',
          note: 'Erro comum: o produto escalar é um número, não um vetor.',
        },
      ],
    },
  ],
  points: [
    'u · v = ac + bd (um número).',
    'cos θ = u · v / (‖u‖ ‖v‖).',
    'Perpendiculares: u · v = 0.',
    'u · u = ‖u‖².',
  ],
  quiz: [
    { prompt: 'Quanto é (1, 2) · (3, 4)?', options: ['11', '(3, 8)', '10'], answer: 0 },
    {
      prompt: 'Se u · v = 0 (vetores não nulos), os vetores são…',
      options: ['paralelos', 'perpendiculares', 'iguais'],
      answer: 1,
    },
    { prompt: 'Se u · v < 0, o ângulo entre eles é…', options: ['agudo', 'reto', 'obtuso'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, b, cc, d] = [c.int(-9, 9), c.int(-9, 9), c.int(-9, 9), c.int(-9, 9)]
      return c.num(
        `Quanto é o produto escalar de ${vector(a, b)} e ${vector(cc, d)}?`,
        a * cc + b * d,
        `${dec(a)} × ${factor(cc)} + ${dec(b)} × ${factor(d)} = ${dec(a * cc + b * d)}.`,
      )
    },
    (c) => {
      const [u, v, angle] = c.pick(ANGLED)
      return c.num(
        `Qual é o ângulo, em graus, entre ${vector(...u)} e ${vector(...v)}?`,
        angle,
        `cos θ = ${dec(u[0] * v[0] + u[1] * v[1])} / (‖u‖ ‖v‖) dá θ = ${angle}°.`,
      )
    },
    (c) => {
      const [a, b, k, perpendicular] = [
        c.int(1, 6),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(1, 3),
        c.int(0, 1) === 1,
      ]
      const [cc, d] = [-k * b, k * a + (perpendicular ? 0 : 1)]
      return c.ask(
        `Os vetores ${vector(a, b)} e ${vector(cc, d)} são perpendiculares?`,
        perpendicular ? 'Sim' : 'Não',
        [perpendicular ? 'Não' : 'Sim'],
        `Produto escalar: ${dec(a * cc)} + ${factor(b * d)} = ${dec(a * cc + b * d)}${perpendicular ? ', zero: perpendiculares' : ', diferente de 0'}.`,
      )
    },
    (c) => {
      const [a, b, t] = [
        c.int(1, 6),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(1, 4) * c.pick([1, -1] as const),
      ]
      const [cc, k] = [-b * t, a * t]
      return c.num(
        `Para que valor de k são perpendiculares ${vector(a, b)} e (${dec(cc)}, k)?`,
        k,
        `${dec(a)} × ${factor(cc)} + ${dec(b)}k = 0 ⇔ ${dec(b)}k = ${dec(-a * cc)} ⇔ k = ${dec(k)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(-9, 9), c.int(-9, 9)]
      return c.num(
        `u = ${vector(a, b)}. Quanto é u · u?`,
        a * a + b * b,
        `${a * a} + ${b * b} = ${a * a + b * b} (= ‖u‖²).`,
      )
    },
    (c) => {
      const [a, b, cc, d] = [
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(-6, 6),
        c.int(-6, 6),
        c.int(1, 6) * c.pick([1, -1] as const),
      ]
      const value = a * cc + b * d
      return c.ask(
        `Como é o ângulo entre ${vector(a, b)} e ${vector(cc, d)}?`,
        value > 0 ? 'Agudo' : value < 0 ? 'Obtuso' : 'Reto',
        ['Agudo', 'Reto', 'Obtuso'],
        `O sinal do produto escalar decide: ${dec(a)} × ${factor(cc)} + ${dec(b)} × ${factor(d)} = ${dec(value)}.`,
      )
    },
    (c) => {
      const [fx, fy, dx, dy] = [c.int(1, 20), c.int(-10, 10), c.int(1, 10), c.int(-5, 5)]
      return c.num(
        `Uma força F = ${vector(fx, fy)} N desloca um carrinho d = ${vector(dx, dy)} m. Qual é o trabalho, em joules?`,
        fx * dx + fy * dy,
        `W = F · d = ${fx} × ${dx} + ${factor(fy)} × ${factor(dy)} = ${dec(fx * dx + fy * dy)} J.`,
      )
    },
    (c) => {
      const [a, b, cc, d] = [c.int(1, 6), c.int(-6, 6), c.int(-6, 6), c.int(1, 6)]
      const cos = (a * cc + b * d) / (Math.sqrt(a * a + b * b) * Math.sqrt(cc * cc + d * d))
      const angle = (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI
      return c.num(
        `Qual é o ângulo entre ${vector(a, b)} e ${vector(cc, d)}, em graus? (2 casas decimais)`,
        two(angle),
        `cos θ = ${dec(a * cc + b * d)} / (√${a * a + b * b} × √${cc * cc + d * d}) ≈ ${dec(two(cos))}; θ ≈ ${dec(two(angle))}°.`,
        0.011,
      )
    },
    (c) => {
      const [nu, nv, cosine] = [
        c.int(1, 9),
        c.int(1, 9),
        c.pick([
          [0.5, '60°'],
          [-0.5, '120°'],
          [0, '90°'],
          [1, '0°'],
        ] as const),
      ]
      return c.num(
        `‖u‖ = ${nu}, ‖v‖ = ${nv} e o ângulo entre eles é ${cosine[1]}. Quanto é u · v? (decimal)`,
        nu * nv * cosine[0],
        `${nu} × ${nv} × cos ${cosine[1]} = ${nu * nv} × ${dec(cosine[0])} = ${dec(nu * nv * cosine[0])}.`,
        0.001,
      )
    },
  ],
})
