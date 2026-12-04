import { dec, factor, terms, thousands, vector } from '../kit'
import { topic } from './topic'

// Topic 92: systems of linear equations. Theme from OpenStax College Algebra 2e (CC BY 4.0), sections 7.1 and 7.2;
// written from scratch.

/** "2x − 3y = 5". */
const equation = (a: number, b: number, value: number) =>
  `${terms([
    [a, 'x'],
    [b, 'y'],
  ])} = ${dec(value)}`

/** "x + 2y − z = 4". */
const equation3 = (a: number, b: number, cc: number, value: number) =>
  `${terms([
    [a, 'x'],
    [b, 'y'],
    [cc, 'z'],
  ])} = ${dec(value)}`

const KINDS = [
  'Possível e determinado (uma solução)',
  'Possível e indeterminado (infinitas)',
  'Impossível (nenhuma)',
] as const

export default topic({
  id: 't92',
  intro: [
    'Um sistema de equações lineares pede valores que satisfaçam todas as equações ao mesmo tempo. Com duas incógnitas, cada equação é uma reta e a solução é o ponto onde se cortam. Resolve-se por substituição (isolar uma incógnita e substituir) ou por eliminação (somar múltiplos das equações para fazer desaparecer uma incógnita).',
    'Há três casos: possível e determinado (retas concorrentes, uma solução), possível e indeterminado (retas coincidentes, infinitas soluções) e impossível (retas paralelas, nenhuma). Em ax + by = e e cx + dy = f, se ad − bc ≠ 0 há uma só solução.',
    'Com três incógnitas usa-se a eliminação de Gauss: elimina-se x da 2.ª e da 3.ª equação, depois y da 3.ª, e resolve-se de baixo para cima. É o mesmo método que os computadores usam em circuitos, estruturas e redes de tubagens.',
  ],
  rule: 'Substituição ou eliminação · ad − bc ≠ 0: uma solução · proporcionais com termos proporcionais: infinitas · proporcionais sem isso: impossível · 3 incógnitas: eliminação de Gauss.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'x + y = 5 e x − y = 1: somando, 2x = 6; x = 3, y = 2', note: 'Eliminação.' },
        { text: 'y = 2x e 3x + y = 10: 5x = 10; x = 2, y = 4', note: 'Substituição.' },
        { text: 'x + 2y = 3 e 2x + 4y = 6: infinitas soluções', note: 'A 2.ª é o dobro da 1.ª.' },
        { text: 'x + 2y = 3 e 2x + 4y = 7: impossível', note: 'Retas paralelas.' },
        {
          text: 'Encontrar x e parar',
          note: 'Erro comum: a solução é o par (x, y); falta substituir para obter y.',
        },
      ],
    },
  ],
  points: [
    'Solução: satisfaz todas as equações.',
    'Substituição ou eliminação.',
    'ad − bc ≠ 0: uma solução.',
    'Paralelas: impossível; coincidentes: infinitas.',
  ],
  quiz: [
    {
      prompt: 'Qual é a solução de x + y = 4 e x − y = 2?',
      options: ['(3, 1)', '(1, 3)', '(2, 2)'],
      answer: 0,
    },
    {
      prompt: 'x + y = 1 e 2x + 2y = 5. O sistema é…',
      options: ['possível e determinado', 'impossível', 'possível e indeterminado'],
      answer: 1,
    },
    {
      prompt: 'Num sistema possível e determinado com duas incógnitas, as retas são…',
      options: ['paralelas', 'coincidentes', 'concorrentes'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [x, y, a, b] = [c.int(-6, 6), c.int(-6, 6), c.int(1, 4), c.int(1, 4)]
      return c.ask(
        `Resolve: ${equation(1, 1, x + y)} e ${equation(a, -b, a * x - b * y)}.`,
        vector(x, y),
        [vector(y, x), vector(-x, y), vector(x + 1, y - 1)],
        `Da 1.ª, y = ${dec(x + y)} − x. Substituindo: ${dec(a)}x − ${b}(${dec(x + y)} − x) = ${dec(a * x - b * y)} ⇔ x = ${dec(x)}; y = ${dec(y)}.`,
      )
    },
    (c) => {
      const [x, y, a, b] = [c.int(-6, 6), c.int(-6, 6), c.int(1, 5), c.int(1, 5) * c.pick([1, -1] as const)]
      return c.num(
        `No sistema ${equation(a, b, a * x + b * y)} e ${equation(a, -b, a * x - b * y)}, quanto vale x?`,
        x,
        `Somando as equações: ${2 * a}x = ${dec(2 * a * x)}, logo x = ${dec(x)}.`,
      )
    },
    (c) => {
      const [x, y, m] = [c.int(-6, 6), c.int(-6, 6), c.int(2, 4)]
      return c.num(
        `No sistema y = ${m}x ${y - m * x < 0 ? '−' : '+'} ${Math.abs(y - m * x)} e ${equation(1, 1, x + y)}, quanto vale y?`,
        y,
        `Substituindo: x + ${m}x ${y - m * x < 0 ? '−' : '+'} ${Math.abs(y - m * x)} = ${dec(x + y)} ⇔ x = ${dec(x)}; y = ${m} × ${factor(x)} ${y - m * x < 0 ? '−' : '+'} ${Math.abs(y - m * x)} = ${dec(y)}.`,
      )
    },
    (c) => {
      const kind = c.pick(KINDS)
      const [a, b, e, k] = [c.int(1, 5), c.int(1, 5) * c.pick([1, -1] as const), c.int(-9, 9), c.int(2, 3)]
      const [cc, d, f] =
        kind === KINDS[0]
          ? [a, b + 1, e + 2]
          : kind === KINDS[1]
            ? [k * a, k * b, k * e]
            : [k * a, k * b, k * e + 1]
      return c.ask(
        `Classifica o sistema ${equation(a, b, e)} e ${equation(cc, d, f)}.`,
        kind,
        [...KINDS],
        kind === KINDS[0]
          ? `ad − bc = ${dec(a * d - b * cc)} ≠ 0: uma só solução.`
          : kind === KINDS[1]
            ? `A 2.ª equação é a 1.ª vezes ${k}: a mesma reta.`
            : `Os coeficientes de x e y são proporcionais (× ${k}) mas o termo independente não: retas paralelas.`,
      )
    },
    (c) => {
      const [a, b, k] = [c.int(1, 5), c.int(1, 5) * c.pick([1, -1] as const), c.int(2, 4)]
      return c.num(
        `Para que valor de m deixa de ter uma só solução o sistema ${equation(a, b, 1)} e ${k * a}x + my = 2?`,
        k * b,
        `ad − bc = ${a}m − ${factor(b)} × ${k * a} = 0 ⇔ m = ${dec(k * b)}.`,
      )
    },
    (c) => {
      const [adults, kids, pa, pk] = [
        c.int(5, 40),
        c.int(5, 40),
        c.pick([1000, 1500, 2000] as const),
        c.pick([500, 750] as const),
      ]
      return c.num(
        `Num espetáculo venderam-se ${adults + kids} bilhetes e faturaram-se ${thousands(adults * pa + kids * pk)} Kz. O bilhete de adulto custa ${pa} Kz e o de criança ${pk} Kz. Quantos bilhetes de adulto se venderam?`,
        adults,
        `a + c = ${adults + kids} e ${pa}a + ${pk}c = ${adults * pa + kids * pk}: substituindo c = ${adults + kids} − a, ${pa - pk}a = ${adults * pa + kids * pk - pk * (adults + kids)}, a = ${adults}.`,
      )
    },
    (c) => {
      const [x, y, z] = [c.int(-4, 4), c.int(-4, 4), c.int(-4, 4)]
      return c.num(
        `Resolve de baixo para cima e indica x: ${equation3(1, 1, 1, x + y + z)}; ${equation3(0, 1, 2, y + 2 * z)}; ${equation3(0, 0, 3, 3 * z)}.`,
        x,
        `z = ${dec(z)}; y = ${dec(y + 2 * z)} − 2 × ${factor(z)} = ${dec(y)}; x = ${dec(x + y + z)} − ${factor(y)} − ${factor(z)} = ${dec(x)}.`,
      )
    },
    (c) => {
      const [x, y, z] = [c.int(-4, 4), c.int(-4, 4), c.int(-4, 4)]
      return c.num(
        `Resolve e indica z: ${equation3(1, 1, 1, x + y + z)}; ${equation3(1, -1, 1, x - y + z)}; ${equation3(1, 1, -1, x + y - z)}.`,
        z,
        `Da 1.ª menos a 3.ª: 2z = ${dec(2 * z)}, z = ${dec(z)}.`,
      )
    },
    (c) => {
      const [x, y, a, b, cc, d] = [
        c.int(-5, 5),
        c.int(-5, 5),
        c.int(1, 4),
        c.int(-4, 4),
        c.int(-4, 4),
        c.int(1, 4),
      ]
      // Change d if needed so that ad − bc ≠ 0 (a ≥ 1, so d + 1 always works).
      const dd = a * d - b * cc === 0 ? d + 1 : d
      return c.ask(
        `Qual é a solução de ${equation(a, b, a * x + b * y)} e ${equation(cc, dd, cc * x + dd * y)}?`,
        vector(x, y),
        [vector(y, x), vector(-x, -y), vector(x + 1, y)],
        `ad − bc = ${dec(a * dd - b * cc)} ≠ 0, uma só solução; verifica: ${vector(x, y)} satisfaz as duas.`,
      )
    },
  ],
})
