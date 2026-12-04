import { dec, terms } from '../kit'
import { topic } from './topic'

// Topic 14: systems of two linear equations. Theme from College Algebra 2e (CC BY 4.0), section 7.1; written from
// scratch.

/** "2x − 3y = 7". */
const eq = (a: number, b: number, k: number) =>
  `${terms([
    [a, 'x'],
    [b, 'y'],
  ])} = ${dec(k)}`

const KINDS = ['Possível e determinado', 'Impossível', 'Possível e indeterminado'] as const

export default topic({
  id: 't14',
  intro: [
    'Um sistema de duas equações com duas incógnitas pede os valores de x e de y que tornam as DUAS equações verdadeiras ao mesmo tempo. Geometricamente, são duas retas, e a solução é o ponto onde se cruzam.',
    'Há dois métodos. Substituição: tira-se uma incógnita de uma equação (y = …) e substitui-se na outra, que fica só com x. Adição (ou eliminação): multiplicam-se as equações por números escolhidos para que uma incógnita tenha coeficientes simétricos, e somam-se. Usa a substituição quando uma letra já está isolada ou tem coeficiente 1.',
    'Se as retas forem paralelas, não há solução (sistema impossível); se forem a mesma reta, há infinitas (possível e indeterminado). No fim, verifica o par nas duas equações, não só numa.',
  ],
  rule: 'Substituição: isola uma letra e substitui na outra equação · Adição: acerta os coeficientes de uma letra para se anularem · a solução é um par (x, y) que verifica as duas.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'x + y = 10 e x − y = 4: somando, 2x = 14, x = 7 e y = 3', note: 'Adição: o y anula-se.' },
        {
          text: 'y = 2x − 1 e 3x + y = 9: 3x + 2x − 1 = 9, x = 2 e y = 3',
          note: 'Substituição: o y já está isolado.',
        },
        {
          text: '2x + 3y = 12 e x − y = 1: x = 1 + y, 2 + 5y = 12, y = 2 e x = 3',
          note: 'Isolar a letra de coeficiente 1.',
        },
        { text: 'x + y = 3 e 2x + 2y = 7: impossível', note: 'A segunda dá x + y = 3,5: retas paralelas.' },
        { text: 'Encontrar só x e esquecer y', note: 'Erro comum: a solução é o par (x, y).' },
      ],
    },
  ],
  points: [
    'A solução verifica as duas equações ao mesmo tempo.',
    'Letra isolada ou de coeficiente 1: substituição.',
    'Coeficientes fáceis de igualar: adição.',
    'Retas paralelas: impossível. A mesma reta: indeterminado.',
  ],
  quiz: [
    {
      prompt: 'Resolve x + y = 8 e x − y = 2. Quanto vale x?',
      options: ['x = 3', 'x = 5', 'x = 6'],
      answer: 1,
    },
    {
      prompt: 'Como se classifica o sistema x + y = 2 e x + y = 5?',
      options: ['Impossível', 'Possível e determinado', 'Possível e indeterminado'],
      answer: 0,
    },
    { prompt: 'Em y = 3x e x + y = 8, quanto vale y?', options: ['y = 2', 'y = 8', 'y = 6'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [x, y] = [c.int(-5, 12), c.int(-5, 12)]
      return c.num(
        `Resolve o sistema ${eq(1, 1, x + y)} e ${eq(1, -1, x - y)}. Quanto vale x?`,
        x,
        `Somando as duas: 2x = ${dec(2 * x)}, logo x = ${dec(x)} (e y = ${dec(y)}).`,
      )
    },
    (c) => {
      const [x, y] = [c.int(-4, 8), c.int(-4, 8)]
      const [a1, b1, a2, b2] = [c.int(1, 5), c.int(1, 5), c.int(1, 5), -c.int(1, 5)]
      return c.num(
        `Resolve o sistema ${eq(a1, b1, a1 * x + b1 * y)} e ${eq(a2, b2, a2 * x + b2 * y)}. Quanto vale x?`,
        x,
        `Elimina o y: multiplica a primeira por ${-b2} e a segunda por ${b1}, e soma. Fica x = ${dec(x)} e y = ${dec(y)}.`,
      )
    },
    (c) => {
      const [x, y] = [c.int(-4, 8), c.int(-4, 8)]
      const [a1, b1, a2, b2] = [c.int(1, 5), c.int(1, 5), -c.int(1, 5), c.int(1, 5)]
      return c.num(
        `Resolve o sistema ${eq(a1, b1, a1 * x + b1 * y)} e ${eq(a2, b2, a2 * x + b2 * y)}. Quanto vale y?`,
        y,
        `Elimina o x: multiplica a primeira por ${-a2} e a segunda por ${a1}, e soma. Fica y = ${dec(y)} e x = ${dec(x)}.`,
      )
    },
    (c) => {
      const [x, m, k] = [c.int(-4, 8), c.int(1, 4), c.int(-6, 6)]
      const [a, b] = [c.int(1, 5), c.int(1, 4)]
      const y = m * x + k
      return c.num(
        `Resolve o sistema y = ${terms([
          [m, 'x'],
          [k, ''],
        ])} e ${eq(a, b, a * x + b * y)}. Quanto vale x?`,
        x,
        `Substitui o y: ${a}x + ${b}(${terms([
          [m, 'x'],
          [k, ''],
        ])}) = ${dec(a * x + b * y)}, logo ${a + b * m}x = ${dec((a + b * m) * x)} e x = ${dec(x)}.`,
      )
    },
    (c) => {
      const [adults, kids, price] = [c.int(2, 30), c.int(2, 30), 500 * c.int(2, 6)]
      const total = price * adults + (price / 2) * kids
      return c.num(
        `Um bilhete de adulto custa ${price} Kz e o de criança metade. Entraram ${adults + kids} pessoas e pagaram ${total} Kz. Quantos adultos?`,
        adults,
        `a + c = ${adults + kids} e ${price}a + ${price / 2}c = ${total}. Substitui c = ${adults + kids} − a: ${price / 2}a = ${total - (price / 2) * (adults + kids)}, logo a = ${adults}.`,
      )
    },
    (c) => {
      const kind = c.int(0, 2)
      const [a, b, k, m] = [c.int(1, 4), c.int(1, 4), c.int(-9, 9), c.int(2, 3)]
      const second =
        kind === 0 ? eq(a, -b, k + c.int(1, 5)) : eq(m * a, m * b, kind === 1 ? m * k + c.int(1, 5) : m * k)
      const answer = KINDS[kind] ?? KINDS[0]
      return c.ask(
        `Classifica o sistema ${eq(a, b, k)} e ${second}.`,
        answer,
        KINDS.filter((name) => name !== answer),
        kind === 0
          ? 'Os coeficientes não são proporcionais: as retas cruzam-se num ponto.'
          : kind === 1
            ? `A segunda tem os coeficientes da primeira vezes ${m}, mas não o termo independente: retas paralelas.`
            : `A segunda é a primeira vezes ${m}: é a mesma reta.`,
      )
    },
    (c) => {
      const right = c.int(5, 20)
      const score = 5 * right - 20
      return c.num(
        `Num teste de 20 perguntas, todas respondidas, cada certa vale 4 pontos e cada errada tira 1. Tiveste ${dec(score)} pontos. Quantas acertaste?`,
        right,
        `c + e = 20 e 4c − e = ${dec(score)}. Somando: 5c = ${score + 20}, logo c = ${right}.`,
      )
    },
    (c) => {
      const [small, big] = [c.int(1, 20), c.int(1, 20)]
      return c.num(
        `Tens ${small + big} notas de 500 Kz e de 1000 Kz, num total de ${500 * small + 1000 * big} Kz. Quantas são de 1000 Kz?`,
        big,
        `p + m = ${small + big} e 500p + 1000m = ${500 * small + 1000 * big}. Tira 500 × a primeira: 500m = ${500 * big}, logo m = ${big}.`,
      )
    },
    (c) => {
      const [x, y, a, b] = [c.int(-5, 8), c.int(-5, 8), c.int(1, 5), c.int(1, 5)]
      const holds = c.int(0, 1) === 1
      const k = a * x - b * y + (holds ? 0 : c.int(1, 3))
      return c.ask(
        `O par (${dec(x)}, ${dec(y)}) é solução do sistema ${eq(1, 1, x + y)} e ${eq(a, -b, k)}?`,
        holds ? 'Sim' : 'Não',
        [holds ? 'Não' : 'Sim'],
        `Verifica nas duas: ${dec(x)} + (${dec(y)}) = ${dec(x + y)} e ${a} × (${dec(x)}) − ${b} × (${dec(y)}) = ${dec(a * x - b * y)}${holds ? '' : `, que não é ${dec(k)}`}.`,
      )
    },
  ],
})
