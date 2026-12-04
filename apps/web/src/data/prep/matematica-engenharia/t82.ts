import { factorial, thousands } from '../kit'
import { topic } from './topic'

// Topic 82: factorial and permutations. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.5; written from
// scratch.

/** Words with all letters different. */
const DISTINCT = ['PRATO', 'CAMPO', 'LIVRO', 'BENGO', 'NAMIBE', 'KUITO'] as const

/** Words with repeated letters: the word and the sizes of its repeated groups. */
const REPEATED = [
  ['LUANDA', [2]],
  ['CUANZA', [2]],
  ['BANANA', [3, 2]],
  ['CABINDA', [2]],
  ['MALANJE', [2]],
  ['KWANZA', [2]],
] as const

export default topic({
  id: 't82',
  intro: [
    'O fatorial de n é o produto de todos os naturais de 1 a n: n! = n × (n − 1) × … × 2 × 1, com 0! = 1. Cresce muito depressa: 5! = 120, 10! = 3 628 800. Nas contas, simplifica-se antes de multiplicar: 10!/8! = 10 × 9 = 90.',
    'Uma permutação é uma maneira de ordenar todos os elementos de um conjunto: n objetos diferentes ordenam-se de n! maneiras (n escolhas para o primeiro lugar, n − 1 para o segundo, …). Os anagramas de PRATO são 5! = 120.',
    'Se há letras repetidas, divide-se pelas trocas que não mudam nada: os anagramas de BANANA são 6!/(3! × 2!) = 60. Com restrições, trata-se primeiro o que está preso: pessoas que ficam juntas contam como um bloco (e o bloco também se ordena por dentro); numa mesa redonda há (n − 1)! maneiras, porque rodar todos não muda nada.',
  ],
  rule: 'n! = n × (n − 1) × … × 1, 0! = 1 · permutações de n: n! · com repetições: n!/(a! b! …) · bloco de k juntos: (n − k + 1)! × k! · mesa redonda: (n − 1)!.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '6 pessoas numa fila: 6! = 720', note: 'Permutação.' },
        { text: '12!/10! = 12 × 11 = 132', note: 'Simplificar primeiro.' },
        { text: 'LUANDA: 6!/2! = 360', note: 'O A aparece duas vezes.' },
        { text: '5 pessoas, 2 sempre juntas: 4! × 2! = 48', note: 'Bloco de 2.' },
        { text: '0! = 0?', note: 'Erro comum: por convenção 0! = 1.' },
      ],
    },
  ],
  points: [
    'n! = n × (n − 1) × … × 1; 0! = 1.',
    'Ordenar n objetos: n!.',
    'Repetidos: divide pelos fatoriais das repetições.',
    'Juntos: bloco; mesa redonda: (n − 1)!.',
  ],
  quiz: [
    { prompt: 'Quanto é 4!?', options: ['24', '10', '16'], answer: 0 },
    { prompt: 'Quanto é 0!?', options: ['0', '1', 'Não existe'], answer: 1 },
    { prompt: 'Quantos anagramas tem a palavra AMOR?', options: ['4', '16', '24'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const n = c.int(3, 10)
      return c.num(
        `Quanto é ${n}!?`,
        factorial(n),
        `${Array.from({ length: n }, (_, at) => n - at).join(' × ')} = ${thousands(factorial(n))}.`,
      )
    },
    (c) => {
      const [n, gap] = [c.int(6, 15), c.int(1, 3)]
      const value = factorial(n) / factorial(n - gap)
      return c.num(
        `Quanto é ${n}!/${n - gap}!?`,
        value,
        `Simplifica: ${Array.from({ length: gap }, (_, at) => n - at).join(' × ')} = ${thousands(value)}.`,
      )
    },
    (c) => {
      const n = c.int(4, 9)
      return c.num(
        `De quantas maneiras se podem sentar ${n} estudantes em ${n} cadeiras em fila?`,
        factorial(n),
        `${n}! = ${thousands(factorial(n))}.`,
      )
    },
    (c) => {
      const n = c.int(4, 9)
      return c.num(
        `${n} amigos vão para a fila do cinema; a Ana e o Bruno querem ficar juntos. De quantas maneiras se podem ordenar?`,
        2 * factorial(n - 1),
        `O par conta como um bloco: ${n - 1}! ordens, vezes 2 (Ana–Bruno ou Bruno–Ana) = ${thousands(2 * factorial(n - 1))}.`,
      )
    },
    (c) => {
      const n = c.int(4, 9)
      return c.num(
        `De quantas maneiras se podem sentar ${n} pessoas à volta de uma mesa redonda (só conta quem fica ao lado de quem)?`,
        factorial(n - 1),
        `Fixa-se uma pessoa e ordenam-se as outras: (${n} − 1)! = ${thousands(factorial(n - 1))}.`,
      )
    },
    (c) => {
      const word = c.pick(DISTINCT)
      return c.num(
        `Quantos anagramas (com ou sem sentido) tem a palavra ${word}?`,
        factorial(word.length),
        `${word.length} letras todas diferentes: ${word.length}! = ${thousands(factorial(word.length))}.`,
      )
    },
    (c) => {
      const [word, groups] = c.pick(REPEATED)
      const below = groups.reduce((product: number, size) => product * factorial(size), 1)
      const total = factorial(word.length) / below
      return c.num(
        `Quantos anagramas tem a palavra ${word}?`,
        total,
        `${word.length}!/(${groups.map((size) => `${size}!`).join(' × ')}) = ${thousands(factorial(word.length))}/${below} = ${thousands(total)}.`,
      )
    },
    (c) => {
      const word = c.pick(DISTINCT)
      return c.num(
        `Quantos anagramas de ${word} começam pela letra ${word[0]}?`,
        factorial(word.length - 1),
        `A primeira está fixa; as outras ${word.length - 1} ordenam-se: ${word.length - 1}! = ${thousands(factorial(word.length - 1))}.`,
      )
    },
    (c) => {
      const [n, k] = [c.int(5, 8), c.int(2, 3)]
      const total = factorial(n - k + 1) * factorial(k)
      return c.num(
        `Numa prateleira põem-se ${n} livros diferentes, ${k} deles de Matemática, que têm de ficar juntos. De quantas maneiras?`,
        total,
        `Bloco de ${k}: ${n - k + 1}! ordens dos blocos, vezes ${k}! dentro do bloco = ${thousands(total)}.`,
      )
    },
  ],
})
