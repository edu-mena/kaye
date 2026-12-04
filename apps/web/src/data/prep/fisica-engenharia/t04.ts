import { dec, sup } from '../kit'
import { topic } from './topic'

// Topic 4: dimensional analysis. Theme from OpenStax College Physics 2e (CC BY 4.0), section 1.2 and the
// "dimensional analysis" box; written from scratch.

/** The exponents of mass, length and time. */
type Dims = [m: number, l: number, t: number]

const QUANTITIES: { name: string; dims: Dims }[] = [
  { name: 'velocidade', dims: [0, 1, -1] },
  { name: 'aceleração', dims: [0, 1, -2] },
  { name: 'força', dims: [1, 1, -2] },
  { name: 'energia', dims: [1, 2, -2] },
  { name: 'potência', dims: [1, 2, -3] },
  { name: 'pressão', dims: [1, -1, -2] },
  { name: 'quantidade de movimento', dims: [1, 1, -1] },
  { name: 'massa volúmica', dims: [1, -3, 0] },
]

const BASES = ['M', 'L', 'T'] as const

/** m/s, m/s², m/s³… */
const perSecond = (power: number) => (power === 1 ? 'm/s' : `m/s${sup(power)}`)

/** [1, 2, −2] → "M L² T⁻²"; all zero → "adimensional". */
function dimension(dims: Dims): string {
  const parts = dims.flatMap((power, at) =>
    power === 0 ? [] : [`${BASES[at]}${power === 1 ? '' : sup(power)}`],
  )
  return parts.length ? parts.join(' ') : 'adimensional'
}

const combine = (a: Dims, b: Dims, sign: 1 | -1): Dims => [
  a[0] + sign * b[0],
  a[1] + sign * b[1],
  a[2] + sign * b[2],
]

const FORMULAS = [
  { formula: 'v = v₀ + a t', right: true },
  { formula: 'x = v t²', right: false },
  { formula: 'E = m v² / 2', right: true },
  { formula: 'F = m v', right: false },
  { formula: 'P = F v', right: true },
  { formula: 'x = x₀ + v₀ t + a t² / 2', right: true },
  { formula: 'v² = v₀² + 2 a t', right: false },
  { formula: 'p = F / A²', right: false },
] as const

const CONSTANTS = [
  { law: 'F = k x (mola: F força, x comprimento)', symbol: 'k', unit: 'N/m', wrong: ['N·m', 'N', 'm/N'] },
  {
    law: 'F = b v (resistência do ar: F força, v velocidade)',
    symbol: 'b',
    unit: 'kg/s',
    wrong: ['kg·s', 'N·s²', 'kg/m'],
  },
  { law: 'p = ρ g h (pressão de um líquido)', symbol: 'ρ', unit: 'kg/m³', wrong: ['kg/m²', 'N/m³', 'kg·m³'] },
  { law: 'E = h f (energia de um fotão, f em Hz = 1/s)', symbol: 'h', unit: 'J·s', wrong: ['J/s', 'W', 'J'] },
] as const

export default topic({
  id: 't04',
  intro: [
    'A dimensão de uma grandeza diz de que grandezas de base é feita, sem olhar para as unidades: massa M, comprimento L e tempo T. A velocidade é um comprimento a dividir por um tempo, [v] = L T⁻¹; a aceleração é L T⁻²; a força, massa vezes aceleração, é M L T⁻²; a energia, força vezes distância, é M L² T⁻².',
    'Uma equação física tem de ser homogénea: todos os termos somados ou igualados têm a mesma dimensão. Em v = v₀ + a t, a t é (L T⁻²)(T) = L T⁻¹, como v. Os números puros (2, π, ½) não têm dimensão, e o que está dentro de um seno ou de uma exponencial também não pode ter.',
    'A análise dimensional deteta erros (uma fórmula não homogénea está errada) e até encontra expoentes: se o período de um pêndulo for T = k lᵃ gᵇ, para dar um tempo tem de ser a = ½ e b = −½, ou seja, T = k √(l/g). O que ela não dá são os números sem dimensão, como o 2π.',
  ],
  rule: '[v] = L T⁻¹ · [a] = L T⁻² · [F] = M L T⁻² · [E] = M L² T⁻² · [P] = M L² T⁻³ · homogénea: todos os termos com a mesma dimensão · números e ângulos: adimensionais.',
  extra: [
    {
      type: 'table',
      caption: 'Dimensões das grandezas da Mecânica',
      head: ['Grandeza', 'Dimensão', 'Unidade SI'],
      rows: [
        ['velocidade', 'L T⁻¹', 'm/s'],
        ['aceleração', 'L T⁻²', 'm/s²'],
        ['força', 'M L T⁻²', 'N'],
        ['energia, trabalho', 'M L² T⁻²', 'J'],
        ['potência', 'M L² T⁻³', 'W'],
        ['pressão', 'M L⁻¹ T⁻²', 'Pa'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '[F d] = (M L T⁻²)(L) = M L² T⁻²', note: 'Força vezes distância é uma energia.' },
        { text: 'x = v t²: L ≠ (L T⁻¹)(T²) = L T', note: 'Não é homogénea, está errada.' },
        { text: 'F = k x → [k] = M T⁻², em N/m', note: 'A unidade de uma constante sai da lei.' },
        { text: 'T = k lᵃ gᵇ → a = ½, b = −½', note: 'Para L desaparecer e ficar T.' },
        {
          text: 'A fórmula é homogénea, logo está certa?',
          note: 'Erro comum: pode faltar um fator como 2π.',
        },
      ],
    },
  ],
  points: [
    'M, L e T.',
    '[F] = M L T⁻².',
    'Termos somados: a mesma dimensão.',
    'Números puros: sem dimensão.',
  ],
  quiz: [
    { prompt: 'Qual é a dimensão da aceleração?', options: ['L T⁻²', 'L T⁻¹', 'M L T⁻²'], answer: 0 },
    {
      prompt: 'Qual destas equações não é homogénea?',
      options: ['v = v₀ + a t', 'x = v t²', 'E = m v² / 2'],
      answer: 1,
    },
    { prompt: 'Que dimensão tem o número 2π?', options: ['L', 'T', 'nenhuma'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const right = c.pick(QUANTITIES)
      return c.ask(
        `Qual é a dimensão de ${right.name}?`,
        dimension(right.dims),
        QUANTITIES.filter((q) => q !== right).map((q) => dimension(q.dims)),
        `${right.name}: ${dimension(right.dims)}.`,
      )
    },
    (c) => {
      const pick = c.pick(FORMULAS)
      return c.ask(
        `A equação ${pick.formula} é dimensionalmente homogénea?`,
        pick.right ? 'Sim' : 'Não',
        [pick.right ? 'Não' : 'Sim'],
        pick.right
          ? 'Todos os termos têm a mesma dimensão.'
          : 'Os dois lados têm dimensões diferentes, por isso a equação está errada.',
      )
    },
    (c) => {
      // Q = k A tⁿ with A = L T^γ and Q = L T^β: n = β − γ.
      const [given, target] = [
        c.pick([
          { name: 'uma velocidade', symbol: 'v', gamma: -1 },
          { name: 'uma aceleração', symbol: 'a', gamma: -2 },
        ] as const),
        c.pick([
          { name: 'um comprimento', beta: 0 },
          { name: 'uma velocidade', beta: -1 },
          { name: 'uma aceleração', beta: -2 },
        ] as const),
      ]
      const n = target.beta - given.gamma
      return c.num(
        `Uma grandeza Q = k ${given.symbol} tⁿ (k sem dimensão, ${given.symbol} ${given.name}, t um tempo) é ${target.name}. Quanto vale n?`,
        n,
        `Q tem ${dimension([0, 1, target.beta])}; ${given.symbol} tⁿ tem ${dimension([0, 1, given.gamma])} × Tⁿ. Nos expoentes de T: ${dec(given.gamma)} + n = ${dec(target.beta)}, logo n = ${dec(n)}.`,
      )
    },
    (c) => {
      const right = c.pick(CONSTANTS)
      return c.ask(
        `Na lei ${right.law}, qual é a unidade SI de ${right.symbol}?`,
        right.unit,
        [...right.wrong],
        `Isola ${right.symbol} e substitui as unidades das outras grandezas: ${right.unit}.`,
      )
    },
    (c) => {
      const [a, b] = [c.pick(QUANTITIES), c.pick(QUANTITIES)]
      const product = combine(a.dims, b.dims, 1)
      return c.ask(
        `Qual é a dimensão do produto de ${a.name} por ${b.name}?`,
        dimension(product),
        [
          dimension(combine(a.dims, b.dims, -1)),
          dimension([product[0], product[1], product[2] + 1]),
          dimension([product[0], product[1] + 1, product[2]]),
        ],
        `Somam-se os expoentes: (${dimension(a.dims)}) × (${dimension(b.dims)}) = ${dimension(product)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.pick(QUANTITIES), c.pick(QUANTITIES)]
      const quotient = combine(a.dims, b.dims, -1)
      return c.ask(
        `Qual é a dimensão de ${a.name} a dividir por ${b.name}?`,
        dimension(quotient),
        [
          dimension(combine(a.dims, b.dims, 1)),
          dimension([quotient[0], quotient[1], quotient[2] - 1]),
          dimension([quotient[0] + 1, quotient[1], quotient[2]]),
        ],
        `Subtraem-se os expoentes: (${dimension(a.dims)}) ÷ (${dimension(b.dims)}) = ${dimension(quotient)}.`,
      )
    },
    (c) => {
      const pendulum = c.int(0, 1) === 1
      return pendulum
        ? c.ask(
            'Com l um comprimento e g uma aceleração, qual destas expressões tem a dimensão de um tempo?',
            '√(l/g)',
            ['√(g/l)', 'l g', 'l/g'],
            'l/g tem L ÷ (L T⁻²) = T²; a raiz dá T.',
          )
        : c.ask(
            'Com g uma aceleração e h uma altura, qual destas expressões tem a dimensão de uma velocidade?',
            '√(g h)',
            ['√(g/h)', 'g h', 'g/h'],
            'g h tem (L T⁻²)(L) = L² T⁻²; a raiz dá L T⁻¹.',
          )
    },
    (c) => {
      const power = c.int(1, 3)
      return c.ask(
        `Em x = A + B t${power === 1 ? '' : sup(power)}, com x em metros e t em segundos, qual é a unidade de B?`,
        perSecond(power),
        [`m·s${power === 1 ? '' : sup(power)}`, perSecond(power + 1), 'm'],
        `B t${power === 1 ? '' : sup(power)} tem de ser um comprimento: B = m ÷ s${power === 1 ? '' : sup(power)} = ${perSecond(power)}.`,
      )
    },
    (c) => {
      const [quantity, base] = [c.pick(QUANTITIES), c.int(0, 2)]
      return c.num(
        `Qual é o expoente de ${BASES[base]} na dimensão de ${quantity.name}?`,
        quantity.dims[base],
        `${quantity.name}: ${dimension(quantity.dims)}, onde ${BASES[base]} tem o expoente ${dec(quantity.dims[base])}.`,
      )
    },
  ],
})
