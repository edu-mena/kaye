import { dec, frac, point, poly, terms } from '../kit'
import { topic } from './topic'

// Topic 55: lines in the plane. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 2.2; written from scratch.

/** "y = 2x − 3". */
const line = (m: number, b: number) => `y = ${poly([m, b])}`

/** "3x − 4y + 2 = 0". */
const general = (a: number, b: number, c: number) =>
  `${terms([
    [a, 'x'],
    [b, 'y'],
    [c, ''],
  ])} = 0`

/** Normals (a, b) with a whole length: (a, b, √(a² + b²)). */
const NORMALS = [
  [3, 4, 5],
  [4, 3, 5],
  [3, -4, 5],
  [5, 12, 13],
  [12, -5, 13],
  [6, 8, 10],
  [8, -6, 10],
] as const

const POSITIONS = [
  'Paralelas',
  'Perpendiculares',
  'Concorrentes, não perpendiculares',
  'Coincidentes',
] as const

const SLOPES = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5] as const

export default topic({
  id: 't55',
  intro: [
    'Uma reta não vertical escreve-se y = mx + b: m é o declive (quanto sobe y quando x avança 1) e b a ordenada na origem. Na forma geral ax + by + c = 0, o declive é −a/b. Duas retas com o mesmo declive são paralelas (ou coincidentes, se também tiverem o mesmo b); com declives diferentes cortam-se num ponto.',
    'São perpendiculares quando os declives multiplicam −1: m₁ × m₂ = −1, ou seja, m₂ = −1/m₁ (o inverso, com o sinal trocado). Para a reta que passa por (x₀, y₀) com declive m: y − y₀ = m(x − x₀).',
    'O ponto de interseção resolve o sistema das duas equações. A distância de P(x₀, y₀) à reta ax + by + c = 0 é |ax₀ + by₀ + c| / √(a² + b²); entre duas paralelas ax + by + c₁ = 0 e ax + by + c₂ = 0 é |c₁ − c₂| / √(a² + b²).',
  ],
  rule: 'y = mx + b · forma geral: m = −a/b · paralelas: m₁ = m₂ · perpendiculares: m₁ × m₂ = −1 · por (x₀, y₀): y − y₀ = m(x − x₀) · distância a ax + by + c = 0: |ax₀ + by₀ + c| / √(a² + b²).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Paralela a y = 2x + 1 por (1, 5): y = 2x + 3', note: '5 = 2 × 1 + b, b = 3.' },
        { text: 'Perpendicular a y = 2x: declive −1/2', note: '2 × (−1/2) = −1.' },
        { text: 'y = x + 1 e y = −x + 5: x + 1 = −x + 5, ponto (2, 3)', note: 'Igualar os y.' },
        { text: 'Distância de (1, 2) a 3x + 4y − 1 = 0: |3 + 8 − 1| / 5 = 2', note: '√(9 + 16) = 5.' },
        { text: 'Perpendicular a y = 3x: declive −3?', note: 'Erro comum: falta inverter; é −1/3.' },
      ],
    },
  ],
  points: [
    'Paralelas: mesmo declive.',
    'Perpendiculares: m₂ = −1/m₁.',
    'Interseção: resolver o sistema.',
    'Distância ponto–reta: |ax₀ + by₀ + c| / √(a² + b²).',
  ],
  quiz: [
    {
      prompt: 'As retas y = 2x + 1 e y = 2x − 3 são…',
      options: ['paralelas', 'perpendiculares', 'coincidentes'],
      answer: 0,
    },
    {
      prompt: 'Uma reta perpendicular a outra de declive 3 tem declive…',
      options: ['3', '−1/3', '1/3'],
      answer: 1,
    },
    {
      prompt: 'Qual é a distância de (0, 0) à reta 3x + 4y − 10 = 0?',
      options: ['10', '5', '2'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [kind, a, b, c1, k] = [
        c.pick(POSITIONS),
        c.int(1, 5),
        c.int(1, 5) * c.pick([1, -1] as const),
        c.int(-9, 9),
        c.int(2, 3),
      ]
      const [a2, b2, c2] =
        kind === 'Coincidentes'
          ? [k * a, k * b, k * c1]
          : kind === 'Paralelas'
            ? [k * a, k * b, k * c1 + c.int(1, 5)]
            : kind === 'Perpendiculares'
              ? [-b, a, c.int(-9, 9)]
              : [a + b, b, c.int(-9, 9)]
      return c.ask(
        `Qual é a posição relativa das retas ${general(a, b, c1)} e ${general(a2, b2, c2)}?`,
        kind,
        [...POSITIONS],
        `Declives −a/b: ${frac(-a, b)} e ${frac(-a2, b2)}. ${
          kind === 'Coincidentes'
            ? `A segunda é a primeira multiplicada por ${k}: a mesma reta.`
            : kind === 'Paralelas'
              ? 'Iguais, mas as equações não são múltiplas uma da outra: paralelas.'
              : kind === 'Perpendiculares'
                ? 'O produto dá −1: perpendiculares.'
                : 'Diferentes e o produto não é −1: cortam-se sem ângulo reto.'
        }`,
      )
    },
    (c) => {
      const [m, b, x0, y0] = [c.pick(SLOPES), c.int(-9, 9), c.int(-5, 5), c.int(-9, 9)]
      const shift = y0 - m * x0
      return c.ask(
        `Qual é a reta paralela a ${line(m, b)} que passa por ${point(x0, y0)}?`,
        line(m, shift),
        [line(m, b), line(-m, y0 + m * x0), line(m, y0 + m * x0)],
        `Mesmo declive ${dec(m)}: ${dec(y0)} = ${dec(m)} × ${x0 < 0 ? `(${dec(x0)})` : x0} + b, logo b = ${dec(shift)}.`,
      )
    },
    (c) => {
      const [m, b, t, y0] = [c.pick(SLOPES), c.int(-9, 9), c.int(-3, 3), c.int(-9, 9)]
      const x0 = m * t
      return c.num(
        `A reta r passa por ${point(x0, y0)} e é perpendicular a ${line(m, b)}. Qual é a ordenada na origem de r?`,
        y0 + t,
        `O declive de r é −1/${m < 0 ? `(${dec(m)})` : m} = ${frac(-1, m)}. Então ${dec(y0)} = ${frac(-1, m)} × ${x0 < 0 ? `(${dec(x0)})` : x0} + b, logo b = ${dec(y0 + t)}.`,
      )
    },
    (c) => {
      const [x, y, m1, gap] = [c.int(1, 5), c.int(-6, 6), c.pick(SLOPES), c.int(1, 3)]
      const m2 = m1 + gap * c.pick([1, -1] as const)
      const [b1, b2] = [y - m1 * x, y - m2 * x]
      return c.ask(
        `Em que ponto se cortam as retas ${line(m1, b1)} e ${line(m2, b2)}?`,
        point(x, y),
        [point(-x, y), point(y, x), point(x, -y)],
        `Igualando: ${poly([m1, b1])} = ${poly([m2, b2])}, logo x = ${x} e y = ${dec(y)}.`,
      )
    },
    (c) => {
      const [[a, b, h], x0, y0, d] = [c.pick(NORMALS), c.int(-4, 4), c.int(-4, 4), c.int(1, 6)]
      const cc = d * h * c.pick([1, -1] as const) - a * x0 - b * y0
      const value = a * x0 + b * y0 + cc
      return c.num(
        `Qual é a distância do ponto ${point(x0, y0)} à reta ${general(a, b, cc)}?`,
        d,
        `|${dec(a)} × ${x0 < 0 ? `(${dec(x0)})` : x0} ${b < 0 ? '−' : '+'} ${Math.abs(b)} × ${y0 < 0 ? `(${dec(y0)})` : y0} ${cc < 0 ? '−' : '+'} ${Math.abs(cc)}| / √(${a * a} + ${b * b}) = ${Math.abs(value)} / ${h} = ${d}.`,
      )
    },
    (c) => {
      const [[a, b, h], c1, d] = [c.pick(NORMALS), c.int(-9, 9), c.int(1, 4)]
      const c2 = c1 + d * h
      return c.num(
        `Qual é a distância entre as retas paralelas ${general(a, b, c1)} e ${general(a, b, c2)}?`,
        d,
        `|${dec(c1)} − ${c2 < 0 ? `(${dec(c2)})` : c2}| / √(${a * a} + ${b * b}) = ${d * h} / ${h} = ${d}.`,
      )
    },
    (c) => {
      const [a, b, cc] = [c.int(1, 9), c.int(1, 9) * c.pick([1, -1] as const), c.int(-9, 9)]
      return c.ask(
        `Qual é o declive da reta ${general(a, b, cc)}?`,
        frac(-a, b),
        [frac(a, b), frac(-b, a), frac(b, a)],
        `Isolando y, o coeficiente de x fica −a/b = −${a}/${b < 0 ? `(${dec(b)})` : b} = ${frac(-a, b)}.`,
      )
    },
    (c) => {
      const [m, r] = [c.pick(SLOPES), c.int(-8, 8)]
      const b = -m * r
      return c.num(
        `Em que abcissa a reta ${line(m, b)} corta o eixo dos xx?`,
        r,
        `y = 0: ${poly([m, b])} = 0, logo x = ${dec(r)}.`,
      )
    },
    (c) => {
      const [m, b1, b2] = [
        c.pick([2, -2, 4, -4, 5, -5, 1, -1] as const),
        c.int(-9, 9),
        c.int(1, 9) * c.pick([1, -1] as const),
      ]
      return c.num(
        `Para que valor de k é a reta y = kx ${b2 < 0 ? '−' : '+'} ${Math.abs(b2)} perpendicular a ${line(m, b1)}? (decimal)`,
        -1 / m,
        `m₁ × m₂ = −1: k = −1/${m < 0 ? `(${dec(m)})` : m} = ${dec(-1 / m)}.`,
        0.001,
      )
    },
  ],
})
