import { dec } from '../kit'
import { topic } from './topic'

// Topic 27: weight and mass (P = m g) on the Earth and elsewhere. Theme from OpenStax College Physics 2e
// (CC BY 4.0), section 4.4; written from scratch.

const ASTROS = [
  { name: 'na Lua', g: 1.6 },
  { name: 'em Marte', g: 3.7 },
  { name: 'em Júpiter', g: 25 },
] as const

const PLANET_G = [2, 4, 5, 8, 12, 15] as const

export default topic({
  id: 't27',
  intro: [
    'A massa (em kg) mede a quantidade de matéria e a inércia de um corpo; é a mesma em qualquer sítio. O peso é a força com que um astro atrai o corpo: P = m g, em newtons, vertical e para baixo. Na Terra, g ≈ 9,8 N/kg (10 nos exercícios), o mesmo número que a aceleração da queda livre.',
    'Noutros astros, a mesma massa tem outro peso: na Lua g ≈ 1,6 N/kg, em Marte ≈ 3,7 N/kg, em Júpiter ≈ 25 N/kg. Um astronauta de 80 kg pesa 800 N na Terra e 128 N na Lua, mas continua a ter 80 kg.',
    'Uma balança de casa mede a força com que a empurramos e mostra-a em "kg", a dividir por g. Na linguagem do dia a dia diz-se "peso 60 kg"; em Física, a massa é 60 kg e o peso é 600 N. Erro comum: dar o peso em quilogramas.',
  ],
  rule: 'P = m g (N), vertical e para baixo · g em N/kg: Terra 10, Lua 1,6, Marte 3,7, Júpiter 25 · a massa não muda de sítio para sítio · m = P / g.',
  extra: [
    {
      type: 'table',
      caption: 'Um astronauta de 80 kg',
      head: ['Astro', 'g (N/kg)', 'Peso (N)', 'Massa (kg)'],
      rows: [
        ['Terra', '10', '800', '80'],
        ['Lua', '1,6', '128', '80'],
        ['Marte', '3,7', '296', '80'],
        ['Júpiter', '25', '2000', '80'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'm = 60 kg na Terra: P = 60 × 10 = 600 N', note: 'P = m g.' },
        { text: 'P = 450 N na Terra: m = 45 kg', note: 'm = P / g.' },
        { text: 'Os mesmos 60 kg na Lua: P = 60 × 1,6 = 96 N', note: 'Outro g.' },
        { text: 'Na Lua, a massa continua a ser 60 kg', note: 'A massa não muda.' },
        { text: '"O peso dele é 70 kg"?', note: 'Erro comum: em Física, massa 70 kg e peso 700 N.' },
      ],
    },
  ],
  points: ['P = m g.', 'Peso em N, massa em kg.', 'g muda de astro para astro.', 'A massa não muda.'],
  quiz: [
    {
      prompt: 'Qual é o peso de um saco de 25 kg na Terra? (g = 10 N/kg)',
      options: ['250 N', '25 N', '2,5 N'],
      answer: 0,
    },
    {
      prompt: 'Um astronauta vai da Terra para a Lua. A sua massa…',
      options: ['diminui', 'não muda', 'aumenta'],
      answer: 1,
    },
    { prompt: 'O peso mede-se em…', options: ['quilogramas', 'metros', 'newtons'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const m = c.int(2, 120)
      return c.num(
        `Qual é o peso, na Terra, de um saco de cimento com ${m} kg? (g = 10 N/kg, N)`,
        10 * m,
        `P = m g = ${m} × 10 = ${10 * m} N.`,
      )
    },
    (c) => {
      const m = c.int(2, 120)
      return c.num(
        `Um corpo pesa ${10 * m} N na Terra. Qual é a massa? (g = 10 N/kg, kg)`,
        m,
        `m = P / g = ${10 * m} ÷ 10 = ${m} kg.`,
      )
    },
    (c) => {
      const [m, astro] = [c.int(5, 120), c.pick(ASTROS)]
      return c.num(
        `Quanto pesa ${astro.name} um robô de ${m} kg? (g = ${dec(astro.g)} N/kg, N)`,
        m * astro.g,
        `P = ${m} × ${dec(astro.g)} = ${dec(m * astro.g)} N.`,
        1e-9,
      )
    },
    (c) => {
      const [m, astro] = [c.int(40, 100), c.pick(ASTROS)]
      return c.num(
        `Uma astronauta pesa ${10 * m} N na Terra. Quanto pesa ${astro.name}? (g = 10 N/kg na Terra e ${dec(astro.g)} N/kg ${astro.name}, N)`,
        m * astro.g,
        `m = ${10 * m} ÷ 10 = ${m} kg; ${astro.name}: P = ${m} × ${dec(astro.g)} = ${dec(m * astro.g)} N.`,
        1e-9,
      )
    },
    (c) => {
      const [m, astro] = [c.int(40, 100), c.pick(ASTROS)]
      return c.ask(
        `Um astronauta tem ${m} kg na Terra. Qual é a sua massa ${astro.name}?`,
        `${m} kg`,
        [`${dec(m * astro.g)} kg`, `${10 * m} kg`, '0 kg'],
        'A massa é a quantidade de matéria: não muda de sítio para sítio. O que muda é o peso.',
      )
    },
    (c) => {
      const [g, m] = [c.pick(PLANET_G), c.int(2, 50)]
      return c.num(
        `Num planeta desconhecido, uma caixa de ${m} kg pesa ${g * m} N. Quanto vale g nesse planeta? (N/kg)`,
        g,
        `g = P / m = ${g * m} ÷ ${m} = ${g} N/kg.`,
      )
    },
    (c) => {
      const m = c.int(2, 15)
      return c.ask(
        'Em linguagem de Física, qual destas frases está certa? (g = 10 N/kg)',
        `A massa da mochila é ${m} kg e o peso é ${10 * m} N.`,
        [`O peso da mochila é ${m} kg.`, `A massa da mochila é ${10 * m} N.`, `O peso da mochila é ${m} N.`],
        `Massa em kg (${m} kg), peso em N: P = ${m} × 10 = ${10 * m} N.`,
      )
    },
    (c) => {
      const m = c.int(5, 80)
      return c.num(
        `Que força vertical é preciso fazer para levantar, a velocidade constante, uma caixa de ${m} kg? (g = 10 N/kg, N)`,
        10 * m,
        `Velocidade constante: resultante nula, a força iguala o peso, ${m} × 10 = ${10 * m} N.`,
      )
    },
    (c) => {
      const m = c.int(5, 100)
      return c.num(
        `Um robô pesa ${dec(m * 3.7)} N em Marte (g = 3,7 N/kg). Quanto pesa na Terra? (g = 10 N/kg, N)`,
        10 * m,
        `m = ${dec(m * 3.7)} ÷ 3,7 = ${m} kg; na Terra P = ${m} × 10 = ${10 * m} N.`,
      )
    },
  ],
})
