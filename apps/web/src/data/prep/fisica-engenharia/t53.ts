import { dec } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 53: rotational kinetic energy and rolling without slipping down a slope. Theme from OpenStax College
// Physics 2e (CC BY 4.0), section 10.4; written from scratch.

/** Bodies that roll, with I / (M R²). */
const ROLLERS = [
  { name: 'uma esfera maciça', k: 2 / 5, share: '2/7' },
  { name: 'um cilindro maciço', k: 1 / 2, share: '1/3' },
  { name: 'um anel fino', k: 1, share: '1/2' },
] as const

const INERTIAS = [0.1, 0.2, 0.5] as const
const SPEEDS = [60, 120, 300, 600] as const

export default topic({
  id: 't53',
  intro: [
    'Um corpo que roda tem energia cinética de rotação E_rot = ½ I ω², a versão rotativa de ½ m v². Os volantes de inércia guardam energia assim: um disco pesado a girar depressa.',
    'Um corpo que rola sem escorregar tem v = ω R (o ponto de contacto está parado) e as duas energias: E_c = ½ m v² + ½ I ω². Para um cilindro maciço, I = ½ m R² e E_c = ¾ m v²; para um anel, E_c = m v²; para uma esfera maciça, E_c = 0,7 m v².',
    'A descer um plano inclinado de altura h sem atrito de escorregamento, m g h divide-se entre a translação e a rotação: v = √(2 g h / (1 + I / (m R²))). Chega primeiro a esfera, depois o cilindro, por fim o anel, seja qual for a massa ou o raio. Erro comum: usar v = √(2 g h) para um corpo que rola; isso só vale para um que escorrega sem rodar.',
  ],
  rule: 'E_rot = ½ I ω² · a rolar: v = ω R, E_c = ½ m v² + ½ I ω² · a descer h: m g h = E_c, v = √(2 g h / (1 + I / (m R²))) · ordem de chegada: esfera, cilindro, anel.',
  extra: [
    {
      type: 'table',
      caption: 'A descer 5 m de altura a partir do repouso (g = 10 m/s²)',
      head: ['Corpo', 'I / (m R²)', 'v no fim (m/s)'],
      rows: [
        ['Bloco a deslizar sem atrito', '—', '10,0'],
        ['Esfera maciça a rolar', '2/5', '8,5'],
        ['Cilindro maciço a rolar', '1/2', '8,2'],
        ['Anel fino a rolar', '1', '7,1'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'I = 2 kg·m² a 3 rad/s: E_rot = ½ × 2 × 9 = 9 J', note: '½ I ω².' },
        { text: 'Cilindro de 4 kg a rolar a 2 m/s: E_c = ¾ × 4 × 4 = 12 J', note: '8 J + 4 J.' },
        { text: 'Anel a descer 5 m: m g h = m v², v = √50 ≈ 7,1 m/s', note: 'Metade é rotação.' },
        { text: 'Cilindro a descer 5 m: v = √(4 × 10 × 5 ÷ 3) ≈ 8,2 m/s', note: '¾ m v² = m g h.' },
        { text: 'v = √(2 g h) = 10 m/s?', note: 'Erro comum: só sem rodar.' },
      ],
    },
  ],
  points: ['E_rot = ½ I ω².', 'Rolar: v = ω R.', 'Total = translação + rotação.', 'Esfera ganha ao anel.'],
  quiz: [
    {
      prompt: 'Um volante com I = 4 kg·m² gira a 5 rad/s. Qual é a energia de rotação?',
      options: ['50 J', '10 J', '100 J'],
      answer: 0,
    },
    {
      prompt:
        'Uma esfera e um anel, com a mesma massa e o mesmo raio, descem a rolar o mesmo plano. Quem chega primeiro?',
      options: ['o anel', 'a esfera', 'chegam juntos'],
      answer: 1,
    },
    {
      prompt: 'Um corpo que rola sem escorregar tem energia cinética…',
      options: ['só de translação', 'só de rotação', 'de translação e de rotação'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [inertia, w] = [c.int(1, 10), c.int(1, 20)]
      return c.num(
        `Uma roda com I = ${inertia} kg·m² gira a ${w} rad/s. Qual é a sua energia cinética de rotação? (J)`,
        (inertia * w * w) / 2,
        `E_rot = ½ I ω² = ½ × ${inertia} × ${w * w} = ${dec((inertia * w * w) / 2)} J.`,
        1e-9,
      )
    },
    (c) => {
      const [m, r, w] = [c.int(5, 50), c.int(1, 5) / 10, c.int(10, 60)]
      const energy = tenth((m * r * r * w * w) / 4)
      return c.num(
        `Um volante é um disco maciço de ${m} kg e raio ${dec(r)} m que gira a ${w} rad/s. Quanta energia guarda? (J, arredonda às décimas)`,
        energy,
        `I = ½ × ${m} × ${dec(r * r)} = ${dec((m * r * r) / 2)} kg·m²; E = ½ I ω² ≈ ${dec(energy)} J.`,
        0.051,
      )
    },
    (c) => {
      const [inertia, rpm] = [c.pick(INERTIAS), c.pick(SPEEDS)]
      const w = (2 * Math.PI * rpm) / 60
      const energy = tenth((inertia * w * w) / 2)
      return c.num(
        `Uma peça com I = ${dec(inertia)} kg·m² gira a ${rpm} rpm. Qual é a sua energia de rotação? (J, arredonda às décimas)`,
        energy,
        `ω = 2π × ${rpm} ÷ 60 ≈ ${dec(tenth(w))} rad/s; E = ½ × ${dec(inertia)} × ω² ≈ ${dec(energy)} J.`,
        0.051,
      )
    },
    (c) => {
      const [m, v] = [c.int(1, 20), c.int(1, 10)]
      const energy = (3 * m * v * v) / 4
      return c.num(
        `Um cilindro maciço de ${m} kg rola sem escorregar a ${v} m/s. Qual é a sua energia cinética total? (J)`,
        energy,
        `Translação ½ m v² = ${dec((m * v * v) / 2)} J; rotação ½ (½ m R²)(v/R)² = ${dec((m * v * v) / 4)} J; total = ${dec(energy)} J.`,
        1e-9,
      )
    },
    (c) => {
      const pick = c.pick(ROLLERS)
      return c.ask(
        `Que fração da energia cinética de ${pick.name} que rola sem escorregar é de rotação?`,
        pick.share,
        ['2/7', '1/3', '1/2', '0'],
        `E_rot / E_c = k / (1 + k), com k = I / (m R²) = ${dec(pick.k)}: dá ${pick.share}.`,
      )
    },
    (c) => {
      const h = c.int(1, 20)
      const v = tenth(Math.sqrt(10 * h))
      return c.num(
        `Um anel fino parte do repouso e desce a rolar, sem escorregar, uma rampa de ${h} m de altura. Com que velocidade chega ao fundo? (g = 10 m/s², m/s, arredonda às décimas)`,
        v,
        `m g h = ½ m v² + ½ (m R²)(v/R)² = m v² ⇔ v = √(10 × ${h}) ≈ ${dec(v)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const h = c.int(1, 20)
      const v = tenth(Math.sqrt((4 * 10 * h) / 3))
      return c.num(
        `Um cilindro maciço parte do repouso e desce a rolar, sem escorregar, uma rampa de ${h} m de altura. Com que velocidade chega ao fundo? (g = 10 m/s², m/s, arredonda às décimas)`,
        v,
        `m g h = ¾ m v² ⇔ v = √(4 × 10 × ${h} ÷ 3) ≈ ${dec(v)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [first, second] = c.pick([
        [ROLLERS[0], ROLLERS[1]],
        [ROLLERS[0], ROLLERS[2]],
        [ROLLERS[1], ROLLERS[2]],
        [ROLLERS[2], ROLLERS[0]],
        [ROLLERS[1], ROLLERS[0]],
        [ROLLERS[2], ROLLERS[1]],
      ] as const)
      const winner = first.k < second.k ? first.name : second.name
      return c.ask(
        `Largam-se ao mesmo tempo, no cimo de uma rampa, ${first.name} e ${second.name}, de massas e raios diferentes. Ambos rolam sem escorregar. Qual chega primeiro ao fundo?`,
        winner,
        [first.name, second.name, 'chegam ao mesmo tempo'],
        'v = √(2 g h / (1 + I / (m R²))) não depende da massa nem do raio, só da forma: quem tem menor I / (m R²) gasta menos energia a rodar e chega primeiro.',
      )
    },
    (c) => {
      const v = c.int(2, 12)
      const h = tenth((7 * v * v) / 200)
      return c.num(
        `Uma bola maciça rola sem escorregar a ${v} m/s e começa a subir uma rampa. Até que altura sobe? (g = 10 m/s², m, arredonda às décimas)`,
        h,
        `E_c = 0,7 m v² = m g h ⇔ h = 0,7 × ${v * v} ÷ 10 ≈ ${dec(h)} m.`,
        0.051,
      )
    },
  ],
})
