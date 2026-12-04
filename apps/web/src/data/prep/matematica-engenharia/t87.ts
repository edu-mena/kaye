import { choose, dec, frac } from '../kit'
import { topic } from './topic'

// Topic 87: the union rule and probability with combinations. Theme from OpenStax College Algebra 2e (CC BY 4.0),
// section 9.7; written from scratch.

/** A probability given in hundredths, written with the decimal comma. */
const hundredths = (value: number) => dec(value / 100)

export default topic({
  id: 't87',
  intro: [
    'Para «A ou B»: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Tira-se a interseção porque foi contada duas vezes. Se A e B são incompatíveis (não podem acontecer juntos), P(A ∩ B) = 0 e basta somar.',
    'Quando se tiram vários objetos de uma vez (sem reposição e sem importar a ordem), conta-se com combinações: casos possíveis C(n, k), casos favoráveis o produto das combinações de cada grupo. Exemplo: tirar 2 bolas de um saco com 4 brancas e 6 pretas; P(duas brancas) = C(4, 2)/C(10, 2) = 6/45 = 2/15.',
    'Para «pelo menos uma» continua a valer o contrário: 1 − P(nenhuma). E a probabilidade de uma pessoa concreta ficar numa comissão de k escolhida ao acaso entre n é k/n.',
  ],
  rule: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B) · incompatíveis: P(A ∪ B) = P(A) + P(B) · tirar k de uma vez: favoráveis / C(n, k) · pelo menos um: 1 − P(nenhum).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'P(A) = 0,5, P(B) = 0,4, P(A ∩ B) = 0,2: P(A ∪ B) = 0,7', note: '0,5 + 0,4 − 0,2.' },
        {
          text: '4 brancas, 6 pretas, tirar 2: P(uma de cada) = 4 × 6/45 = 8/15',
          note: 'C(4, 1) × C(6, 1).',
        },
        {
          text: 'Cartões 1 a 20: P(par ou múltiplo de 5) = (10 + 4 − 2)/20 = 3/5',
          note: '10 e 20 contam nos dois.',
        },
        { text: 'Comissão de 3 entre 10: P(a Rita fica) = 3/10', note: 'C(9, 2)/C(10, 3).' },
        {
          text: 'P(A ∪ B) = 0,5 + 0,4 = 0,9 com P(A ∩ B) = 0,2',
          note: 'Erro comum: esquecer de tirar a interseção.',
        },
      ],
    },
  ],
  points: [
    'Ou: somar e tirar a interseção.',
    'Incompatíveis: só somar.',
    'De uma vez: combinações.',
    'Pelo menos um: contrário.',
  ],
  quiz: [
    {
      prompt: 'P(A) = 0,3, P(B) = 0,5 e P(A ∩ B) = 0,1. Quanto é P(A ∪ B)?',
      options: ['0,7', '0,8', '0,9'],
      answer: 0,
    },
    {
      prompt: 'Se A e B são incompatíveis, P(A ∩ B) é…',
      options: ['1', '0', 'P(A) × P(B)'],
      answer: 1,
    },
    {
      prompt: 'Saco com 2 brancas e 2 pretas; tiram-se 2. Quantos casos possíveis há?',
      options: ['4', '16', '6'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [both, onlyA, onlyB] = [c.int(5, 20), c.int(5, 30), c.int(5, 30)]
      const [a, b] = [both + onlyA, both + onlyB]
      return c.num(
        `P(A) = ${hundredths(a)}, P(B) = ${hundredths(b)} e P(A ∩ B) = ${hundredths(both)}. Quanto é P(A ∪ B)? (decimal)`,
        (a + b - both) / 100,
        `${hundredths(a)} + ${hundredths(b)} − ${hundredths(both)} = ${hundredths(a + b - both)}.`,
        0.001,
      )
    },
    (c) => {
      const [a, b] = [c.int(5, 45), c.int(5, 45)]
      return c.num(
        `A e B são incompatíveis, com P(A) = ${hundredths(a)} e P(B) = ${hundredths(b)}. Quanto é P(A ∪ B)? (decimal)`,
        (a + b) / 100,
        `P(A ∩ B) = 0: ${hundredths(a)} + ${hundredths(b)} = ${hundredths(a + b)}.`,
        0.001,
      )
    },
    (c) => {
      const [white, black] = [c.int(2, 8), c.int(2, 8)]
      const n = white + black
      return c.ask(
        `Um saco tem ${white} bolas brancas e ${black} pretas. Tiram-se 2 de uma vez. Qual é a probabilidade de serem ambas brancas?`,
        frac(choose(white, 2), choose(n, 2)),
        [frac(white * white, n * n), frac(white, n), frac(2, n)],
        `C(${white}, 2)/C(${n}, 2) = ${choose(white, 2)}/${choose(n, 2)} = ${frac(choose(white, 2), choose(n, 2))}.`,
      )
    },
    (c) => {
      const [white, black] = [c.int(2, 8), c.int(2, 8)]
      const n = white + black
      return c.ask(
        `Um saco tem ${white} bolas brancas e ${black} pretas. Tiram-se 2 de uma vez. Qual é a probabilidade de sair uma de cada cor?`,
        frac(white * black, choose(n, 2)),
        [frac(white * black, n * n), frac(1, 2), frac(white + black, choose(n, 2))],
        `${white} × ${black} = ${white * black} favoráveis em C(${n}, 2) = ${choose(n, 2)}: ${frac(white * black, choose(n, 2))}.`,
      )
    },
    (c) => {
      const [n, k] = [c.int(6, 20), c.int(2, 5)]
      return c.ask(
        `Escolhe-se ao acaso uma comissão de ${k} pessoas entre ${n}. Qual é a probabilidade de a Joana (uma delas) ficar na comissão?`,
        frac(k, n),
        [frac(1, n), frac(1, k), frac(k, n - k)],
        `C(${n - 1}, ${k - 1})/C(${n}, ${k}) = ${choose(n - 1, k - 1)}/${choose(n, k)} = ${frac(k, n)}.`,
      )
    },
    (c) => {
      const [total, p, q] = [c.pick([20, 30, 40, 60] as const), 2, c.pick([3, 5] as const)]
      const [a, b, both] = [Math.floor(total / p), Math.floor(total / q), Math.floor(total / (p * q))]
      return c.ask(
        `Tira-se um cartão numerado de 1 a ${total}. Qual é a probabilidade de ser par ou múltiplo de ${q}?`,
        frac(a + b - both, total),
        [frac(a + b, total), frac(a, total), frac(both, total)],
        `Pares ${a}, múltiplos de ${q} ${b}, de ambos (múltiplos de ${p * q}) ${both}: (${a} + ${b} − ${both})/${total} = ${frac(a + b - both, total)}.`,
      )
    },
    (c) => {
      const [both, onlyA, onlyB] = [c.int(5, 20), c.int(5, 30), c.int(5, 30)]
      const [a, b] = [both + onlyA, both + onlyB]
      return c.num(
        `P(A) = ${hundredths(a)}, P(B) = ${hundredths(b)} e P(A ∪ B) = ${hundredths(a + b - both)}. Quanto é P(A ∩ B)? (decimal)`,
        both / 100,
        `P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ${hundredths(a)} + ${hundredths(b)} − ${hundredths(a + b - both)} = ${hundredths(both)}.`,
        0.001,
      )
    },
    (c) => {
      const [girls, boys, k] = [c.int(3, 8), c.int(3, 8), c.int(2, 3)]
      const n = girls + boys
      return c.ask(
        `Numa turma de ${girls} raparigas e ${boys} rapazes sorteiam-se ${k} alunos. Qual é a probabilidade de serem todos raparigas?`,
        frac(choose(girls, k), choose(n, k)),
        [frac(girls, n), frac(k, n), frac(choose(girls, k), choose(n, k - 1))],
        `C(${girls}, ${k})/C(${n}, ${k}) = ${choose(girls, k)}/${choose(n, k)} = ${frac(choose(girls, k), choose(n, k))}.`,
      )
    },
    (c) => {
      const [white, black] = [c.int(1, 6), c.int(2, 8)]
      const n = white + black
      return c.ask(
        `Um saco tem ${white} bola${white === 1 ? '' : 's'} branca${white === 1 ? '' : 's'} e ${black} pretas. Tiram-se 2 de uma vez. Qual é a probabilidade de sair pelo menos uma branca?`,
        frac(choose(n, 2) - choose(black, 2), choose(n, 2)),
        [frac(choose(black, 2), choose(n, 2)), frac(white, n), frac(2 * white, n)],
        `1 − P(duas pretas) = 1 − ${choose(black, 2)}/${choose(n, 2)} = ${frac(choose(n, 2) - choose(black, 2), choose(n, 2))}.`,
      )
    },
  ],
})
