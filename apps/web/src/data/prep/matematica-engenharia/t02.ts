import { dec, frac } from '../kit'
import { topic } from './topic'

// Topic 2: fractions. Theme from OpenStax Prealgebra 2e (CC BY 4.0), chapter 4; written from scratch.

/** Proper fractions already in lowest terms, to build the variants. */
const PAIRS = [
  [1, 2],
  [1, 3],
  [2, 3],
  [1, 4],
  [3, 4],
  [2, 5],
  [3, 5],
  [4, 5],
  [5, 6],
  [3, 7],
  [5, 8],
] as const

export default topic({
  id: 't02',
  intro: [
    'Uma fração a/b é a divisão de a por b: o numerador (a) diz quantas partes se tomam e o denominador (b) em quantas partes se dividiu o todo. O denominador nunca é zero.',
    'Simplificar é dividir o numerador e o denominador pelo mesmo número; a fração fica igual. Para somar ou subtrair, os denominadores têm de ser iguais: se não forem, reduz-se ao mesmo denominador (o mínimo múltiplo comum). Para multiplicar, multiplicam-se os numeradores e os denominadores. Para dividir, multiplica-se pelo inverso da segunda fração.',
  ],
  rule: 'a/b + c/d = (ad + cb)/bd · a/b × c/d = ac/bd · a/b ÷ c/d = a/b × d/c. No fim, simplifica.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '12/18 = 2/3', note: 'Dividir os dois termos por 6.' },
        { text: '1/4 + 2/3 = 3/12 + 8/12 = 11/12', note: 'O mesmo denominador antes de somar.' },
        { text: '2/3 × 9/4 = 18/12 = 3/2', note: 'Numerador com numerador, denominador com denominador.' },
        { text: '3/5 ÷ 9/10 = 3/5 × 10/9 = 30/45 = 2/3', note: 'Dividir é multiplicar pelo inverso.' },
        { text: '1/2 + 1/3 ≠ 2/5', note: 'Erro comum: somar numeradores e denominadores.' },
      ],
    },
  ],
  points: [
    'Simplificar não muda o valor da fração.',
    'Somar e subtrair: primeiro o mesmo denominador.',
    'Multiplicar: em linha. Dividir: pelo inverso.',
    'Nunca se somam os denominadores.',
  ],
  quiz: [
    { prompt: 'Quanto é 1/2 + 1/4?', options: ['2/6', '3/4', '1/8'], answer: 1 },
    { prompt: 'Qual é a forma simplificada de 15/25?', options: ['3/5', '5/3', '1/5'], answer: 0 },
    { prompt: 'Quanto é 2/3 ÷ 1/3?', options: ['2/9', '1/2', '2'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [p, q] = c.pick(PAIRS)
      const g = c.int(2, 7)
      return c.ask(
        `Simplifica ${p * g}/${q * g}.`,
        `${p}/${q}`,
        [`${p}/${q * g}`, `${p * g}/${q}`, `${q}/${p}`],
        `Divide os dois termos por ${g}.`,
      )
    },
    (c) => {
      const d = c.int(5, 12)
      const [a, b] = [c.int(1, d - 2), c.int(1, d - 2)]
      return c.ask(
        `Quanto é ${a}/${d} + ${b}/${d}?`,
        frac(a + b, d),
        [frac(a + b, 2 * d), frac(a * b, d), frac(a + b + 1, d)],
        `Com o mesmo denominador, somam-se os numeradores: (${a} + ${b})/${d}, e simplifica-se.`,
      )
    },
    (c) => {
      const [a, b] = c.pick(PAIRS)
      const [x, y] = c.pick(PAIRS.filter(([, den]) => den !== b))
      return c.ask(
        `Quanto é ${a}/${b} + ${x}/${y}?`,
        frac(a * y + x * b, b * y),
        [frac(a + x, b + y), frac(a * x, b * y), frac(a * y + x * b + 1, b * y)],
        `Mesmo denominador: (${a}×${y} + ${x}×${b})/(${b}×${y}) = ${a * y + x * b}/${b * y}, e simplifica-se.`,
      )
    },
    (c) => {
      const [a, b] = c.pick(PAIRS)
      const [x, y] = c.pick(PAIRS.filter(([num, den]) => num * b !== a * den))
      return c.ask(
        `Quanto é ${a}/${b} − ${x}/${y}?`,
        frac(a * y - x * b, b * y),
        [frac(a - x, b - y || 1), frac(x * b - a * y, b * y), frac(a * y - x * b + 1, b * y)],
        `Mesmo denominador: (${a}×${y} − ${x}×${b})/(${b}×${y}) = ${a * y - x * b}/${b * y}, e simplifica-se.`,
      )
    },
    (c) => {
      const [a, b] = c.pick(PAIRS)
      const [x, y] = c.pick(PAIRS)
      return c.ask(
        `Quanto é ${a}/${b} × ${x}/${y}?`,
        frac(a * x, b * y),
        [frac(a * y, b * x), frac(a + x, b + y), frac(a * x + 1, b * y)],
        `Numeradores e denominadores em linha: ${a * x}/${b * y}, e simplifica-se.`,
      )
    },
    (c) => {
      const [a, b] = c.pick(PAIRS)
      const [x, y] = c.pick(PAIRS)
      return c.ask(
        `Quanto é ${a}/${b} ÷ ${x}/${y}?`,
        frac(a * y, b * x),
        [frac(a * x, b * y), frac(b * x, a * y), frac(a * y + 1, b * x)],
        `Multiplica pelo inverso: ${a}/${b} × ${y}/${x} = ${a * y}/${b * x}, e simplifica-se.`,
      )
    },
    (c) => {
      const [p, q] = c.pick(PAIRS)
      const total = q * c.int(4, 30)
      return c.num(
        `Quanto é ${p}/${q} de ${total}?`,
        (total / q) * p,
        `${total} ÷ ${q} = ${total / q}, vezes ${p}.`,
      )
    },
    (c) => {
      const [p, q] = c.pick(PAIRS.filter(([, den]) => [2, 4, 5, 8].includes(den)))
      return c.num(
        `Escreve ${p}/${q} em número decimal (com vírgula).`,
        p / q,
        `${p} ÷ ${q} = ${dec(p / q)}.`,
        0.0001,
      )
    },
    (c) => {
      const [a, b] = c.pick(PAIRS)
      const [x, y] = c.pick(PAIRS.filter(([num, den]) => num * b !== a * den))
      const first = a * y > x * b
      return c.ask(
        `Qual é a maior: ${a}/${b} ou ${x}/${y}?`,
        first ? `${a}/${b}` : `${x}/${y}`,
        [first ? `${x}/${y}` : `${a}/${b}`, 'São iguais'],
        `Compara com o mesmo denominador: ${a * y}/${b * y} e ${x * b}/${b * y}.`,
      )
    },
  ],
})
