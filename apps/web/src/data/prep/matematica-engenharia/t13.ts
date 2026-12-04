import { dec, gcd, poly } from '../kit'
import { topic } from './topic'

// Topic 13: equations with denominators. Theme from College Algebra 2e (CC BY 4.0), section 2.2; written from scratch.

const PAIRS = [
  [2, 3],
  [3, 4],
  [2, 5],
  [4, 6],
  [3, 6],
  [2, 4],
  [4, 5],
] as const

/** Two taps (or machines): hours of each one alone and the hours together, 1/a + 1/b = 1/t. */
const TOGETHER = [
  [3, 6, 2],
  [4, 12, 3],
  [6, 12, 4],
  [2, 6, 1.5],
  [10, 15, 6],
  [12, 24, 8],
  [20, 30, 12],
  [6, 6, 3],
] as const

export default topic({
  id: 't13',
  intro: [
    'Quando uma equação tem frações, o primeiro passo é tirar os denominadores: multiplicam-se os dois membros pelo mínimo múltiplo comum (m.m.c.) dos denominadores. A equação fica equivalente e sem frações, e resolve-se como antes.',
    'O m.m.c. multiplica TODOS os termos, também os que não têm denominador: em x/4 + 1 = x/6, multiplicar por 12 dá 3x + 12 = 2x, e não 3x + 1 = 2x.',
    'Quando o numerador tem mais de um termo, põe-no entre parênteses antes de multiplicar, sobretudo se tiver um menos à frente: −(x − 4)/3, multiplicado por 6, dá −2(x − 4) = −2x + 8. É aqui que se perdem mais sinais.',
  ],
  rule: 'Multiplica todos os termos pelo m.m.c. dos denominadores · numerador com soma vai entre parênteses · um menos antes da fração troca todos os sinais do numerador.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'x/3 + 2 = 6 ⇔ x + 6 = 18 ⇔ x = 12', note: 'Multiplicar tudo por 3.' },
        { text: 'x/2 + x/3 = 10 ⇔ 3x + 2x = 60 ⇔ x = 12', note: 'O m.m.c. de 2 e 3 é 6.' },
        { text: '(x + 1)/2 = (x − 1)/3 ⇔ 3x + 3 = 2x − 2 ⇔ x = −5', note: 'Multiplicar em cruz é o mesmo.' },
        { text: 'x/2 − (x − 4)/3 = 2 ⇔ 3x − 2x + 8 = 12 ⇔ x = 4', note: 'O menos troca o sinal do −4.' },
        {
          text: 'x/4 + 1 = x/6 ⇔ 3x + 1 = 2x?',
          note: 'Erro comum: não multiplicar o 1 pelo m.m.c. (fica 12).',
        },
      ],
    },
  ],
  points: [
    'Multiplica todos os termos pelo m.m.c., também os que não têm denominador.',
    'Numerador com soma: entre parênteses.',
    'Um menos antes da fração troca os sinais do numerador todo.',
    'Depois de tirar os denominadores, é uma equação do 1.º grau.',
  ],
  quiz: [
    { prompt: 'Resolve x/3 = 4.', options: ['x = 12', 'x = 4/3', 'x = 7'], answer: 0 },
    { prompt: 'Resolve x/2 + x/2 = 6.', options: ['x = 3', 'x = 6', 'x = 12'], answer: 1 },
    {
      prompt: 'O m.m.c. de 4 e 6, para tirar os denominadores de x/4 + 1 = x/6, é…',
      options: ['24', '10', '12'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, j, b] = [c.int(2, 9), c.int(-5, 10), c.int(1, 9)]
      return c.num(
        `Resolve x/${a} + ${b} = ${dec(j + b)}.`,
        a * j,
        `x/${a} = ${dec(j)}, logo x = ${dec(j)} × ${a} = ${dec(a * j)}.`,
      )
    },
    (c) => {
      const [[a, b], j] = [c.pick(PAIRS), c.int(1, 6)]
      const lcm = (a * b) / gcd(a, b)
      const x = lcm * j
      return c.num(
        `Resolve x/${a} + x/${b} = ${x / a + x / b}.`,
        x,
        `Multiplica por ${lcm}: ${poly([lcm / a + lcm / b, 0])} = ${(x / a + x / b) * lcm}, logo x = ${x}.`,
      )
    },
    (c) => {
      const a = c.int(2, 6)
      const b = a + c.int(1, 4)
      const [x, t] = [c.int(-6, 10), c.int(-3, 6)]
      return c.num(
        `Resolve (${poly([1, a * t - x])})/${a} = (${poly([1, b * t - x])})/${b}.`,
        x,
        `Em cruz: ${b}(${poly([1, a * t - x])}) = ${a}(${poly([1, b * t - x])}); junta os x e x = ${dec(x)}.`,
      )
    },
    (c) => {
      const [a, b, k] = [c.int(2, 6), c.int(1, 9), c.int(3, 9)]
      return c.ask(
        `Ao multiplicar x/${a} + ${b} = ${k}x/${2 * a} por ${2 * a}, que equação fica?`,
        `2x + ${2 * a * b} = ${k}x`,
        [`2x + ${b} = ${k}x`, `x + ${2 * a * b} = ${k}x`, `2x + ${2 * a * b} = ${2 * k}x`],
        `Cada termo vezes ${2 * a}: x/${a} dá 2x, ${b} dá ${2 * a * b} e ${k}x/${2 * a} dá ${k}x.`,
      )
    },
    (c) => {
      const j = c.int(2, 20)
      return c.num(
        `Um terço de um número mais metade dele dá ${5 * j}. Que número é?`,
        6 * j,
        `x/3 + x/2 = ${5 * j}; vezes 6: 2x + 3x = ${30 * j}, logo 5x = ${30 * j} e x = ${6 * j}.`,
      )
    },
    (c) => {
      const [p, r] = [c.int(1, 9), c.int(1, 6)]
      return c.num(
        `Resolve x/2 − (x − ${p})/3 = ${r}.`,
        6 * r - 2 * p,
        `Vezes 6: 3x − 2(x − ${p}) = ${6 * r} ⇔ 3x − 2x + ${2 * p} = ${6 * r} ⇔ x = ${dec(6 * r - 2 * p)}.`,
      )
    },
    (c) => {
      const [a, b, t] = c.pick(TOGETHER)
      return c.num(
        `Uma torneira enche um tanque em ${a} horas e outra em ${b} horas. Juntas, quantas horas levam?`,
        t,
        `Por hora enchem 1/${a} + 1/${b} do tanque: 1/${a} + 1/${b} = 1/t, logo t = ${a} × ${b} / (${a} + ${b}) = ${dec(t)}.`,
        0.01,
      )
    },
    (c) => {
      const [x, d, b] = [c.int(1, 10), c.int(1, 6), c.int(2, 9)]
      return c.num(
        `Resolve ${b * (x + d)}/(x + ${d}) = ${b}, com x ≠ −${d}.`,
        x,
        `Multiplica por (x + ${d}): ${b * (x + d)} = ${b}x + ${b * d}, logo ${b}x = ${b * x} e x = ${x}.`,
      )
    },
    (c) => {
      const [x, a, start] = [c.int(8, 18), c.int(8, 18), c.int(8, 18)]
      const b = start + ((3 - ((a + start + x) % 3)) % 3)
      const mean = (a + b + x) / 3
      return c.num(
        `Tiveste ${a} e ${b} em dois testes. Quanto precisas no terceiro para a média dar ${mean}?`,
        x,
        `(${a} + ${b} + x)/3 = ${mean} ⇔ ${a + b} + x = ${3 * mean} ⇔ x = ${x}.`,
      )
    },
  ],
})
