import { dec, sup, thousands } from '../kit'
import { topic } from './topic'

// Topic 1: physical quantities and the SI units. Theme from OpenStax College Physics 2e (CC BY 4.0), section 1.2;
// written from scratch.

const PREFIXES = [
  { symbol: 'G', name: 'giga', power: 9 },
  { symbol: 'M', name: 'mega', power: 6 },
  { symbol: 'k', name: 'quilo', power: 3 },
  { symbol: 'c', name: 'centi', power: -2 },
  { symbol: 'm', name: 'mili', power: -3 },
  { symbol: 'µ', name: 'micro', power: -6 },
  { symbol: 'n', name: 'nano', power: -9 },
] as const

const UNITS = [
  { quantity: 'comprimento', unit: 'metro (m)' },
  { quantity: 'massa', unit: 'quilograma (kg)' },
  { quantity: 'tempo', unit: 'segundo (s)' },
  { quantity: 'corrente elétrica', unit: 'ampere (A)' },
  { quantity: 'temperatura', unit: 'kelvin (K)' },
  { quantity: 'força', unit: 'newton (N)' },
  { quantity: 'energia', unit: 'joule (J)' },
  { quantity: 'potência', unit: 'watt (W)' },
  { quantity: 'pressão', unit: 'pascal (Pa)' },
] as const

const DERIVED = [
  { unit: 'newton (N)', base: 'kg·m/s²' },
  { unit: 'joule (J)', base: 'kg·m²/s²' },
  { unit: 'watt (W)', base: 'kg·m²/s³' },
  { unit: 'pascal (Pa)', base: 'kg/(m·s²)' },
] as const

const BASE = ['comprimento', 'massa', 'tempo', 'temperatura', 'corrente elétrica'] as const
const NOT_BASE = ['velocidade', 'força', 'energia', 'área', 'pressão', 'aceleração'] as const

/** value × 10^power, exact for the powers used here (dividing for the negative ones). */
const scaled = (value: number, power: number) => (power >= 0 ? value * 10 ** power : value / 10 ** -power)

export default topic({
  id: 't01',
  intro: [
    'Uma grandeza física é tudo o que se pode medir, e uma medida é sempre um número com uma unidade: 3 m, 2,5 kg, 40 s. Sem a unidade o número não diz nada. O Sistema Internacional (SI) fixa sete unidades de base: metro (m, comprimento), quilograma (kg, massa), segundo (s, tempo), ampere (A, corrente), kelvin (K, temperatura), mole (mol, quantidade de matéria) e candela (cd, intensidade luminosa).',
    'As outras unidades são derivadas, feitas a partir destas: velocidade em m/s, aceleração em m/s², força em newton (1 N = 1 kg·m/s²), energia em joule (1 J = 1 N·m), potência em watt (1 W = 1 J/s) e pressão em pascal (1 Pa = 1 N/m²).',
    'Os prefixos escrevem múltiplos e submúltiplos: giga (G) 10⁹, mega (M) 10⁶, quilo (k) 10³, centi (c) 10⁻², mili (m) 10⁻³, micro (µ) 10⁻⁶ e nano (n) 10⁻⁹. Cuidado: a unidade de base da massa é o quilograma, não o grama; e o símbolo de quilo é k minúsculo (km, não Km).',
  ],
  rule: 'Medida = número × unidade · SI de base: m, kg, s, A, K, mol, cd · N = kg·m/s², J = N·m, W = J/s, Pa = N/m² · k = 10³, M = 10⁶, c = 10⁻², m = 10⁻³, µ = 10⁻⁶.',
  extra: [
    {
      type: 'table',
      caption: 'Os prefixos mais usados',
      head: ['Prefixo', 'Símbolo', 'Fator'],
      rows: PREFIXES.map((prefix) => [prefix.name, prefix.symbol, `10${sup(prefix.power)}`]),
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '3,5 km = 3,5 × 10³ m = 3 500 m', note: 'Quilo é 10³.' },
        { text: '250 mg = 250 × 10⁻³ g = 0,25 g', note: 'Mili é 10⁻³.' },
        { text: '1 N = 1 kg·m/s²', note: 'A força em unidades de base.' },
        { text: '2,4 t = 2 400 kg', note: 'Uma tonelada são 1 000 kg.' },
        { text: '5 Km, 5 kms, 5 K.m.', note: 'Erro comum: escreve-se 5 km, sem plural nem maiúscula.' },
      ],
    },
  ],
  points: [
    'Um número sem unidade não é uma medida.',
    'Massa: quilograma, não grama.',
    'k = 10³, m = 10⁻³, µ = 10⁻⁶.',
    'N = kg·m/s².',
  ],
  quiz: [
    {
      prompt: 'Qual é a unidade SI de base da massa?',
      options: ['o quilograma', 'o grama', 'o newton'],
      answer: 0,
    },
    { prompt: 'Quanto vale o prefixo mili?', options: ['10³', '10⁻³', '10⁻⁶'], answer: 1 },
    { prompt: 'A que é igual 1 N?', options: ['1 kg·m/s', '1 J/s', '1 kg·m/s²'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const right = c.pick(UNITS)
      return c.ask(
        `Qual é a unidade SI de ${right.quantity}?`,
        right.unit,
        UNITS.filter((unit) => unit !== right).map((unit) => unit.unit),
        `A ${right.quantity} mede-se em ${right.unit}.`,
      )
    },
    (c) => {
      const right = c.pick(PREFIXES)
      return c.ask(
        `Quanto vale o prefixo ${right.name} (${right.symbol})?`,
        `10${sup(right.power)}`,
        PREFIXES.filter((prefix) => prefix !== right).map((prefix) => `10${sup(prefix.power)}`),
        `${right.name} = 10${sup(right.power)}.`,
      )
    },
    (c) => {
      const [prefix, value] = [c.pick(PREFIXES.filter((p) => Math.abs(p.power) <= 3)), c.int(2, 950)]
      const answer = scaled(value, prefix.power)
      return c.num(
        `Quanto é ${value} ${prefix.symbol}m em metros?`,
        answer,
        `${prefix.symbol} = 10${sup(prefix.power)}: ${value} × 10${sup(prefix.power)} m = ${dec(answer)} m.`,
        1e-9,
      )
    },
    (c) => {
      const right = c.pick(DERIVED)
      return c.ask(
        `Como se escreve o ${right.unit} em unidades SI de base?`,
        right.base,
        [...DERIVED.filter((unit) => unit !== right).map((unit) => unit.base), 'kg·m/s'],
        `${right.unit}: ${right.base}.`,
      )
    },
    (c) => {
      const right = c.pick(BASE)
      return c.ask(
        'Qual destas é uma grandeza de base do SI?',
        right,
        [c.pick(NOT_BASE.slice(0, 3)), c.pick(NOT_BASE.slice(3))],
        `${right} é uma das sete grandezas de base; as outras desta lista são derivadas.`,
      )
    },
    (c) => {
      const value = c.int(12, 950) * 10
      return c.num(
        `Um motor exerce uma força de ${thousands(value)} N. Quanto é isso em kN?`,
        value / 1000,
        `1 kN = 1 000 N: ${thousands(value)} ÷ 1 000 = ${dec(value / 1000)} kN.`,
        1e-9,
      )
    },
    (c) => {
      const tenths = c.int(5, 120)
      const answer = tenths * 100
      return c.num(
        `A densidade de um material é ${dec(tenths / 10)} g/cm³. Quanto é em kg/m³?`,
        answer,
        `1 g/cm³ = 1 000 kg/m³ (10⁻³ kg em 10⁻⁶ m³): ${dec(tenths / 10)} × 1 000 = ${thousands(answer)} kg/m³.`,
      )
    },
    (c) => {
      const value = c.int(2, 90)
      return c.ask(
        'Qual destas medidas está bem escrita?',
        `${value} km`,
        [`${value} Km`, `${value} kms`, `${value} KM`],
        'O símbolo de quilo é k minúsculo e os símbolos não têm plural.',
      )
    },
    (c) => {
      const tenths = c.int(11, 400)
      return c.num(
        `Um camião transporta ${dec(tenths / 10)} t de cimento. Quantos quilogramas são?`,
        tenths * 100,
        `1 t = 1 000 kg: ${dec(tenths / 10)} × 1 000 = ${thousands(tenths * 100)} kg.`,
      )
    },
  ],
})
