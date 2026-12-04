import { dec } from '../kit'
import { tenth, TRIPLES } from './measures'
import { topic } from './topic'

// Topic 36: conservation of mechanical energy. Theme from OpenStax College Physics 2e (CC BY 4.0), sections 7.3 and
// 7.4; written from scratch.

/** Heights (m) that give whole speeds at the bottom: v = √(20h). */
const SWINGS = [0.2, 0.45, 0.8, 1.25, 1.8] as const

export default topic({
  id: 't36',
  intro: [
    'A energia mecânica é a soma E_m = E_c + E_p. Se só o peso trabalhar (a normal de uma superfície lisa não trabalha), a energia mecânica conserva-se: o que se perde em potencial ganha-se em cinética, e vice-versa. ½ m v₁² + m g h₁ = ½ m v₂² + m g h₂.',
    'Consequências: largado do repouso de uma altura h, chega lá abaixo com v = √(2 g h), seja qual for o caminho (queda livre, rampa sem atrito, escorrega); lançado para cima com v, sobe até h = v² / (2g). A massa corta-se.',
    'Numa montanha-russa sem atrito, a velocidade em cada ponto só depende da altura: v² = v₀² + 2g(h₀ − h). Erro comum: achar que por uma rampa mais inclinada se chega lá abaixo com mais velocidade; chega-se mais cedo, mas com a mesma velocidade.',
  ],
  rule: 'E_m = E_c + E_p · só o peso a trabalhar: E_m constante · ½ m v₁² + m g h₁ = ½ m v₂² + m g h₂ · do repouso, a descer h: v = √(2 g h) · a subir com v: h = v² / (2g).',
  extra: [
    {
      type: 'diagram',
      caption: 'Um carrinho numa pista sem atrito',
      alt: 'Uma pista com um ponto alto A à esquerda, onde o carrinho parte do repouso, um vale B em baixo e uma subida até C, a meia altura. Em A a energia é toda potencial; em B é toda cinética; em C é metade de cada.',
      width: 260,
      height: 200,
      shapes: [
        { kind: 'line', from: [10, 180], to: [250, 180], tone: 'faint', dashed: true },
        {
          kind: 'path',
          points: [
            [10, 40],
            [50, 44],
            [90, 120],
            [120, 176],
            [150, 176],
            [190, 120],
            [250, 108],
          ],
        },
        { kind: 'circle', at: [40, 34], r: 8, filled: true, tone: 'accent' },
        { kind: 'text', at: [40, 18], text: 'A', tone: 'accent' },
        { kind: 'text', at: [135, 194], text: 'B' },
        { kind: 'text', at: [222, 100], text: 'C' },
        { kind: 'line', from: [250, 40], to: [250, 180], tone: 'faint', arrow: true },
        { kind: 'text', at: [244, 60], text: 'h', anchor: 'end', tone: 'faint' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Largado de 20 m: v = √(2 × 10 × 20) = 20 m/s', note: 'Sem ar.' },
        { text: 'Lançado para cima a 10 m/s: h = 100 ÷ 20 = 5 m', note: 'v² / (2g).' },
        { text: 'Escorrega de 5 m sem atrito: v = √100 = 10 m/s', note: 'Seja qual for a forma.' },
        {
          text: 'Montanha-russa parada a 20 m: a 15 m vai a √(2 × 10 × 5) = 10 m/s',
          note: 'Só conta a descida.',
        },
        {
          text: 'Pela rampa mais inclinada chega com mais velocidade?',
          note: 'Erro comum: a mesma altura, a mesma v.',
        },
      ],
    },
  ],
  points: ['E_m = E_c + E_p.', 'Sem atrito, conserva-se.', 'v = √(2 g h).', 'A massa corta-se.'],
  quiz: [
    {
      prompt: 'Uma bola é largada de 5 m. Com que velocidade chega ao chão? (g = 10 m/s², sem ar)',
      options: ['10 m/s', '50 m/s', '100 m/s'],
      answer: 0,
    },
    {
      prompt: 'Num escorrega sem atrito, a velocidade cá em baixo depende…',
      options: ['da massa', 'só da altura', 'da forma do escorrega'],
      answer: 1,
    },
    {
      prompt: 'Quando um corpo cai sem atrito nem ar, a energia mecânica…',
      options: ['aumenta', 'diminui', 'mantém-se'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const v = c.int(2, 30)
      return c.num(
        `Uma criança desce do repouso um escorrega sem atrito com ${dec((v * v) / 20)} m de altura. Com que velocidade chega lá abaixo? (g = 10 m/s², m/s)`,
        v,
        `½ m v² = m g h ⇔ v² = 2 × 10 × ${dec((v * v) / 20)} = ${v * v} ⇔ v = ${v} m/s.`,
      )
    },
    (c) => {
      const v = c.int(2, 30)
      return c.num(
        `Uma bola é lançada na vertical, para cima, a ${v} m/s. Até que altura sobe? (g = 10 m/s², sem ar, m)`,
        (v * v) / 20,
        `½ m v² = m g h ⇔ h = ${v * v} ÷ 20 = ${dec((v * v) / 20)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [v, low] = [c.int(2, 20), c.int(0, 20)]
      const high = low + (v * v) / 20
      return c.num(
        `Um carrinho de montanha-russa parte do repouso a ${dec(high)} m de altura. Que velocidade tem quando passa a ${low} m? (g = 10 m/s², sem atrito, m/s)`,
        v,
        `Desceu ${dec(high - low)} m: v² = 2 × 10 × ${dec(high - low)} = ${v * v} ⇔ v = ${v} m/s.`,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      const k = c.int(1, 3) * 2
      const [v1, rise, v2] = [a * k, b * k, h * k]
      return c.num(
        `Uma pedra é atirada de uma ponte com ${dec((rise * rise) / 20)} m de altura, a ${v1} m/s. Com que velocidade chega à água? (g = 10 m/s², sem ar, m/s)`,
        v2,
        `v² = ${v1}² + 2 × 10 × ${dec((rise * rise) / 20)} = ${v1 * v1} + ${rise * rise} = ${v2 * v2} ⇔ v = ${v2} m/s (seja qual for a direção do lançamento).`,
      )
    },
    (c) => {
      const [m, v, h] = [c.int(1, 20), c.int(1, 15), c.int(1, 20)]
      const total = (m * v * v) / 2 + 10 * m * h
      return c.num(
        `Um corpo de ${m} kg passa a ${h} m do chão a ${v} m/s. Qual é a sua energia mecânica em relação ao chão? (g = 10 m/s², J)`,
        total,
        `E_c = ½ × ${m} × ${v * v} = ${dec((m * v * v) / 2)} J; E_p = ${m} × 10 × ${h} = ${10 * m * h} J; E_m = ${dec(total)} J.`,
        1e-9,
      )
    },
    (c) => {
      const h = c.pick(SWINGS)
      const v = Math.sqrt(20 * h)
      return c.num(
        `Um baloiço é largado parado com o assento ${dec(h)} m acima do ponto mais baixo. Com que velocidade passa lá em baixo? (g = 10 m/s², sem atrito, m/s)`,
        Math.round(v),
        `v = √(2 × 10 × ${dec(h)}) = √${dec(20 * h)} = ${Math.round(v)} m/s.`,
      )
    },
    (c) => {
      const [light, heavy] = [c.int(10, 30), c.int(50, 90)]
      return c.ask(
        `Uma criança de ${light} kg e um adulto de ${heavy} kg descem, do repouso, o mesmo escorrega sem atrito. Como chegam lá abaixo?`,
        'com a mesma velocidade',
        ['o adulto mais depressa', 'a criança mais depressa', 'depende da forma do escorrega'],
        'm g h = ½ m v²: a massa corta-se, v = √(2 g h).',
      )
    },
    (c) => {
      const [m, top, h] = [c.int(1, 20), c.int(10, 50), c.int(1, 9)]
      return c.num(
        `Um corpo de ${m} kg é largado de ${top} m de altura. Qual é a sua energia cinética quando passa a ${h} m do chão? (g = 10 m/s², sem ar, J)`,
        10 * m * (top - h),
        `A energia potencial perdida passou a cinética: E_c = ${m} × 10 × (${top} − ${h}) = ${10 * m * (top - h)} J.`,
      )
    },
    (c) => {
      const [top, h] = [c.int(10, 60), c.int(1, 9)]
      const answer = tenth(Math.sqrt(20 * (top - h)))
      return c.num(
        `Uma pedra cai do repouso de ${top} m de altura. Com que velocidade passa a ${h} m do chão? (g = 10 m/s², sem ar, m/s, arredonda às décimas)`,
        answer,
        `Desceu ${top - h} m: v = √(2 × 10 × ${top - h}) = √${20 * (top - h)} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
  ],
})
