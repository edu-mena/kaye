import { dec, vector } from '../kit'
import { topic } from './topic'

// Topic 8: equilibrium of a point (the resultant is zero). Theme from OpenStax College Physics 2e (CC BY 4.0),
// sections 4.6 and 9.1; written from scratch.

/** Perpendicular sides with a whole hypotenuse. */
const TRIPLES = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
] as const

const tenth = (value: number) => Math.round(value * 10) / 10
const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180)

export default topic({
  id: 't08',
  intro: [
    'Um ponto material está em equilíbrio quando a resultante das forças que nele atuam é nula: ΣF = 0, ou seja, ΣFx = 0 e ΣFy = 0. Pode estar parado ou a mover-se em linha reta com velocidade constante; o que não pode é acelerar.',
    'A equilibrante de um conjunto de forças é a força que, juntada a elas, dá resultante nula: é −R, com o mesmo módulo da resultante e sentido oposto. Três forças em equilíbrio, postas em seguida, fecham um triângulo.',
    'Casos típicos (g = 10 m/s²): um candeeiro de massa m pendurado num fio tem tensão T = m g. Um caixote pousado no chão recebe do chão a reação normal N = m g; se alguém o empurrar para baixo com F, N = m g + F, e se o puxar para cima, N = m g − F. Pendurado em dois fios iguais, cada um a θ da horizontal: 2 T sen θ = m g.',
  ],
  rule: 'Equilíbrio: ΣFx = 0 e ΣFy = 0 · equilibrante = −R · fio vertical: T = m g · chão: N = m g (± a força vertical extra) · dois fios a θ da horizontal: 2T sen θ = m g.',
  extra: [
    {
      type: 'diagram',
      caption: 'Um peso pendurado em dois fios',
      alt: 'Um bloco pendurado de um nó preso ao teto por dois fios inclinados. As tensões T1 e T2 puxam o nó ao longo dos fios, para cima; o peso P puxa o bloco para baixo.',
      width: 240,
      height: 220,
      shapes: [
        { kind: 'line', from: [20, 20], to: [220, 20] },
        { kind: 'line', from: [50, 20], to: [120, 100], tone: 'faint' },
        { kind: 'line', from: [190, 20], to: [120, 100], tone: 'faint' },
        { kind: 'line', from: [120, 100], to: [81, 55], arrow: true, tone: 'accent' },
        { kind: 'line', from: [120, 100], to: [159, 55], arrow: true, tone: 'accent' },
        { kind: 'text', at: [66, 66], text: 'T₁', tone: 'accent' },
        { kind: 'text', at: [174, 66], text: 'T₂', tone: 'accent' },
        { kind: 'text', at: [76, 32], text: 'θ', tone: 'faint' },
        { kind: 'text', at: [164, 32], text: 'θ', tone: 'faint' },
        { kind: 'line', from: [120, 100], to: [120, 130] },
        { kind: 'circle', at: [120, 100], r: 3, filled: true },
        { kind: 'rect', at: [100, 130], size: [40, 30], filled: true },
        { kind: 'line', from: [120, 160], to: [120, 205], arrow: true, tone: 'accent' },
        { kind: 'text', at: [136, 196], text: 'P', tone: 'accent' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'R = (3, −4) N: equilibrante (−3, 4) N', note: 'O oposto da resultante.' },
        { text: 'Candeeiro de 2 kg: T = 2 × 10 = 20 N', note: 'Fio vertical.' },
        {
          text: 'Caixote de 5 kg empurrado para baixo com 20 N: N = 50 + 20 = 70 N',
          note: 'O chão segura as duas.',
        },
        {
          text: '40 N em dois fios a 30°: 2T × 0,5 = 40, T = 40 N',
          note: 'Cada fio aguenta tanto como o peso todo.',
        },
        {
          text: 'Velocidade constante, logo há uma força a empurrar?',
          note: 'Erro comum: em equilíbrio a resultante é nula.',
        },
      ],
    },
  ],
  points: [
    'Equilíbrio: ΣF = 0.',
    'Equilibrante: −R.',
    'Fio vertical: T = m g.',
    'Normal: m g mais ou menos a força vertical extra.',
  ],
  quiz: [
    {
      prompt: 'Um corpo em equilíbrio pode estar a mover-se?',
      options: ['Sim, em linha reta e com velocidade constante', 'Não, nunca', 'Só se acelerar'],
      answer: 0,
    },
    {
      prompt: 'A resultante é (2, −5) N. Qual é a equilibrante?',
      options: ['(2, 5) N', '(−2, 5) N', '(5, −2) N'],
      answer: 1,
    },
    {
      prompt: 'Um candeeiro de 3 kg pende de um fio. Qual é a tensão? (g = 10 m/s²)',
      options: ['3 N', '10 N', '30 N'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [[a, b, r], k] = [c.pick(TRIPLES), c.int(1, 3)]
      return c.num(
        `Num ponto atuam ${a * k} N para leste e ${b * k} N para norte. Qual é o módulo da equilibrante? (N)`,
        r * k,
        `A equilibrante tem o módulo da resultante: √(${a * k}² + ${b * k}²) = ${r * k} N, para sudoeste.`,
      )
    },
    (c) => {
      const mass = c.int(1, 60)
      return c.num(
        `Um candeeiro de ${mass} kg está pendurado num fio vertical. Qual é a tensão no fio? (g = 10 m/s², N)`,
        mass * 10,
        `Em equilíbrio, T = P = ${mass} × 10 = ${mass * 10} N.`,
      )
    },
    (c) => {
      const [mass, angle] = [c.int(2, 40), c.pick([30, 45, 90] as const)]
      const weight = mass * 10
      const answer = tenth(weight / (2 * sin(angle)))
      return c.num(
        `Um saco de ${mass} kg pende de dois fios iguais, cada um a ${angle}° da horizontal. Qual é a tensão em cada fio? (g = 10 m/s², arredonda às décimas, N)`,
        answer,
        `2 T sen ${angle}° = ${weight}, logo T = ${weight} ÷ (2 × sen ${angle}°) ≈ ${dec(answer)} N.`,
        0.051,
      )
    },
    (c) => {
      const [f1, f2] = [
        [c.int(-9, 9), c.int(-9, 9)],
        [c.int(-9, 9), c.int(-9, 9)],
      ]
      const third = [-(f1[0] + f2[0]), -(f1[1] + f2[1])]
      return c.ask(
        `Num ponto atuam F₁ = ${vector(...f1)} N e F₂ = ${vector(...f2)} N. Que terceira força o põe em equilíbrio?`,
        vector(...third),
        [vector(-third[0], -third[1]), vector(third[0] + 1, third[1]), vector(third[1], third[0] - 1)],
        `F₃ = −(F₁ + F₂) = −${vector(f1[0] + f2[0], f1[1] + f2[1])} = ${vector(...third)} N.`,
      )
    },
    (c) => {
      const [mass, push] = [c.int(2, 50), c.int(1, 20) * 5]
      return c.num(
        `Um caixote de ${mass} kg está no chão e alguém o empurra para baixo com ${push} N. Qual é a reação normal do chão? (g = 10 m/s², N)`,
        mass * 10 + push,
        `N = P + F = ${mass * 10} + ${push} = ${mass * 10 + push} N.`,
      )
    },
    (c) => {
      const mass = c.int(5, 50)
      const pull = c.int(1, mass * 2 - 1) * 5
      return c.num(
        `Um caixote de ${mass} kg está no chão e alguém o puxa para cima com ${pull} N, sem o levantar. Qual é a reação normal do chão? (g = 10 m/s², N)`,
        mass * 10 - pull,
        `N = P − F = ${mass * 10} − ${pull} = ${mass * 10 - pull} N.`,
      )
    },
    (c) => {
      const [mass, angle] = [c.int(2, 40), c.pick([30, 45, 60] as const)]
      const answer = tenth(mass * 10 * sin(angle))
      return c.num(
        `Um carrinho de ${mass} kg está parado num plano inclinado de ${angle}°, sem atrito, preso por uma corda paralela ao plano. Qual é a tensão na corda? (g = 10 m/s², arredonda às décimas, N)`,
        answer,
        `A corda equilibra a componente do peso ao longo do plano: T = ${mass * 10} × sen ${angle}° ≈ ${dec(answer)} N.`,
        0.051,
      )
    },
    (c) => {
      const speed = c.int(20, 120)
      return c.ask(
        `Um carro segue a ${speed} km/h, em linha reta e com velocidade constante. Como é a resultante das forças que nele atuam?`,
        'nula',
        ['no sentido do movimento', 'igual ao peso', 'no sentido oposto ao movimento'],
        'Velocidade constante em linha reta é equilíbrio: a resultante é nula.',
      )
    },
    (c) => {
      const mass = c.int(2, 50)
      return c.num(
        `Um saco de ${mass} kg pende de um nó preso a um fio horizontal e a outro fio que faz 30° com a horizontal. Qual é a tensão no fio inclinado? (g = 10 m/s², N)`,
        mass * 20,
        `Só o fio inclinado tem componente vertical: T sen 30° = ${mass * 10}, logo T = ${mass * 10} ÷ 0,5 = ${mass * 20} N.`,
      )
    },
  ],
})
