import { dec } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 24: transmission of circular motion by belts, chains and gears. Theme from OpenStax College Physics 2e
// (CC BY 4.0), sections 6.1 and 10.1; written from scratch.

const TEETH = [12, 16, 20, 24, 30, 36, 40, 48] as const

/** Chainring and sprocket of a bicycle, in teeth. */
const BIKES = [
  [48, 16],
  [42, 14],
  [52, 26],
  [36, 12],
  [48, 24],
  [44, 22],
] as const

const LINKS = [
  { link: 'ligadas por uma correia, sem escorregar', same: 'a velocidade linear da borda' },
  { link: 'presas ao mesmo eixo', same: 'a velocidade angular' },
  { link: 'com os dentes encaixados', same: 'a velocidade linear da borda' },
] as const

export default topic({
  id: 't24',
  intro: [
    'Duas rodas ligadas por uma correia (ou por uma corrente, como na bicicleta) ou com os dentes encaixados (engrenagens) têm a mesma velocidade linear na borda: a correia não escorrega, os dentes passam ao mesmo ritmo. Logo, ω₁ r₁ = ω₂ r₂, ou f₁ r₁ = f₂ r₂: a roda pequena gira mais depressa.',
    'Nas engrenagens, o número de dentes N é proporcional ao raio, por isso f₁ N₁ = f₂ N₂. Com uma correia (não cruzada) as rodas giram no mesmo sentido; duas engrenagens encaixadas giram em sentidos opostos.',
    'Rodas presas ao mesmo eixo (coaxiais), como o carreto e a roda traseira da bicicleta, têm a mesma ω, não a mesma v. Erro comum: confundir os dois casos; ligadas pela borda, v igual; no mesmo eixo, ω igual.',
  ],
  rule: 'Correia, corrente ou engrenagem: v igual ⇒ ω₁ r₁ = ω₂ r₂ e f₁ r₁ = f₂ r₂ · dentes: f₁ N₁ = f₂ N₂ · engrenagens encaixadas: sentidos opostos · mesmo eixo: ω igual.',
  extra: [
    {
      type: 'diagram',
      caption: 'Duas polias ligadas por uma correia',
      alt: 'Uma polia grande, de raio r1, à esquerda, e uma pequena, de raio r2, à direita, ligadas por uma correia. A correia anda com a mesma velocidade v nas duas bordas; a polia pequena dá mais voltas por segundo.',
      width: 240,
      height: 200,
      shapes: [
        { kind: 'circle', at: [70, 100], r: 50 },
        { kind: 'circle', at: [185, 100], r: 25, tone: 'alt' },
        { kind: 'line', from: [70, 100], to: [70, 50], tone: 'faint' },
        { kind: 'text', at: [80, 80], text: 'r₁', anchor: 'start', tone: 'faint' },
        { kind: 'line', from: [185, 100], to: [210, 100], tone: 'faint' },
        { kind: 'text', at: [197, 116], text: 'r₂', tone: 'faint' },
        { kind: 'line', from: [73, 50], to: [186, 75] },
        { kind: 'line', from: [73, 150], to: [186, 125] },
        { kind: 'line', from: [110, 46], to: [150, 55], arrow: true, tone: 'accent' },
        { kind: 'text', at: [128, 38], text: 'v', tone: 'accent' },
        { kind: 'line', from: [150, 145], to: [110, 154], arrow: true, tone: 'accent' },
        { kind: 'text', at: [132, 168], text: 'v', tone: 'accent' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Polia de 10 cm a 300 rpm ligada a uma de 5 cm: 600 rpm', note: 'f₁ r₁ = f₂ r₂.' },
        { text: 'Engrenagem de 40 dentes a 2 Hz move uma de 10 dentes: 8 Hz', note: 'f₁ N₁ = f₂ N₂.' },
        { text: 'Pedaleira de 48 dentes e carreto de 16: a roda dá 3 voltas por pedalada', note: '48 ÷ 16.' },
        {
          text: 'Roda de 0,35 m de raio a 3 voltas/s: v = 2π × 0,35 × 3 ≈ 6,6 m/s',
          note: 'Mesmo eixo que o carreto.',
        },
        { text: 'Ligadas por correia têm a mesma ω?', note: 'Erro comum: têm a mesma v; a ω é que muda.' },
      ],
    },
  ],
  points: ['Correia ou dentes: v igual.', 'f₁ r₁ = f₂ r₂.', 'f₁ N₁ = f₂ N₂.', 'Mesmo eixo: ω igual.'],
  quiz: [
    {
      prompt: 'Duas polias ligadas por uma correia têm igual…',
      options: ['velocidade linear na borda', 'velocidade angular', 'frequência'],
      answer: 0,
    },
    {
      prompt: 'Uma engrenagem de 20 dentes a 3 Hz move uma de 60 dentes. A que frequência gira esta?',
      options: ['9 Hz', '1 Hz', '3 Hz'],
      answer: 1,
    },
    {
      prompt: 'Duas engrenagens encaixadas giram…',
      options: ['no mesmo sentido', 'só se forem iguais', 'em sentidos opostos'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [rA, rB, m] = [c.int(2, 15), c.int(2, 15), c.int(1, 10)]
      return c.num(
        `Um motor faz girar uma polia de ${rA} cm de raio a ${10 * m * rB} rpm, ligada por uma correia a outra de ${rB} cm. A quantas rpm gira a segunda?`,
        10 * m * rA,
        `f₁ r₁ = f₂ r₂: f₂ = ${10 * m * rB} × ${rA} ÷ ${rB} = ${10 * m * rA} rpm.`,
      )
    },
    (c) => {
      const [nA, nB, f] = [c.pick(TEETH), c.pick(TEETH), c.int(1, 10)]
      const answer = tenth((f * nA) / nB)
      return c.num(
        `Uma engrenagem de ${nA} dentes gira a ${f} Hz e move outra de ${nB} dentes. A que frequência gira esta? (Hz, arredonda às décimas)`,
        answer,
        `f₁ N₁ = f₂ N₂: f₂ = ${f} × ${nA} ÷ ${nB} ≈ ${dec(answer)} Hz.`,
        0.051,
      )
    },
    (c) => {
      const n = c.int(2, 6)
      const same = n % 2 === 1
      return c.ask(
        `Numa fila de ${n} engrenagens encaixadas umas nas outras, a primeira gira no sentido dos ponteiros do relógio. Em que sentido gira a última?`,
        same ? 'no mesmo sentido da primeira' : 'no sentido contrário ao da primeira',
        [
          same ? 'no sentido contrário ao da primeira' : 'no mesmo sentido da primeira',
          'depende do número de dentes',
        ],
        `Cada engrenagem inverte o sentido da anterior: com ${n} engrenagens há ${n - 1} inversões, ${same ? 'um número par' : 'um número ímpar'}.`,
      )
    },
    (c) => {
      const [ring, sprocket] = c.pick(BIKES)
      return c.num(
        `Uma bicicleta tem pedaleira de ${ring} dentes e carreto de ${sprocket} dentes. Quantas voltas dá a roda traseira por cada volta dos pedais?`,
        ring / sprocket,
        `A corrente passa ${ring} dentes, que no carreto são ${ring} ÷ ${sprocket} = ${dec(ring / sprocket)} voltas; a roda vai com o carreto.`,
        1e-9,
      )
    },
    (c) => {
      const [[ring, sprocket], pedal, r] = [
        c.pick(BIKES),
        c.pick([0.5, 1, 1.5] as const),
        c.pick([0.3, 0.35] as const),
      ]
      const turns = (pedal * ring) / sprocket
      const answer = tenth(2 * Math.PI * r * turns)
      return c.num(
        `Uma bicicleta tem pedaleira de ${ring} dentes, carreto de ${sprocket} e rodas de ${dec(r)} m de raio. O ciclista dá ${dec(pedal)} pedaladas por segundo. A que velocidade anda? (m/s, arredonda às décimas)`,
        answer,
        `A roda dá ${dec(pedal)} × ${ring} ÷ ${sprocket} = ${dec(turns)} voltas/s; v = 2π × ${dec(r)} × ${dec(turns)} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [r, rpm] = [c.pick([0.05, 0.1, 0.15, 0.2] as const), c.int(1, 20) * 60]
      const answer = tenth((2 * Math.PI * r * rpm) / 60)
      return c.num(
        `Uma polia de ${dec(r)} m de raio gira a ${rpm} rpm. A que velocidade anda a correia? (m/s, arredonda às décimas)`,
        answer,
        `f = ${rpm} ÷ 60 = ${rpm / 60} Hz; v = 2π r f = 2π × ${dec(r)} × ${rpm / 60} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [omega, small, big] = [c.int(5, 30), c.pick([4, 5, 8] as const), c.pick([30, 35, 40] as const)]
      return c.num(
        `O carreto de uma bicicleta, com ${small} cm de raio, é puxado pela corrente a ${dec((omega * small) / 100)} m/s. A roda, presa ao mesmo eixo, tem ${big} cm de raio. A que velocidade anda a borda da roda? (m/s)`,
        (omega * big) / 100,
        `ω = ${dec((omega * small) / 100)} ÷ ${dec(small / 100)} = ${omega} rad/s, a mesma na roda: v = ${omega} × ${dec(big / 100)} = ${dec((omega * big) / 100)} m/s.`,
        1e-9,
      )
    },
    (c) => {
      const pick = c.pick(LINKS)
      return c.ask(
        `Duas rodas ${pick.link} têm sempre igual…`,
        pick.same,
        ['a velocidade linear da borda', 'a velocidade angular', 'o raio'],
        pick.same === 'a velocidade angular'
          ? 'No mesmo eixo, rodam juntas: o mesmo ângulo no mesmo tempo, a mesma ω.'
          : 'Ligadas pela borda, os pontos de contacto andam juntos: a mesma v (e ω₁ r₁ = ω₂ r₂).',
      )
    },
    (c) => {
      const [rA, rB, m] = [c.int(2, 15), c.int(2, 15), c.int(1, 10)]
      return c.num(
        `A polia de um motor tem ${rA} cm de raio e gira a ${10 * m * rB} rpm. Que raio deve ter a polia da máquina, ligada por correia, para girar a ${10 * m * rA} rpm? (cm)`,
        rB,
        `f₁ r₁ = f₂ r₂: r₂ = ${10 * m * rB} × ${rA} ÷ ${10 * m * rA} = ${rB} cm.`,
      )
    },
  ],
})
