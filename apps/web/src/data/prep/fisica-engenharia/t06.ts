import { dec } from '../kit'
import { vectorDiagram } from '../figures'
import { topic } from './topic'

// Topic 6: the components of a vector. Theme from OpenStax College Physics 2e (CC BY 4.0), section 3.3; written
// from scratch.

const ANGLES = [30, 45, 60] as const

const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180)
const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180)
/** To the tenth, as the answer is asked. */
const tenth = (value: number) => Math.round(value * 10) / 10

/** Perpendicular sides with a whole hypotenuse. */
const TRIPLES = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
] as const

const QUADRANTS = [
  { angle: 120, signs: 'Fx < 0 e Fy > 0' },
  { angle: 150, signs: 'Fx < 0 e Fy > 0' },
  { angle: 210, signs: 'Fx < 0 e Fy < 0' },
  { angle: 240, signs: 'Fx < 0 e Fy < 0' },
  { angle: 300, signs: 'Fx > 0 e Fy < 0' },
  { angle: 330, signs: 'Fx > 0 e Fy < 0' },
  { angle: 45, signs: 'Fx > 0 e Fy > 0' },
  { angle: 60, signs: 'Fx > 0 e Fy > 0' },
] as const

const SIGNS = ['Fx > 0 e Fy > 0', 'Fx < 0 e Fy > 0', 'Fx < 0 e Fy < 0', 'Fx > 0 e Fy < 0']

export default topic({
  id: 't06',
  intro: [
    'Qualquer vetor no plano é a soma de dois vetores perpendiculares, um sobre cada eixo: as suas componentes. Se F faz um ângulo θ com o eixo x, as componentes são Fx = F cos θ e Fy = F sen θ. Com o ângulo medido a partir do eixo x, o cosseno vai sempre com o x.',
    'O caminho inverso: das componentes tira-se o módulo, F = √(Fx² + Fy²), e o ângulo, tg θ = Fy / Fx. As componentes têm sinal: no 2.º quadrante Fx é negativa, no 3.º as duas são negativas e no 4.º só Fy é negativa.',
    'Aplicação clássica, o plano inclinado de ângulo θ: o peso P = m g decompõe-se em P sen θ, ao longo do plano e para baixo, e P cos θ, perpendicular ao plano. Valores úteis: sen 30° = cos 60° = 0,5; sen 60° = cos 30° ≈ 0,866; sen 45° = cos 45° ≈ 0,707.',
  ],
  rule: 'Fx = F cos θ · Fy = F sen θ (θ a partir do eixo x) · F = √(Fx² + Fy²) · tg θ = Fy/Fx · plano inclinado: P sen θ ao longo, P cos θ perpendicular.',
  extra: [
    vectorDiagram(
      'As componentes de uma força F a 30° do eixo x',
      'Uma força F a 30 graus acima do eixo x; a tracejado, a componente Fx sobre o eixo x e a componente Fy paralela ao eixo y, a fechar um retângulo.',
      [
        { x: 4, y: 0, label: 'Fx', tone: 'ink', dashed: true },
        { x: 0, y: 2.3, label: 'Fy', from: [4, 0], tone: 'ink', dashed: true },
        { x: 4, y: 2.3, label: 'F' },
      ],
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'F = 10 N a 30°: Fx = 10 × 0,866 ≈ 8,7 N e Fy = 10 × 0,5 = 5 N', note: 'Cosseno com o x.' },
        { text: 'Fx = 6 N e Fy = 8 N: F = √100 = 10 N', note: 'Pitágoras.' },
        { text: 'F = 20 N a 150°: Fx ≈ −17,3 N e Fy = 10 N', note: '2.º quadrante: Fx negativa.' },
        {
          text: 'm = 4 kg num plano de 30°: P sen 30° = 40 × 0,5 = 20 N',
          note: 'A parte do peso que o faz descer.',
        },
        {
          text: 'Fx = F sen θ com θ medido do eixo x?',
          note: 'Erro comum: com o ângulo a partir do x, o x leva cosseno.',
        },
      ],
    },
  ],
  points: [
    'Fx = F cos θ, Fy = F sen θ.',
    'F = √(Fx² + Fy²).',
    'O quadrante dá os sinais.',
    'Plano inclinado: P sen θ ao longo.',
  ],
  quiz: [
    {
      prompt: 'Com θ medido a partir do eixo x, Fx é…',
      options: ['F cos θ', 'F sen θ', 'F tg θ'],
      answer: 0,
    },
    { prompt: 'Fx = 3 N e Fy = 4 N. Quanto é F?', options: ['7 N', '5 N', '12 N'], answer: 1 },
    {
      prompt: 'Num plano inclinado, a parte do peso ao longo do plano é…',
      options: ['P cos θ', 'P', 'P sen θ'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [force, angle] = [c.int(2, 50), c.pick(ANGLES)]
      const answer = tenth(force * cos(angle))
      return c.num(
        `Uma força de ${force} N faz ${angle}° com o eixo x. Quanto vale Fx? (arredonda às décimas, N)`,
        answer,
        `Fx = ${force} × cos ${angle}° ≈ ${dec(answer)} N.`,
        0.051,
      )
    },
    (c) => {
      const [force, angle] = [c.int(2, 50), c.pick(ANGLES)]
      const answer = tenth(force * sin(angle))
      return c.num(
        `Uma força de ${force} N faz ${angle}° com o eixo x. Quanto vale Fy? (arredonda às décimas, N)`,
        answer,
        `Fy = ${force} × sen ${angle}° ≈ ${dec(answer)} N.`,
        0.051,
      )
    },
    (c) => {
      const [[a, b, r], k] = [c.pick(TRIPLES), c.int(1, 4)]
      return c.num(
        `Um vetor tem componentes Fx = ${a * k} N e Fy = ${b * k} N. Qual é o seu módulo? (N)`,
        r * k,
        `F = √(${a * k}² + ${b * k}²) = √${(r * k) ** 2} = ${r * k} N.`,
      )
    },
    (c) => {
      const [half, onX] = [c.int(2, 30), c.int(0, 1) === 1]
      const angle = onX ? 60 : 30
      return c.ask(
        `Uma força de ${2 * half} N tem ${onX ? 'Fx' : 'Fy'} = ${half} N. Que ângulo faz com o eixo x (no 1.º quadrante)?`,
        `${angle}°`,
        [`${onX ? 30 : 60}°`, '45°', '90°'],
        onX
          ? `cos θ = ${half}/${2 * half} = 0,5, logo θ = 60°.`
          : `sen θ = ${half}/${2 * half} = 0,5, logo θ = 30°.`,
      )
    },
    (c) => {
      const pick = c.pick(QUADRANTS)
      return c.ask(
        `Um vetor faz ${pick.angle}° com o eixo x (medido no sentido contrário ao dos ponteiros do relógio). Que sinais têm as componentes?`,
        pick.signs,
        SIGNS,
        `${pick.angle}° está no ${['1.º', '2.º', '3.º', '4.º'][Math.floor(pick.angle / 90)]} quadrante: ${pick.signs}.`,
      )
    },
    (c) => {
      const [speed, angle] = [c.int(5, 40), c.pick(ANGLES)]
      const answer = tenth(speed * cos(angle))
      return c.num(
        `Uma bola é chutada a ${speed} m/s, a ${angle}° com o chão. Qual é a componente horizontal da velocidade? (arredonda às décimas, m/s)`,
        answer,
        `vx = ${speed} × cos ${angle}° ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [mass, angle] = [c.int(2, 30), c.pick(ANGLES)]
      const answer = tenth(mass * 10 * sin(angle))
      return c.num(
        `Um caixote de ${mass} kg está num plano inclinado de ${angle}°. Qual é a componente do peso ao longo do plano? (g = 10 m/s², arredonda às décimas, N)`,
        answer,
        `P = ${mass * 10} N; ao longo do plano: ${mass * 10} × sen ${angle}° ≈ ${dec(answer)} N.`,
        0.051,
      )
    },
    (c) => {
      const [mass, angle] = [c.int(2, 30), c.pick(ANGLES)]
      const answer = tenth(mass * 10 * cos(angle))
      return c.num(
        `Um caixote de ${mass} kg está num plano inclinado de ${angle}°. Qual é a componente do peso perpendicular ao plano? (g = 10 m/s², arredonda às décimas, N)`,
        answer,
        `P = ${mass * 10} N; perpendicular ao plano: ${mass * 10} × cos ${angle}° ≈ ${dec(answer)} N.`,
        0.051,
      )
    },
    (c) => {
      const [component, onX] = [c.int(2, 40), c.int(0, 1) === 1]
      return c.num(
        onX
          ? `Uma força a 60° do eixo x tem Fx = ${component} N. Qual é o seu módulo? (N)`
          : `Uma força a 30° do eixo x tem Fy = ${component} N. Qual é o seu módulo? (N)`,
        2 * component,
        onX
          ? `Fx = F cos 60° = F × 0,5, logo F = ${component} ÷ 0,5 = ${2 * component} N.`
          : `Fy = F sen 30° = F × 0,5, logo F = ${component} ÷ 0,5 = ${2 * component} N.`,
      )
    },
  ],
})
