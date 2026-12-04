import { dec, trig } from '../kit'
import { cos, sin, tenth } from './measures'
import { topic } from './topic'

// Topic 31: the inclined plane, with and without friction. Theme from OpenStax College Physics 2e (CC BY 4.0),
// sections 4.6 and 5.1; written from scratch.

const ANGLES = [30, 45, 60] as const
const SLIDE = [0.1, 0.2, 0.3] as const

/** Angle and static coefficient pairs that never sit on the edge (tg θ = μ). */
const GRIPS = [
  [20, 0.3],
  [20, 0.5],
  [30, 0.3],
  [30, 0.7],
  [40, 0.5],
  [40, 0.9],
  [45, 0.7],
  [45, 1.2],
] as const

export default topic({
  id: 't31',
  intro: [
    'Num plano inclinado de ângulo θ usa-se um eixo ao longo do plano e outro perpendicular a ele. O peso decompõe-se em m g sen θ, ao longo do plano e para baixo, e m g cos θ, contra o plano. A reação normal equilibra a segunda: N = m g cos θ.',
    'Sem atrito, a aceleração ao longo do plano é a = g sen θ, e não depende da massa: 5 m/s² a 30°. Com atrito cinético, a descer: a = g(sen θ − μ cos θ); a subir (a travar): a = g(sen θ + μ cos θ). Um corpo parado só começa a escorregar se tg θ > μ_e.',
    'Para segurar um corpo parado num plano sem atrito, é precisa uma força ao longo do plano igual a m g sen θ. Erro comum: achar que N = m g também no plano inclinado; N = m g cos θ, que é menor.',
  ],
  rule: 'Ao longo do plano: m g sen θ · perpendicular: N = m g cos θ · sem atrito: a = g sen θ · a descer com atrito: a = g(sen θ − μ cos θ) · escorrega se tg θ > μ_e · segurar sem atrito: F = m g sen θ.',
  extra: [
    {
      type: 'diagram',
      caption: 'As forças num plano inclinado de 30°',
      alt: 'Um plano inclinado a 30 graus, a subir para a direita, com um corpo em cima. O peso P aponta na vertical para baixo; a componente P sen θ aponta ao longo do plano, para baixo; a reação normal N é perpendicular ao plano.',
      width: 240,
      height: 200,
      shapes: [
        {
          kind: 'path',
          points: [
            [20, 180],
            [220, 180],
            [220, 65],
          ],
          closed: true,
          tone: 'faint',
        },
        { kind: 'text', at: [58, 172], text: 'θ', tone: 'faint' },
        { kind: 'circle', at: [114, 112], r: 10, filled: true },
        { kind: 'line', from: [114, 112], to: [114, 170], arrow: true, tone: 'ink' },
        { kind: 'text', at: [126, 164], text: 'P' },
        { kind: 'line', from: [114, 112], to: [79, 132], arrow: true, tone: 'alt' },
        { kind: 'text', at: [62, 120], text: 'P sen θ', tone: 'alt' },
        { kind: 'line', from: [114, 112], to: [91, 73], arrow: true, tone: 'accent' },
        { kind: 'text', at: [80, 66], text: 'N', tone: 'accent' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'm = 4 kg a 30°: m g sen θ = 40 × 0,5 = 20 N', note: 'A parte que o puxa para baixo.' },
        { text: 'N = 40 × cos 30° ≈ 34,6 N', note: 'Menor do que o peso.' },
        { text: 'Sem atrito: a = 10 × 0,5 = 5 m/s²', note: 'g sen θ, seja qual for a massa.' },
        { text: 'Com μ = 0,2 a 30°: a = 10 × (0,5 − 0,173) ≈ 3,3 m/s²', note: 'A descer.' },
        { text: 'N = m g no plano?', note: 'Erro comum: N = m g cos θ.' },
      ],
    },
  ],
  points: [
    'Ao longo: m g sen θ.',
    'N = m g cos θ.',
    'Sem atrito: a = g sen θ.',
    'Com atrito: g(sen θ − μ cos θ).',
  ],
  quiz: [
    {
      prompt: 'Sem atrito, num plano de 30°, qual é a aceleração de um corpo a deslizar? (g = 10 m/s²)',
      options: ['5 m/s²', '10 m/s²', '8,7 m/s²'],
      answer: 0,
    },
    {
      prompt: 'Num plano inclinado, a reação normal é…',
      options: ['igual ao peso', 'menor do que o peso', 'maior do que o peso'],
      answer: 1,
    },
    {
      prompt: 'Sem atrito, um corpo com o dobro da massa desliza com uma aceleração…',
      options: ['dupla', 'que é metade', 'igual'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const angle = c.pick(ANGLES)
      const answer = tenth(10 * sin(angle))
      return c.num(
        `Um bloco desliza sem atrito num plano inclinado de ${angle}°. Qual é a aceleração? (g = 10 m/s², m/s², arredonda às décimas)`,
        answer,
        `a = g sen θ = 10 × ${trig('sen', angle)} ≈ ${dec(answer)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const m = c.int(2, 50)
      return c.num(
        `Uma caixa de ${m} kg está num plano inclinado de 30°. Qual é a componente do peso ao longo do plano? (g = 10 m/s², N)`,
        5 * m,
        `m g sen 30° = ${10 * m} × 0,5 = ${5 * m} N.`,
      )
    },
    (c) => {
      const [m, angle] = [c.int(2, 50), c.pick(ANGLES)]
      const answer = tenth(10 * m * cos(angle))
      return c.num(
        `Um bloco de ${m} kg está num plano inclinado de ${angle}°. Qual é a reação normal? (g = 10 m/s², N, arredonda às décimas)`,
        answer,
        `N = m g cos θ = ${10 * m} × ${trig('cos', angle)} ≈ ${dec(answer)} N.`,
        0.051,
      )
    },
    (c) => {
      const [m, angle] = [c.int(2, 50), c.pick(ANGLES)]
      const answer = tenth(10 * m * sin(angle))
      return c.num(
        `Que força, ao longo de uma rampa de ${angle}° sem atrito, segura parado um carrinho de ${m} kg? (g = 10 m/s², N, arredonda às décimas)`,
        answer,
        `F = m g sen θ = ${10 * m} × ${trig('sen', angle)} ≈ ${dec(answer)} N.`,
        0.051,
      )
    },
    (c) => {
      const [angle, mu] = [c.pick(ANGLES), c.pick(SLIDE)]
      const answer = tenth(10 * (sin(angle) - mu * cos(angle)))
      return c.num(
        `Um bloco desce um plano de ${angle}° com μ_c = ${dec(mu)}. Qual é a aceleração? (g = 10 m/s², m/s², arredonda às décimas)`,
        answer,
        `a = g(sen θ − μ cos θ) = 10 × (${trig('sen', angle)} − ${dec(mu)} × ${trig('cos', angle)}) ≈ ${dec(answer)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const v = c.int(2, 20)
      return c.num(
        `Um carrinho parte do repouso e desce ${dec((v * v) / 10)} m ao longo de uma rampa de 30°, sem atrito. Com que velocidade chega ao fim? (g = 10 m/s², m/s)`,
        v,
        `a = 10 × 0,5 = 5 m/s²; v² = 2 × 5 × ${dec((v * v) / 10)} = ${v * v} ⇔ v = ${v} m/s.`,
      )
    },
    (c) => {
      const [light, heavy, angle] = [c.int(1, 10), c.int(20, 60), c.pick(ANGLES)]
      return c.ask(
        `Sem atrito, num plano de ${angle}°, uma caixa de ${light} kg e outra de ${heavy} kg deslizam. Como são as acelerações?`,
        'iguais',
        [`maior a de ${heavy} kg`, `maior a de ${light} kg`],
        'a = g sen θ: a massa corta-se, como na queda livre.',
      )
    },
    (c) => {
      const [angle, mu] = [c.pick(ANGLES), c.pick(SLIDE)]
      const answer = tenth(10 * (sin(angle) + mu * cos(angle)))
      return c.num(
        `Um bloco é lançado a subir um plano de ${angle}° com μ_c = ${dec(mu)}. Qual é o módulo da aceleração enquanto sobe? (g = 10 m/s², m/s², arredonda às décimas)`,
        answer,
        `A subir, o peso e o atrito puxam os dois para baixo: a = 10 × (${trig('sen', angle)} + ${dec(mu)} × ${trig('cos', angle)}) ≈ ${dec(answer)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const [angle, mu] = c.pick(GRIPS)
      const tangent = sin(angle) / cos(angle)
      const slides = tangent > mu
      return c.ask(
        `Um bloco é pousado parado num plano de ${angle}°, com μ_e = ${dec(mu)}. O que acontece? (tg ${angle}° ≈ ${dec(Math.round(tangent * 100) / 100)})`,
        slides ? 'escorrega' : 'fica parado',
        [slides ? 'fica parado' : 'escorrega', 'depende da massa'],
        `Escorrega se tg θ > μ_e: ${slides ? 'é' : 'não é'} o caso, ${dec(mu)} ${slides ? '<' : '>'} tg ${angle}°.`,
      )
    },
  ],
})
