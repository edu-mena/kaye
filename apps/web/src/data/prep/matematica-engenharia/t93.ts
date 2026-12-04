import { dec, fillMatrix, matrix, sub } from '../kit'
import { topic } from './topic'

// Topic 93: matrices and their operations (sum, scalar multiple, transpose). Theme from OpenStax College Algebra 2e
// (CC BY 4.0), section 7.5; written from scratch.

const transpose = (m: number[][]) => m[0].map((_, col) => m.map((row) => row[col]))

export default topic({
  id: 't93',
  intro: [
    'Uma matriz é uma tabela de números com m linhas e n colunas (dimensão m × n). Aqui escreve-se numa linha, com as linhas separadas por ponto e vírgula: [1 2; 3 4] tem a linha (1 2) por cima da linha (3 4). O elemento aᵢⱼ está na linha i e na coluna j.',
    'Somam-se (e subtraem-se) matrizes da mesma dimensão elemento a elemento; multiplicar por um número multiplica todos os elementos. A transposta Aᵀ troca linhas por colunas: a linha 1 de A passa a ser a coluna 1 de Aᵀ, e uma matriz m × n passa a n × m.',
    'Matrizes especiais: a nula (só zeros), a quadrada (m = n) e a identidade I (1 na diagonal principal e 0 no resto). As matrizes organizam dados (notas por disciplina, produção por fábrica) e são a linguagem dos sistemas de equações.',
  ],
  rule: 'Dimensão m × n (linhas × colunas) · aᵢⱼ: linha i, coluna j · A + B: elemento a elemento (mesma dimensão) · kA: multiplicar todos · Aᵀ: trocar linhas por colunas.',
  extra: [
    {
      type: 'table',
      caption: 'A = [1 2 3; 4 5 6], de dimensão 2 × 3',
      head: ['', 'coluna 1', 'coluna 2', 'coluna 3'],
      rows: [
        ['linha 1', '1', '2', '3'],
        ['linha 2', '4', '5', '6'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '[1 2; 3 4] + [0 1; −1 2] = [1 3; 2 6]', note: 'Elemento a elemento.' },
        { text: '3 × [1 −2; 0 4] = [3 −6; 0 12]', note: 'Todos vezes 3.' },
        { text: '[1 2 3; 4 5 6]ᵀ = [1 4; 2 5; 3 6]', note: '2 × 3 passa a 3 × 2.' },
        { text: 'Em [1 2 3; 4 5 6], a₂₃ = 6', note: 'Linha 2, coluna 3.' },
        { text: 'Somar [1 2] com [1 2; 3 4]', note: 'Erro comum: dimensões diferentes não se somam.' },
      ],
    },
  ],
  points: [
    'Dimensão: linhas × colunas.',
    'Soma: mesma dimensão, elemento a elemento.',
    'Escalar: multiplica todos.',
    'Transposta: linhas passam a colunas.',
  ],
  quiz: [
    { prompt: 'Qual é a dimensão de [1 2 3; 4 5 6]?', options: ['2 × 3', '3 × 2', '6'], answer: 0 },
    { prompt: 'Quanto é [1 2] + [3 4]?', options: ['[3 8]', '[4 6]', '[1 2 3 4]'], answer: 1 },
    {
      prompt: 'Qual é a transposta de [1 2; 3 4]?',
      options: ['[4 3; 2 1]', '[2 1; 4 3]', '[1 3; 2 4]'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [rows, cols] = [c.int(1, 4), c.int(1, 4)]
      const m = fillMatrix(c, rows, cols)
      return c.ask(
        `Qual é a dimensão de ${matrix(m)}?`,
        `${rows} × ${cols}`,
        [`${cols} × ${rows}`, `${rows * cols}`, `${rows + 1} × ${cols}`],
        `${rows} linha${rows === 1 ? '' : 's'} e ${cols} coluna${cols === 1 ? '' : 's'}: ${rows} × ${cols}.`,
      )
    },
    (c) => {
      const [a, b] = [fillMatrix(c, 2, 2), fillMatrix(c, 2, 2)]
      const sum = a.map((row, i) => row.map((cell, j) => cell + b[i][j]))
      return c.ask(
        `Quanto é ${matrix(a)} + ${matrix(b)}?`,
        matrix(sum),
        [
          matrix(a.map((row, i) => row.map((cell, j) => cell - b[i][j]))),
          matrix(transpose(sum)),
          matrix(sum.map((row) => row.map((cell) => cell + 1))),
        ],
        `Soma elemento a elemento: ${matrix(sum)}.`,
      )
    },
    (c) => {
      const [k, a] = [c.int(2, 5) * c.pick([1, -1] as const), fillMatrix(c, 2, 3)]
      const result = a.map((row) => row.map((cell) => k * cell))
      return c.ask(
        `Quanto é ${dec(k)} × ${matrix(a)}?`,
        matrix(result),
        [
          matrix(a.map((row) => row.map((cell) => cell + k))),
          matrix(transpose(result)),
          matrix([result[0], a[1]]),
        ],
        `Multiplica cada elemento por ${dec(k)}: ${matrix(result)}.`,
      )
    },
    (c) => {
      const [rows, cols] = [c.int(2, 3), c.int(2, 3)]
      const m = fillMatrix(c, rows, cols)
      m[0][1] = m[1][0] + 1
      return c.ask(
        `Qual é a transposta de ${matrix(m)}?`,
        matrix(transpose(m)),
        [matrix(m), matrix(m.map((row) => row.toReversed())), matrix(m.toReversed())],
        `A linha 1 passa a coluna 1, e assim por diante: ${matrix(transpose(m))}.`,
      )
    },
    (c) => {
      const [m, i, j] = [fillMatrix(c, 3, 3), c.int(1, 3), c.int(1, 3)]
      return c.num(
        `Em A = ${matrix(m)}, quanto é o elemento a${sub(i)}${sub(j)}?`,
        m[i - 1][j - 1],
        `Linha ${i}, coluna ${j}: ${dec(m[i - 1][j - 1])}.`,
      )
    },
    (c) => {
      const [a, b, k] = [fillMatrix(c, 2, 2), fillMatrix(c, 2, 2), c.int(2, 3)]
      const result = a.map((row, i) => row.map((cell, j) => k * cell - b[i][j]))
      return c.ask(
        `A = ${matrix(a)} e B = ${matrix(b)}. Quanto é ${k}A − B?`,
        matrix(result),
        [
          matrix(a.map((row, i) => row.map((cell, j) => k * (cell - b[i][j])))),
          matrix(a.map((row, i) => row.map((cell, j) => k * cell + b[i][j]))),
          matrix(result.map((row) => row.map((cell) => -cell))),
        ],
        `${k}A = ${matrix(a.map((row) => row.map((cell) => k * cell)))}; menos B: ${matrix(result)}.`,
      )
    },
    (c) => {
      const n = c.int(2, 4)
      const identity = Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (__, j) => (i === j ? 1 : 0)),
      )
      return c.ask(
        `Qual é a matriz identidade de ordem ${n}?`,
        matrix(identity),
        [
          matrix(identity.map((row) => row.map(() => 1))),
          matrix(identity.map((row) => row.toReversed())),
          matrix(identity.map((row) => row.map(() => 0))),
        ],
        'Uns na diagonal principal, zeros no resto.',
      )
    },
    (c) => {
      const [a, b] = [fillMatrix(c, 2, 2), fillMatrix(c, 2, 2)]
      const x = a.map((row, i) => row.map((cell, j) => b[i][j] - cell))
      return c.ask(
        `Que matriz X verifica ${matrix(a)} + X = ${matrix(b)}?`,
        matrix(x),
        [
          matrix(a.map((row, i) => row.map((cell, j) => cell + b[i][j]))),
          matrix(x.map((row) => row.map((cell) => -cell))),
          matrix(transpose(x)),
        ],
        `X = B − A = ${matrix(x)}.`,
      )
    },
    (c) => {
      const [p, q, r, s] = [c.int(10, 60), c.int(10, 60), c.int(10, 60), c.int(10, 60)]
      const [dp, dq] = [c.int(1, 9), c.int(1, 9)]
      return c.num(
        `Uma empresa regista a produção de duas fábricas em dois meses: janeiro ${matrix([[p, q]])} e fevereiro ${matrix([[r, s]])} (fábrica 1, fábrica 2). Em março cada fábrica produz mais ${dp} e ${dq} do que em fevereiro. Quanto produz a fábrica 1 no total dos três meses?`,
        p + r + (r + dp),
        `Março: ${r} + ${dp} = ${r + dp}. Total da fábrica 1 (primeira coluna das três matrizes): ${p} + ${r} + ${r + dp} = ${p + 2 * r + dp}.`,
      )
    },
  ],
})
