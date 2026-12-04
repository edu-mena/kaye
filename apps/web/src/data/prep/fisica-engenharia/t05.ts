import { dec } from '../kit'
import { vectorDiagram } from '../figures'
import { topic } from './topic'

// Topic 5: scalars and vectors, and adding vectors. Theme from OpenStax College Physics 2e (CC BY 4.0), sections 3.1
// and 3.2; written from scratch.

const QUANTITIES = [
  { name: 'a massa', vector: false },
  { name: 'o tempo', vector: false },
  { name: 'a temperatura', vector: false },
  { name: 'a energia', vector: false },
  { name: 'a distância percorrida', vector: false },
  { name: 'o deslocamento', vector: true },
  { name: 'a velocidade', vector: true },
  { name: 'a aceleração', vector: true },
  { name: 'a força', vector: true },
  { name: 'o peso', vector: true },
] as const

/** Perpendicular sides with a whole hypotenuse. */
const TRIPLES = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
  [12, 16, 20],
] as const

export default topic({
  id: 't05',
  intro: [
    'Uma grandeza escalar fica dita com um número e uma unidade: a massa, o tempo, a temperatura, a energia. Uma grandeza vetorial precisa também de direção e sentido: o deslocamento, a velocidade, a aceleração, a força. Representa-se por uma seta cujo comprimento é a intensidade (o módulo).',
    'Somam-se vetores pondo-os em seguida, a cauda de um na ponta do outro: a resultante vai da cauda do primeiro à ponta do último (regra do paralelogramo, vista de outra forma). Na mesma direção e sentido os módulos somam-se; em sentidos opostos subtraem-se, e a resultante tem o sentido do maior. Se forem perpendiculares, usa-se o teorema de Pitágoras: R = √(a² + b²).',
    'Seja qual for o ângulo, a resultante de dois vetores de módulos a e b fica entre |a − b| e a + b. Para um ângulo θ entre eles, R² = a² + b² + 2ab cos θ. O vetor −a tem o mesmo módulo que a e sentido oposto.',
  ],
  rule: 'Vetor: módulo, direção e sentido · mesmo sentido: a + b · sentidos opostos: |a − b| · perpendiculares: √(a² + b²) · |a − b| ≤ R ≤ a + b · R² = a² + b² + 2ab cos θ.',
  extra: [
    vectorDiagram(
      'Soma de dois vetores em seguida',
      'O vetor a aponta para a direita e um pouco para cima; o vetor b começa na ponta de a e aponta para cima; a resultante R vai da origem à ponta de b.',
      [
        { x: 3, y: 1, label: 'a', tone: 'ink' },
        { x: 1, y: 2, label: 'b', from: [3, 1], tone: 'ink' },
        { x: 4, y: 3, label: 'R' },
      ],
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '5 N e 3 N no mesmo sentido: R = 8 N', note: 'Somam-se.' },
        { text: '5 N e 3 N em sentidos opostos: R = 2 N', note: 'Subtraem-se, com o sentido do maior.' },
        { text: '6 N e 8 N perpendiculares: R = √100 = 10 N', note: 'Pitágoras.' },
        { text: '4 N e 4 N a 60°: R² = 16 + 16 + 16 = 48, R ≈ 6,9 N', note: 'cos 60° = 0,5.' },
        { text: '3 N e 4 N dão sempre 7 N?', note: 'Erro comum: só se tiverem o mesmo sentido.' },
      ],
    },
  ],
  points: [
    'Escalar: número e unidade.',
    'Vetor: também direção e sentido.',
    'Perpendiculares: Pitágoras.',
    'A resultante fica entre |a − b| e a + b.',
  ],
  quiz: [
    { prompt: 'Qual destas grandezas é vetorial?', options: ['a força', 'a massa', 'a energia'], answer: 0 },
    {
      prompt: 'Forças de 6 N e 8 N perpendiculares têm resultante…',
      options: ['14 N', '10 N', '2 N'],
      answer: 1,
    },
    {
      prompt: 'Duas forças de 5 N e 2 N podem ter resultante de…',
      options: ['8 N', '2 N', '4 N'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const pick = c.pick(QUANTITIES)
      return c.ask(
        `Que tipo de grandeza é ${pick.name}?`,
        pick.vector ? 'vetorial' : 'escalar',
        [pick.vector ? 'escalar' : 'vetorial'],
        pick.vector
          ? 'Precisa de direção e sentido além do valor: é vetorial.'
          : 'Fica dita com um número e uma unidade: é escalar.',
      )
    },
    (c) => {
      const [a, b] = [c.int(2, 40), c.int(2, 40)]
      return c.num(
        `Duas forças de ${a} N e ${b} N atuam no mesmo sentido. Qual é o módulo da resultante? (N)`,
        a + b,
        `Mesmo sentido: somam-se, ${a} + ${b} = ${a + b} N.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(2, 40), c.int(2, 40)]
      return c.num(
        `Duas forças de ${a} N e ${b} N atuam na mesma direção, em sentidos opostos. Qual é o módulo da resultante? (N)`,
        Math.abs(a - b),
        `Sentidos opostos: subtraem-se, |${a} − ${b}| = ${Math.abs(a - b)} N.`,
      )
    },
    (c) => {
      const [[a, b, r], k] = [c.pick(TRIPLES), c.int(1, 3)]
      return c.num(
        `Duas forças perpendiculares de ${a * k} N e ${b * k} N atuam num ponto. Qual é o módulo da resultante? (N)`,
        r * k,
        `√(${a * k}² + ${b * k}²) = √${(r * k) ** 2} = ${r * k} N.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(3, 20), c.int(3, 20)]
      const [low, high] = [Math.abs(a - b), a + b]
      const right = c.int(low, high)
      return c.ask(
        `Duas forças de ${a} N e ${b} N atuam num ponto, com um ângulo qualquer. Qual destes valores pode ter a resultante?`,
        `${right} N`,
        [`${high + c.int(1, 5)} N`, `${high + 6} N`, ...(low > 0 ? [`${c.int(0, low - 1)} N`] : [])],
        `A resultante fica entre |${a} − ${b}| = ${low} N e ${a} + ${b} = ${high} N.`,
      )
    },
    (c) => {
      const [east, west] = [c.int(5, 90) * 10, c.int(5, 90) * 10]
      const displacement = Math.abs(east - west)
      return c.ask(
        `Uma pessoa anda ${east} m para leste e depois ${west} m para oeste. Que distância percorreu e qual é o módulo do deslocamento?`,
        `${east + west} m e ${displacement} m`,
        [
          `${displacement} m e ${east + west} m`,
          `${east + west} m e ${east + west} m`,
          `${displacement} m e ${displacement} m`,
        ],
        `Distância: ${east} + ${west} = ${east + west} m. Deslocamento: do ponto de partida ao de chegada, |${east} − ${west}| = ${displacement} m.`,
      )
    },
    (c) => {
      const [a, b, angle] = [c.int(2, 12), c.int(2, 12), c.pick([60, 120] as const)]
      const cos = angle === 60 ? 0.5 : -0.5
      const square = a * a + b * b + 2 * a * b * cos
      const r = Math.round(Math.sqrt(square) * 10) / 10
      return c.num(
        `Duas forças de ${a} N e ${b} N fazem um ângulo de ${angle}°. Qual é o módulo da resultante? (arredonda às décimas)`,
        r,
        `R² = ${a * a} + ${b * b} + 2 × ${a} × ${b} × cos ${angle}° = ${dec(square)}, R = √${dec(square)} ≈ ${dec(r)} N.`,
        0.051,
      )
    },
    (c) => {
      const [module, direction] = [c.int(2, 50), c.pick(['norte', 'sul', 'leste', 'oeste'] as const)]
      const opposite = { norte: 'sul', sul: 'norte', leste: 'oeste', oeste: 'leste' }[direction]
      return c.ask(
        `O vetor a tem ${module} N, para ${direction}. Como é o vetor −a?`,
        `${module} N para ${opposite}`,
        [
          `${module} N para ${direction}`,
          `−${module} N para ${direction}`,
          `${module * 2} N para ${opposite}`,
        ],
        `−a tem o mesmo módulo e o sentido oposto: ${module} N para ${opposite}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(2, 30), c.int(2, 30)]
      const [low, high] = [Math.abs(a - b), a + b]
      return c.ask(
        `Duas forças de ${a} N e ${b} N podem fazer qualquer ângulo. Quais são a maior e a menor resultante possíveis?`,
        `máxima ${high} N, mínima ${low} N`,
        [
          `máxima ${high} N, mínima 0 N`,
          `máxima ${a * b} N, mínima ${low} N`,
          `máxima ${high + 1} N, mínima ${low + 1} N`,
        ],
        `Mesmo sentido: ${a} + ${b} = ${high} N; sentidos opostos: |${a} − ${b}| = ${low} N.`,
      )
    },
  ],
})
