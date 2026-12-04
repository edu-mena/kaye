import { dec, trig, type Trig } from '../kit'
import { topic } from './topic'

// Topic 42: the special angles 30°, 45° and 60°. Theme from OpenStax Algebra and Trigonometry 2e (CC BY 4.0), section
// 7.2; written from scratch.

const ANGLES = [30, 45, 60] as const
const FNS: readonly Trig[] = ['sen', 'cos', 'tg']

/** Terms with a rational value, to combine. */
const TERMS = [
  ['sen 30°', 0.5],
  ['cos 60°', 0.5],
  ['tg 45°', 1],
  ['sen² 45°', 0.5],
  ['cos² 30°', 0.75],
  ['tg² 60°', 3],
  ['sen² 60°', 0.75],
  ['cos 0°', 1],
  ['sen 90°', 1],
  ['tg² 30°', 1 / 3],
] as const

export default topic({
  id: 't42',
  intro: [
    'Três ângulos aparecem em quase todos os exames: 30°, 45° e 60°. Os seus senos, cossenos e tangentes têm valores exatos, que vêm de dois triângulos. Metade de um quadrado de lado 1 dá o triângulo de 45°, com hipotenusa √2. Metade de um triângulo equilátero de lado 2 dá o de 30° e 60°, com catetos 1 e √3.',
    'Os senos de 30°, 45° e 60° são 1/2, √2/2 e √3/2 (o numerador vai "√1, √2, √3"); os cossenos são os mesmos pela ordem inversa. As tangentes são √3/3, 1 e √3. Num exame sem calculadora, estes valores têm de sair de cabeça.',
    'Repara que sen α = cos(90° − α): o seno de um ângulo é o cosseno do complementar. Por isso sen 30° = cos 60° e sen 60° = cos 30°.',
  ],
  rule: 'sen: 30° → 1/2, 45° → √2/2, 60° → √3/2 · cos: 30° → √3/2, 45° → √2/2, 60° → 1/2 · tg: 30° → √3/3, 45° → 1, 60° → √3 · sen α = cos(90° − α).',
  extra: [
    {
      type: 'table',
      caption: 'Valores exatos',
      head: ['', '30°', '45°', '60°'],
      rows: [
        ['sen', '1/2', '√2/2', '√3/2'],
        ['cos', '√3/2', '√2/2', '1/2'],
        ['tg', '√3/3', '1', '√3'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'sen 30° + cos 60° = 1/2 + 1/2 = 1', note: 'Valores exatos.' },
        { text: 'Hipotenusa 8, ângulo 30°: cateto oposto 4, adjacente 4√3', note: 'O triângulo 30-60-90.' },
        { text: 'Quadrado de lado 5: diagonal 5√2', note: 'O triângulo 45-45-90.' },
        { text: 'sen 60° = 2 × sen 30°?', note: 'Erro comum: os senos não são proporcionais aos ângulos.' },
      ],
    },
  ],
  points: [
    'sen: 1/2, √2/2, √3/2; cos: ao contrário.',
    'tg: √3/3, 1, √3.',
    'sen α = cos(90° − α).',
    '30-60-90: lados 1, √3, 2. 45-45-90: lados 1, 1, √2.',
  ],
  quiz: [
    { prompt: 'Quanto é sen 30°?', options: ['1/2', '√3/2', '√2/2'], answer: 0 },
    { prompt: 'Quanto é tg 45°?', options: ['0', '1', '√3'], answer: 1 },
    { prompt: 'Quanto é cos 60°?', options: ['√3/2', '√2/2', '1/2'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [angle, fn] = [c.pick(ANGLES), c.pick(FNS)]
      const right = trig(fn, angle)
      const pool = [...new Set(ANGLES.flatMap((other) => FNS.map((g) => trig(g, other))))].filter(
        (option) => option !== right,
      )
      const start = c.int(0, pool.length - 1)
      return c.ask(
        `Quanto é ${fn} ${angle}°?`,
        right,
        [0, 1, 2].map((step) => pool[(start + step) % pool.length] ?? '0'),
        `Da tabela: ${fn} ${angle}° = ${trig(fn, angle)}.`,
      )
    },
    (c) => {
      const first = c.int(0, TERMS.length - 1)
      const second = (first + c.int(1, TERMS.length - 1)) % TERMS.length
      const [[a, x], [b, y]] = [TERMS[first] ?? TERMS[0], TERMS[second] ?? TERMS[1]]
      const product = c.int(0, 1) === 1
      return c.num(
        `Calcula ${a} ${product ? '×' : '+'} ${b}.`,
        product ? x * y : x + y,
        `${a} = ${dec(Math.round(x * 1e4) / 1e4)} e ${b} = ${dec(Math.round(y * 1e4) / 1e4)}.`,
        0.001,
      )
    },
    (c) => {
      const k = c.int(1, 9)
      return c.ask(
        `Num triângulo retângulo, a hipotenusa mede ${2 * k} e um ângulo mede 30°. Quanto mede o cateto adjacente a esse ângulo?`,
        `${k === 1 ? '' : k}√3`,
        [String(k), `${2 * k}√3`, `${k === 1 ? '' : k}√2`],
        `cos 30° = √3/2: ${2 * k} × √3/2 = ${k === 1 ? '' : k}√3.`,
      )
    },
    (c) => {
      const k = c.int(2, 12)
      return c.ask(
        `Um quadrado tem lado ${k}. Quanto mede a diagonal?`,
        `${k}√2`,
        [String(2 * k), `${k}√3`, String(k * k)],
        `A diagonal faz 45° com o lado: lado × √2 = ${k}√2.`,
      )
    },
    (c) => {
      const [angle, fn] = [c.pick(ANGLES), c.pick(['sen', 'cos'] as const)]
      return c.ask(
        `Um ângulo agudo α tem ${fn} α = ${trig(fn, angle)}. Quanto mede α?`,
        `${angle}°`,
        ['30°', '45°', '60°', '90°'].filter((option) => option !== `${angle}°`),
        `Da tabela, ${fn} ${angle}° = ${trig(fn, angle)}.`,
      )
    },
    (c) => {
      const angle = c.int(5, 85)
      return c.num(
        `sen ${angle}° = cos x°, com x entre 0 e 90. Quanto é x?`,
        90 - angle,
        `sen α = cos(90° − α): x = 90 − ${angle} = ${90 - angle}.`,
      )
    },
    (c) => {
      const length = 2 * c.int(1, 15)
      return c.num(
        `Uma rampa de ${length} m de comprimento faz 30° com o chão. A que altura sobe?`,
        length / 2,
        `altura = ${length} × sen 30° = ${length} × 1/2 = ${length / 2} m.`,
      )
    },
    (c) => {
      const angle = c.int(10, 80)
      return c.num(
        `Quanto é tg ${angle}° × tg ${90 - angle}°?`,
        1,
        `tg(90° − α) = 1/tg α, por isso o produto é sempre 1.`,
        0.001,
      )
    },
    (c) => {
      const k = c.int(1, 9)
      return c.ask(
        `Um triângulo equilátero tem lado ${2 * k}. Quanto mede a altura?`,
        `${k === 1 ? '' : k}√3`,
        [`${2 * k}√3`, String(k), `${k === 1 ? '' : k}√2`],
        `A altura é ${2 * k} × sen 60° = ${2 * k} × √3/2 = ${k === 1 ? '' : k}√3.`,
      )
    },
  ],
})
