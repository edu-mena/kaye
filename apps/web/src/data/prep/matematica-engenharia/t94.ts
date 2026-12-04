import { dec, factor, fillMatrix, matrix, matrixProduct } from '../kit'
import { topic } from './topic'

// Topic 94: matrix multiplication. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 7.5; written from
// scratch.

const SIZES = [
  [2, 3, 2],
  [3, 2, 4],
  [1, 3, 1],
  [2, 2, 3],
  [4, 1, 2],
] as const

export default topic({
  id: 't94',
  intro: [
    'Para multiplicar A por B, o número de colunas de A tem de ser igual ao número de linhas de B: (m × n) × (n × p) dá uma matriz m × p. O elemento da linha i e coluna j de AB é o produto escalar da linha i de A pela coluna j de B: multiplica-se elemento a elemento e soma-se.',
    'Exemplo: [1 2; 3 4] × [5; 6] = [1 × 5 + 2 × 6; 3 × 5 + 4 × 6] = [17; 39]. É assim que um sistema de equações se escreve AX = B, com A a matriz dos coeficientes e X a coluna das incógnitas.',
    'Cuidado: em geral AB ≠ BA (a ordem importa) e pode até só um dos produtos existir. A identidade faz o papel do 1: AI = IA = A. E A² quer dizer A × A, não elevar cada elemento ao quadrado.',
  ],
  rule: '(m × n)(n × p) = m × p · (AB)ᵢⱼ = linha i de A · coluna j de B · AB ≠ BA em geral · AI = IA = A · A² = A × A.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '[1 2; 3 4] × [5; 6] = [17; 39]', note: 'Linha vezes coluna.' },
        { text: '[1 2] × [3; 4] = [11]', note: '(1 × 2)(2 × 1) = 1 × 1.' },
        { text: '[1 1; 0 1]² = [1 2; 0 1]', note: 'A × A.' },
        { text: '(2 × 3)(2 × 3): não existe', note: '3 colunas ≠ 2 linhas.' },
        { text: '[1 2; 3 4]² = [1 4; 9 16]?', note: 'Erro comum: não se eleva elemento a elemento.' },
      ],
    },
  ],
  points: ['Colunas de A = linhas de B.', 'Linha vezes coluna, somar.', 'AB ≠ BA em geral.', 'A² = A × A.'],
  quiz: [
    {
      prompt: 'Uma matriz 2 × 3 vezes uma 3 × 4 dá uma matriz…',
      options: ['2 × 4', '3 × 3', 'não existe'],
      answer: 0,
    },
    { prompt: 'Quanto é [1 2] × [3; 4]?', options: ['[3 8]', '[11]', '[3; 8]'], answer: 1 },
    {
      prompt: 'Para matrizes quadradas, AB = BA…',
      options: ['sempre', 'nunca', 'só em alguns casos'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m, n, p] = c.pick(SIZES)
      const fits = c.int(0, 1) === 1
      const rowsB = fits ? n : n + 1
      return c.ask(
        `A é ${m} × ${n} e B é ${rowsB} × ${p}. Qual é a dimensão de AB?`,
        fits ? `${m} × ${p}` : 'Não existe',
        [`${m} × ${p}`, `${n} × ${rowsB}`, `${p} × ${m}`, 'Não existe'],
        fits
          ? `${n} colunas de A = ${n} linhas de B: o resultado tem as linhas de A e as colunas de B, ${m} × ${p}.`
          : `${n} colunas de A ≠ ${rowsB} linhas de B: o produto não existe.`,
      )
    },
    (c) => {
      const [a, b] = [fillMatrix(c, 1, 3), fillMatrix(c, 3, 1)]
      const value = matrixProduct(a, b)[0][0]
      return c.num(
        `Quanto é ${matrix(a)} × ${matrix(b)}? (o único elemento)`,
        value,
        `${a[0].map((cell, at) => `${dec(cell)} × ${factor(b[at][0])}`).join(' + ')} = ${dec(value)}.`,
      )
    },
    (c) => {
      const [a, x] = [fillMatrix(c, 2, 2), fillMatrix(c, 2, 1)]
      const result = matrixProduct(a, x)
      return c.ask(
        `Quanto é ${matrix(a)} × ${matrix(x)}?`,
        matrix(result),
        [
          matrix([[a[0][0] * x[0][0] + a[1][0] * x[1][0]], [a[0][1] * x[0][0] + a[1][1] * x[1][0]]]),
          matrix([[a[0][0] * x[0][0], a[0][1] * x[1][0]]]),
          matrix(result.map((row) => [row[0] + 1])),
        ],
        `Linha 1: ${dec(a[0][0])} × ${factor(x[0][0])} + ${dec(a[0][1])} × ${factor(x[1][0])} = ${dec(result[0][0])}; linha 2: ${dec(result[1][0])}.`,
      )
    },
    (c) => {
      const [a, b, i, j] = [fillMatrix(c, 2, 2), fillMatrix(c, 2, 2), c.int(0, 1), c.int(0, 1)]
      const value = matrixProduct(a, b)[i][j]
      return c.num(
        `A = ${matrix(a)} e B = ${matrix(b)}. Quanto é o elemento da linha ${i + 1}, coluna ${j + 1} de AB?`,
        value,
        `Linha ${i + 1} de A pela coluna ${j + 1} de B: ${dec(a[i][0])} × ${factor(b[0][j])} + ${dec(a[i][1])} × ${factor(b[1][j])} = ${dec(value)}.`,
      )
    },
    (c) => {
      const [a, b] = [fillMatrix(c, 2, 2, 3), fillMatrix(c, 2, 2, 3)]
      const result = matrixProduct(a, b)
      return c.ask(
        `Quanto é ${matrix(a)} × ${matrix(b)}?`,
        matrix(result),
        [
          matrix(matrixProduct(b, a)),
          matrix(a.map((row, i) => row.map((cell, j) => cell * b[i][j]))),
          matrix(result.map((row) => row.map((cell) => cell + 1))),
        ],
        `Cada elemento é linha de A × coluna de B: ${matrix(result)}.`,
      )
    },
    (c) => {
      const a = fillMatrix(c, 2, 2, 3)
      const square = matrixProduct(a, a)
      return c.ask(
        `A = ${matrix(a)}. Quanto é A²?`,
        matrix(square),
        [
          matrix(a.map((row) => row.map((cell) => cell * cell))),
          matrix(a.map((row) => row.map((cell) => 2 * cell))),
          matrix(square.map((row) => row.map((cell) => cell - 1))),
        ],
        `A² = A × A = ${matrix(square)} (não é elevar cada elemento).`,
      )
    },
    (c) => {
      const [x, y, a] = [c.int(-5, 5), c.int(-5, 5), fillMatrix(c, 2, 2)]
      const b = matrixProduct(a, [[x], [y]])
      return c.ask(
        `Que sistema representa ${matrix(a)} × [x; y] = ${matrix(b)}?`,
        `${dec(a[0][0])}x + ${factor(a[0][1])}y = ${dec(b[0][0])} e ${dec(a[1][0])}x + ${factor(a[1][1])}y = ${dec(b[1][0])}`,
        [
          `${dec(a[0][0])}x + ${factor(a[1][0])}y = ${dec(b[0][0])} e ${dec(a[0][1])}x + ${factor(a[1][1])}y = ${dec(b[1][0])}`,
          `${dec(a[0][0])}x + ${factor(a[0][1])}y = ${dec(b[1][0])} e ${dec(a[1][0])}x + ${factor(a[1][1])}y = ${dec(b[0][0])}`,
          `${dec(a[0][0])}x + ${factor(a[0][1])}y = ${dec(b[0][0] + 1)} e ${dec(a[1][0])}x + ${factor(a[1][1])}y = ${dec(b[1][0])}`,
        ],
        'Cada linha de A vezes a coluna [x; y] dá uma equação.',
      )
    },
    (c) => {
      const a = fillMatrix(c, 2, 3)
      const identity = [
        [1, 0],
        [0, 1],
      ]
      return c.ask(
        `Quanto é I × ${matrix(a)}, com I a identidade 2 × 2?`,
        matrix(a),
        [
          matrix(identity),
          matrix(a.map((row) => row.map(() => 0))),
          matrix(a.map((row) => row.map((cell) => cell + 1))),
        ],
        'A identidade faz o papel do 1: IA = A.',
      )
    },
    (c) => {
      const [prices, amounts] = [
        [[c.int(1, 9) * 100, c.int(1, 9) * 100, c.int(1, 9) * 100]],
        [[c.int(1, 9)], [c.int(1, 9)], [c.int(1, 9)]],
      ]
      const total = matrixProduct(prices, amounts)[0][0]
      return c.num(
        `Pão, leite e ovos custam ${matrix(prices)} Kz por unidade e compram-se ${matrix(amounts)} unidades (pela mesma ordem). Quanto se paga? (linha × coluna)`,
        total,
        `${prices[0].map((price, at) => `${price} × ${amounts[at][0]}`).join(' + ')} = ${total} Kz.`,
      )
    },
  ],
})
