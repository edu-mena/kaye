import { dec } from '../kit'
import { topic } from './topic'

// Topic 8: absolute value and intervals. Theme from College Algebra 2e (CC BY 4.0), sections 1.1 and 2.7; written from
// scratch. Portuguese notation for open ends: ]a, b[.

/** x − a written the usual way: "x − 4", "x + 3". */
const minus = (a: number) => (a < 0 ? `x + ${-a}` : `x − ${a}`)
const open = (a: number, b: number) => `]${dec(a)}, ${dec(b)}[`
const closed = (a: number, b: number) => `[${dec(a)}, ${dec(b)}]`
const outside = (a: number, b: number, end: '[' | ']') =>
  `]−∞, ${dec(a)}${end === '[' ? ']' : '['} ∪ ${end}${dec(b)}, +∞[`

/** The four kinds of bounded interval and how many integers [a, b] of each holds. */
const KINDS = [
  { show: (a: number, b: number) => `[${dec(a)}, ${dec(b)}]`, count: (a: number, b: number) => b - a + 1 },
  { show: (a: number, b: number) => `[${dec(a)}, ${dec(b)}[`, count: (a: number, b: number) => b - a },
  { show: (a: number, b: number) => `]${dec(a)}, ${dec(b)}]`, count: (a: number, b: number) => b - a },
  { show: (a: number, b: number) => `]${dec(a)}, ${dec(b)}[`, count: (a: number, b: number) => b - a - 1 },
] as const

export default topic({
  id: 't08',
  intro: [
    'O valor absoluto (ou módulo) de um número, |x|, é a sua distância a zero na reta: |5| = 5 e |−5| = 5. Por isso nunca é negativo. Pela definição, |x| = x quando x ≥ 0 e |x| = −x quando x < 0. Mais geral: |x − a| é a distância entre x e a.',
    'Um intervalo é o conjunto dos números entre dois extremos. O parêntese reto virado para dentro inclui o extremo, virado para fora exclui: [2, 5] tem o 2 e o 5; ]2, 5[ não tem nenhum dos dois; ]2, 5] tem o 5 mas não o 2. O infinito nunca se inclui: ]−∞, 3].',
    'Juntando as duas ideias: |x − a| < r são os números a menos de r de a, ou seja, o intervalo ]a − r, a + r[. E |x − a| > r são os que estão mais longe, dos dois lados. É assim que se escrevem as tolerâncias numa peça de Engenharia: 50 mm ± 0,2 mm.',
  ],
  rule: '|x| = x se x ≥ 0, −x se x < 0 · |x − a| < r ⇔ a − r < x < a + r · |x − a| > r ⇔ x < a − r ou x > a + r · [ inclui o extremo, ] virado para fora exclui.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '|−7| + |3| = 7 + 3 = 10', note: 'O módulo é uma distância: nunca negativo.' },
        { text: '|x − 4| = 3 → x = 1 ou x = 7', note: 'Os dois pontos a 3 unidades de 4.' },
        { text: '|x − 2| < 5 → x ∈ ]−3, 7[', note: 'Os números a menos de 5 de 2.' },
        { text: '|x| ≥ 4 → x ∈ ]−∞, −4] ∪ [4, +∞[', note: 'Os dois lados, mais longe de zero.' },
        { text: '|x| = −2 não tem solução', note: 'Erro comum: esquecer que o módulo nunca é negativo.' },
      ],
    },
  ],
  points: [
    '|x| é a distância a zero; |x − a| é a distância entre x e a.',
    'O módulo nunca é negativo.',
    '|x − a| < r: um intervalo à volta de a. |x − a| > r: os dois lados de fora.',
    '[ inclui o extremo; ] virado para fora exclui; o ∞ nunca se inclui.',
  ],
  quiz: [
    { prompt: 'Quanto é |−9| − |4|?', options: ['−13', '5', '13'], answer: 1 },
    {
      prompt: 'Quais são as soluções de |x| = 6?',
      options: ['x = 6 ou x = −6', 'Só x = 6', 'Não tem'],
      answer: 0,
    },
    {
      prompt: 'O intervalo ]1, 4] contém…',
      options: ['o 1 e o 4', 'o 1, mas não o 4', 'o 4, mas não o 1'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, b] = [-c.int(2, 20), c.int(2, 20)]
      return c.num(
        `Calcula |${dec(a)}| − |${dec(b)}|.`,
        Math.abs(a) - Math.abs(b),
        `|${dec(a)}| = ${-a} e |${b}| = ${b}; ${-a} − ${b} = ${dec(-a - b)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(-15, 5), c.int(-5, 15)]
      return c.num(
        `Qual é a distância, na reta, entre ${dec(a)} e ${dec(b)}?`,
        Math.abs(a - b),
        `A distância é |${dec(a)} − (${dec(b)})| = ${Math.abs(a - b)}.`,
      )
    },
    (c) => {
      const [a, r] = [c.int(-9, 9) || 1, c.int(1, 9)]
      return c.ask(
        `Resolve |${minus(a)}| = ${r}.`,
        `x = ${dec(a - r)} ou x = ${dec(a + r)}`,
        [`x = ${dec(a + r)}`, `x = ${dec(-a - r)} ou x = ${dec(-a + r)}`, 'Não tem solução'],
        `Os dois números a ${r} unidades de ${dec(a)}: ${dec(a)} − ${r} e ${dec(a)} + ${r}.`,
      )
    },
    (c) => {
      const [a, r] = [c.int(-9, 9) || 2, c.int(1, 8)]
      return c.ask(
        `Que intervalo é |${minus(a)}| < ${r}?`,
        open(a - r, a + r),
        [closed(a - r, a + r), outside(a - r, a + r, ']'), open(-a - r, -a + r)],
        `Os números a menos de ${r} de ${dec(a)}: de ${dec(a - r)} a ${dec(a + r)}, sem os extremos (a desigualdade é estrita).`,
      )
    },
    (c) => {
      const r = c.int(1, 12)
      return c.ask(
        `Que conjunto é |x| ≥ ${r}?`,
        outside(-r, r, '['),
        [closed(-r, r), open(-r, r), outside(-r, r, ']')],
        `Os números a ${r} ou mais de zero, dos dois lados; o ≥ inclui o −${r} e o ${r}.`,
      )
    },
    (c) => {
      const kind = c.pick(KINDS)
      const a = c.int(-10, 5)
      const b = a + c.int(3, 12)
      return c.num(
        `Quantos números inteiros tem o intervalo ${kind.show(a, b)}?`,
        kind.count(a, b),
        `De ${dec(a)} a ${dec(b)} há ${b - a + 1} inteiros; tira os extremos que o intervalo exclui.`,
      )
    },
    (c) => {
      const a = c.int(-10, 0)
      const cc = a + c.int(1, 5)
      const b = cc + c.int(1, 5)
      const d = b + c.int(1, 5)
      return c.ask(
        `Quanto é [${dec(a)}, ${dec(b)}] ∩ [${dec(cc)}, ${dec(d)}]?`,
        closed(cc, b),
        [closed(a, d), open(cc, b), closed(a, cc)],
        `A interseção são os números que estão nos dois: de ${dec(cc)} a ${dec(b)}, com os extremos.`,
      )
    },
    (c) => {
      const a = c.int(-8, 4)
      const b = a + c.int(2, 8)
      const v = c.pick([a, b, a + 1, b + 1, a - 1] as const)
      const inside = v > a && v <= b
      return c.ask(
        `O número ${dec(v)} pertence ao intervalo ]${dec(a)}, ${dec(b)}]?`,
        inside ? 'Sim' : 'Não',
        [inside ? 'Não' : 'Sim'],
        `]${dec(a)}, ${dec(b)}] tem os números maiores que ${dec(a)} até ${dec(b)}, inclusive.`,
      )
    },
    (c) => {
      const [nominal, tol] = [c.int(20, 90), c.pick([0.1, 0.2, 0.5] as const)]
      return c.ask(
        `Uma peça deve medir ${nominal} mm com tolerância de ${dec(tol)} mm: |x − ${nominal}| ≤ ${dec(tol)}. Que medidas servem?`,
        closed(nominal - tol, nominal + tol),
        [
          open(nominal - tol, nominal + tol),
          closed(nominal, nominal + tol),
          closed(nominal - 2 * tol, nominal + 2 * tol),
        ],
        `As medidas a ${dec(tol)} mm ou menos de ${nominal}: de ${dec(nominal - tol)} a ${dec(nominal + tol)}, com os extremos (≤).`,
      )
    },
  ],
})
