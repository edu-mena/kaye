import { dec, factor, vector, type MathCtx } from '../kit'
import { vectorDiagram } from '../figures'
import { topic } from './topic'

// Topic 7: the resultant of several forces, component by component. Theme from OpenStax College Physics 2e
// (CC BY 4.0), section 3.3; written from scratch.

type Pair = [number, number]

/** Perpendicular sides with a whole hypotenuse, with signs. */
const TRIPLES = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [8, 6, 10],
  [12, 5, 13],
  [4, 3, 5],
] as const

const force = (c: MathCtx): Pair => [c.int(-9, 9), c.int(-9, 9)]
const sum = (...forces: Pair[]): Pair => [
  forces.reduce((total, [x]) => total + x, 0),
  forces.reduce((total, [, y]) => total + y, 0),
]
const listed = (forces: Pair[]) => forces.map((f, at) => `F${'₁₂₃'[at]} = ${vector(...f)} N`).join(', ')

const QUADRANT = (x: number, y: number) =>
  x > 0 && y > 0
    ? '1.º quadrante'
    : x < 0 && y > 0
      ? '2.º quadrante'
      : x < 0
        ? '3.º quadrante'
        : '4.º quadrante'

export default topic({
  id: 't07',
  intro: [
    'Para somar várias forças que não estão na mesma direção, decompõe-se cada uma nos eixos e somam-se as componentes: Rx = F₁x + F₂x + …, Ry = F₁y + F₂y + … . Uma força dada pelas componentes escreve-se F = (Fx, Fy), ou F = Fx i + Fy j, com i e j os vetores unitários dos eixos.',
    'Depois junta-se tudo: o módulo da resultante é R = √(Rx² + Ry²) e a direção dá-se pelo ângulo com o eixo x, tg θ = Ry / Rx, olhando para os sinais para saber o quadrante.',
    'É o método que funciona sempre, para duas ou vinte forças, com qualquer ângulo. O erro mais comum é somar os módulos (3 N + 4 N = 7 N) quando as forças não têm a mesma direção: o que se soma são as componentes.',
  ],
  rule: 'Rx = ΣFx · Ry = ΣFy · R = √(Rx² + Ry²) · tg θ = Ry/Rx (com o quadrante dos sinais) · F = (Fx, Fy) = Fx i + Fy j.',
  extra: [
    vectorDiagram(
      'Três forças num ponto e a sua resultante',
      'Três forças num bloco: F1 para a direita, F2 para cima e F3 para a esquerda e para baixo; a resultante R aponta para cima e para a direita.',
      [
        { x: 5, y: 0, label: 'F₁', tone: 'ink' },
        { x: 0, y: 4, label: 'F₂', tone: 'ink' },
        { x: -2, y: -1, label: 'F₃', tone: 'ink' },
        { x: 3, y: 3, label: 'R' },
      ],
      { block: true },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'F₁ = (5, 0), F₂ = (0, 4), F₃ = (−2, −1): R = (3, 3)', note: 'Somam-se os x e os y.' },
        { text: 'R = (3, 3): R = √18 ≈ 4,2 N, a 45°', note: 'tg θ = 1.' },
        { text: 'R = (−6, 8): R = 10 N, no 2.º quadrante', note: 'Rx negativa, Ry positiva.' },
        { text: 'F = 3i − 4j: F = 5 N', note: 'Os vetores unitários são só outra escrita.' },
        { text: '(3, 0) + (0, 4) = 7 N?', note: 'Erro comum: dá 5 N, somam-se componentes, não módulos.' },
      ],
    },
  ],
  points: [
    'Decompor cada força.',
    'Somar os x e somar os y.',
    'R = √(Rx² + Ry²).',
    'Os sinais dão o quadrante.',
  ],
  quiz: [
    { prompt: 'Quanto é (2, 3) + (4, −1)?', options: ['(6, 2)', '(6, 4)', '(8, −3)'], answer: 0 },
    { prompt: 'Qual é o módulo de R = (−6, 8)?', options: ['2', '10', '14'], answer: 1 },
    {
      prompt: 'Para somar forças em direções diferentes, somam-se…',
      options: ['os módulos', 'os ângulos', 'as componentes'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const forces = [force(c), force(c), force(c)]
      const [rx] = sum(...forces)
      return c.num(
        `${listed(forces)}. Quanto vale Rx? (N)`,
        rx,
        `Rx = ${forces.map(([x]) => factor(x)).join(' + ')} = ${dec(rx)} N.`,
      )
    },
    (c) => {
      const forces = [force(c), force(c), force(c)]
      const [, ry] = sum(...forces)
      return c.num(
        `${listed(forces)}. Quanto vale Ry? (N)`,
        ry,
        `Ry = ${forces.map(([, y]) => factor(y)).join(' + ')} = ${dec(ry)} N.`,
      )
    },
    (c) => {
      const [[a, b, r], sx, sy] = [c.pick(TRIPLES), c.pick([1, -1] as const), c.pick([1, -1] as const)]
      const [f1, f2] = [force(c), force(c)]
      const f3: Pair = [sx * a - f1[0] - f2[0], sy * b - f1[1] - f2[1]]
      const forces = [f1, f2, f3]
      return c.num(
        `${listed(forces)}. Qual é o módulo da resultante? (N)`,
        r,
        `R = ${vector(sx * a, sy * b)}; R = √(${a}² + ${b}²) = ${r} N.`,
      )
    },
    (c) => {
      const [[rx, ry, r], left] = [c.pick(TRIPLES), c.int(1, 9)]
      const right = rx + left
      return c.num(
        `Num ponto atuam ${right} N para a direita, ${ry} N para cima e ${left} N para a esquerda. Qual é o módulo da resultante? (N)`,
        r,
        `Rx = ${right} − ${left} = ${rx} N e Ry = ${ry} N; R = √(${rx}² + ${ry}²) = ${r} N.`,
      )
    },
    (c) => {
      const [f1, f2] = [force(c), force(c)]
      const r = sum(f1, f2)
      return c.ask(
        `Quanto é ${vector(...f1)} + ${vector(...f2)}?`,
        vector(...r),
        [vector(f1[0] - f2[0], f1[1] - f2[1]), vector(r[0] + 1, r[1]), vector(f1[0] * f2[0], f1[1] * f2[1])],
        `Somam-se os x e os y: ${vector(...r)}.`,
      )
    },
    (c) => {
      const [x, y] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(1, 9) * c.pick([1, -1] as const)]
      const [f1, f2] = [force(c), force(c)]
      const forces = [f1, f2, [x - f1[0] - f2[0], y - f1[1] - f2[1]] as Pair]
      return c.ask(
        `${listed(forces)}. Para onde aponta a resultante?`,
        QUADRANT(x, y),
        ['1.º quadrante', '2.º quadrante', '3.º quadrante', '4.º quadrante'],
        `R = ${vector(x, y)}: Rx ${x > 0 ? '>' : '<'} 0 e Ry ${y > 0 ? '>' : '<'} 0, ${QUADRANT(x, y)}.`,
      )
    },
    (c) => {
      const [f1, r] = [force(c), force(c)]
      const f2: Pair = [r[0] - f1[0], r[1] - f1[1]]
      return c.ask(
        `F₁ + F₂ = R, com F₁ = ${vector(...f1)} N e R = ${vector(...r)} N. Quanto é F₂?`,
        vector(...f2),
        [vector(...sum(f1, r)), vector(f1[0] - r[0], f1[1] - r[1]), vector(f2[0] + 1, f2[1])],
        `F₂ = R − F₁ = ${vector(...f2)} N.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(2, 20), c.int(2, 20)]
      // F₁ = a along x and F₂ = b at 60°: R = (a + b/2, b √3/2).
      const [rx, ry] = [a + b / 2, (b * Math.sqrt(3)) / 2]
      const r = Math.round(Math.hypot(rx, ry) * 10) / 10
      return c.num(
        `F₁ = ${a} N segue o eixo x e F₂ = ${b} N faz 60° com o eixo x. Qual é o módulo da resultante? (arredonda às décimas, N)`,
        r,
        `Rx = ${a} + ${b} × 0,5 = ${dec(rx)} N; Ry = ${b} × 0,866 ≈ ${dec(Math.round(ry * 100) / 100)} N; R = √(Rx² + Ry²) ≈ ${dec(r)} N.`,
        0.051,
      )
    },
    (c) => {
      const [f1, f2, balanced] = [force(c), force(c), c.int(0, 1) === 1]
      const f3: Pair = balanced
        ? [-f1[0] - f2[0], -f1[1] - f2[1]]
        : [-f1[0] - f2[0] + c.int(1, 3), -f1[1] - f2[1]]
      const r = sum(f1, f2, f3)
      return c.ask(
        `${listed([f1, f2, f3])}. A resultante é nula?`,
        balanced ? 'Sim' : 'Não',
        [balanced ? 'Não' : 'Sim'],
        `R = ${vector(...r)}${balanced ? ': nula.' : ', que não é nula.'}`,
      )
    },
  ],
})
