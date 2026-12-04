import { dec, sup } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 55: Newton's law of universal gravitation, the inverse square and the surface gravity of planets. Theme
// from OpenStax College Physics 2e (CC BY 4.0), section 6.5; written from scratch. Masses and radii are rounded
// textbook values.

/** Mass M = mass × 10^massPower kg and radius R = radius × 10^radiusPower m. */
const BODIES = [
  { name: 'A Terra', mass: 5.97, massPower: 24, radius: 6.37, radiusPower: 6 },
  { name: 'A Lua', mass: 7.35, massPower: 22, radius: 1.74, radiusPower: 6 },
  { name: 'Marte', mass: 6.42, massPower: 23, radius: 3.39, radiusPower: 6 },
  { name: 'Vénus', mass: 4.87, massPower: 24, radius: 6.05, radiusPower: 6 },
] as const

const SURFACES = [
  { name: 'na Lua', g: 1.6 },
  { name: 'em Marte', g: 3.7 },
  { name: 'em Vénus', g: 8.9 },
] as const

const PAIRS = ['a Terra e uma maçã', 'a Terra e a Lua', 'o Sol e a Terra', 'a Terra e um satélite'] as const

const G = 6.67e-11

export default topic({
  id: 't55',
  intro: [
    'Dois corpos quaisquer atraem-se com uma força F = G m₁ m₂ / r², em que r é a distância entre os centros e G = 6,67 × 10⁻¹¹ N·m²/kg² é a constante da gravitação universal. G é tão pequena que a atração entre pessoas ou carros não se nota; só com massas do tamanho de planetas a força fica grande.',
    'A força é inversamente proporcional ao quadrado da distância: com r duas vezes maior, F fica 4 vezes menor; três vezes maior, 9 vezes menor. E as forças sobre os dois corpos são um par ação-reação: a maçã puxa a Terra com a mesma força com que a Terra puxa a maçã, só que a Terra quase não acelera.',
    'O peso é esta força: m g = G M m / R², logo à superfície de um astro de massa M e raio R, g = G M / R². A uma altura h, g′ = G M / (R + h)², ou seja g′ = g (R / (R + h))². Erro comum: medir r a partir da superfície; r é sempre entre os centros.',
  ],
  rule: 'F = G m₁ m₂ / r² · G = 6,67 × 10⁻¹¹ N·m²/kg² · r entre os centros · r × k ⇒ F ÷ k² · forças iguais e opostas · g = G M / R² · a uma altura h: g′ = g (R / (R + h))².',
  extra: [
    {
      type: 'diagram',
      caption: 'Dois corpos atraem-se com forças iguais e opostas',
      alt: 'Uma esfera grande, m1, à esquerda, e uma pequena, m2, à direita. Cada uma tem uma seta F a apontar para a outra, com o mesmo comprimento. Por baixo, a distância r vai do centro de uma ao centro da outra.',
      width: 260,
      height: 140,
      shapes: [
        { kind: 'circle', at: [60, 60], r: 30, filled: true },
        { kind: 'text', at: [60, 20], text: 'm₁' },
        { kind: 'line', from: [92, 60], to: [132, 60], arrow: true, tone: 'accent' },
        { kind: 'text', at: [112, 50], text: 'F', tone: 'accent' },
        { kind: 'circle', at: [210, 60], r: 12, filled: true, tone: 'alt' },
        { kind: 'text', at: [210, 38], text: 'm₂', tone: 'alt' },
        { kind: 'line', from: [196, 60], to: [156, 60], arrow: true, tone: 'accent' },
        { kind: 'text', at: [176, 50], text: 'F', tone: 'accent' },
        { kind: 'line', from: [60, 116], to: [210, 116], tone: 'faint' },
        { kind: 'line', from: [60, 108], to: [60, 124], tone: 'faint' },
        { kind: 'line', from: [210, 108], to: [210, 124], tone: 'faint' },
        { kind: 'text', at: [135, 134], text: 'r' },
      ],
    },
    {
      type: 'table',
      caption: 'O g à superfície (m/s²)',
      head: ['Astro', 'g'],
      rows: [
        ['Terra', '9,8'],
        ['Lua', '1,6'],
        ['Marte', '3,7'],
        ['Vénus', '8,9'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: 'Duas pessoas de 70 kg a 1 m: F = 6,67 × 10⁻¹¹ × 4900 ≈ 3,3 × 10⁻⁷ N',
          note: 'Não se sente.',
        },
        { text: 'A distância triplica: F fica 9 vezes menor', note: 'Inverso do quadrado.' },
        { text: 'A uma altura igual ao raio da Terra (r = 2R): g′ = 10 ÷ 4 = 2,5 m/s²', note: '(R / 2R)².' },
        { text: '60 kg em Marte: P = 60 × 3,7 = 222 N', note: 'A massa não muda; o peso sim.' },
        { text: 'r = altura acima do chão?', note: 'Erro comum: r é entre os centros.' },
      ],
    },
  ],
  points: ['F = G m₁ m₂ / r².', 'r × 2 ⇒ F ÷ 4.', 'Forças iguais e opostas.', 'g = G M / R².'],
  quiz: [
    {
      prompt: 'A atração gravítica entre dois corpos é proporcional…',
      options: ['ao produto das massas', 'à distância', 'à soma das massas'],
      answer: 0,
    },
    {
      prompt: 'A Terra puxa uma maçã com 1 N. Com que força a maçã puxa a Terra?',
      options: ['quase 0 N', '1 N', 'muito mais de 1 N'],
      answer: 1,
    },
    {
      prompt: 'Se a distância entre dois corpos fica 3 vezes maior, a força gravítica fica…',
      options: ['3 vezes menor', '6 vezes menor', '9 vezes menor'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const k = c.int(2, 6)
      return c.num(
        `A distância entre dois corpos fica ${k} vezes maior. Quantas vezes menor fica a força gravítica entre eles?`,
        k * k,
        `F ∝ 1 / r²: com r × ${k}, F ÷ ${k}² = ${k * k}.`,
      )
    },
    (c) => {
      const [force, a, b, k] = [c.int(1, 20) * 9, c.int(1, 3), c.int(1, 3), c.int(2, 3)]
      const answer = tenth((force * a * b) / (k * k))
      return c.num(
        `Dois corpos atraem-se com ${force} N. Uma massa fica ${a} vezes maior, a outra ${b} vezes maior, e a distância ${k} vezes maior. Qual é a nova força? (N, arredonda às décimas)`,
        answer,
        `F′ = ${force} × ${a} × ${b} ÷ ${k}² = ${force * a * b} ÷ ${k * k} ≈ ${dec(answer)} N.`,
        0.051,
      )
    },
    (c) => {
      const [a, b, d] = [c.int(1, 5), c.int(1, 5), c.int(1, 5)]
      const force = Math.round(((G * a * 1e7 * b * 1e7) / (d * 100) ** 2) * 100) / 100
      return c.num(
        `Dois petroleiros, de ${a} × 10⁷ kg e ${b} × 10⁷ kg, estão com os centros a ${d * 100} m um do outro. Com que força se atraem? (G = 6,67 × 10⁻¹¹ N·m²/kg², N, arredonda às centésimas)`,
        force,
        `F = 6,67 × 10⁻¹¹ × ${a * b} × 10¹⁴ ÷ (${d * d} × 10⁴) = 0,667 × ${a * b} ÷ ${d * d} ≈ ${dec(force)} N: quase nada.`,
        0.0051,
      )
    },
    (c) => {
      const n = c.int(1, 3)
      const g = tenth(10 / ((n + 1) * (n + 1)))
      return c.num(
        `A que valor desce g a uma altura h = ${n}R acima da superfície da Terra, sendo R o raio da Terra? (g = 10 m/s² à superfície, m/s², arredonda às décimas)`,
        g,
        `r = R + ${n}R = ${n + 1}R: g′ = 10 × (1 / ${n + 1})² = 10 ÷ ${(n + 1) * (n + 1)} ≈ ${dec(g)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const [m, place] = [c.int(40, 100), c.pick(SURFACES)]
      return c.num(
        `Um astronauta de ${m} kg (com o fato) está ${place.name}, onde g = ${dec(place.g)} m/s². Qual é o seu peso? (N)`,
        m * place.g,
        `P = m g = ${m} × ${dec(place.g)} = ${dec(m * place.g)} N; a massa continua a ser ${m} kg.`,
        1e-9,
      )
    },
    (c) => {
      const [mass, radius] = [c.pick([1, 2, 4, 8] as const), c.pick([1, 2] as const)]
      return c.num(
        `Um planeta tem massa M = ${mass} M_T e raio R = ${radius} R_T, sendo M_T e R_T a massa e o raio da Terra. Qual é o g à superfície dele? (g = 10 m/s² na Terra, m/s²)`,
        (10 * mass) / (radius * radius),
        `g = G M / R²: M × ${mass} e R² × ${radius * radius}, logo g = 10 × ${mass} ÷ ${radius * radius} = ${dec((10 * mass) / (radius * radius))} m/s².`,
        1e-9,
      )
    },
    (c) => {
      const pair = c.pick(PAIRS)
      return c.ask(
        `Compara as forças gravíticas entre ${pair}: a que o primeiro faz sobre o segundo e a que o segundo faz sobre o primeiro.`,
        'são iguais em módulo e opostas',
        ['a do corpo maior é maior', 'a do corpo menor é maior', 'só o maior puxa o menor'],
        'São um par ação-reação (3.ª lei): têm o mesmo módulo, G m₁ m₂ / r². O corpo menor acelera mais porque tem menos massa.',
      )
    },
    (c) => {
      const body = c.pick(BODIES)
      const value = (G * body.mass * 10 ** body.massPower) / (body.radius * 10 ** body.radiusPower) ** 2
      const g = tenth(value)
      return c.num(
        `${body.name} tem massa ${dec(body.mass)} × 10${sup(body.massPower)} kg e raio ${dec(body.radius)} × 10${sup(body.radiusPower)} m. Qual é o g à superfície? (G = 6,67 × 10⁻¹¹ N·m²/kg², m/s², arredonda às décimas)`,
        g,
        `g = G M / R² = 6,67 × 10⁻¹¹ × ${dec(body.mass)} × 10${sup(body.massPower)} ÷ (${dec(body.radius)} × 10${sup(body.radiusPower)})² ≈ ${dec(g)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const k = c.int(2, 5)
      return c.num(
        `A que altura acima da superfície, em raios da Terra, o peso de um corpo fica ${k * k} vezes menor?`,
        k - 1,
        `g′ = g (R / r)² = g ÷ ${k * k} ⇔ r = ${k}R; a altura é r − R = ${k - 1}R.`,
      )
    },
  ],
})
