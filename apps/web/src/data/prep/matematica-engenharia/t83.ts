import { arrange, factorial, sup, thousands } from '../kit'
import { topic } from './topic'

// Topic 83: arrangements (ordered selections). Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.5;
// written from scratch.

/** Situations and whether order matters. */
const SITUATIONS = [
  ['escolher presidente, vice e tesoureiro de uma associação', 'Arranjo (a ordem importa)'],
  ['escolher 3 estudantes para uma comissão sem cargos', 'Combinação (a ordem não importa)'],
  ['ordenar todos os 8 livros de uma prateleira', 'Permutação (ordenar todos)'],
  ['atribuir ouro, prata e bronze numa corrida', 'Arranjo (a ordem importa)'],
  ['escolher 6 números num boletim de lotaria', 'Combinação (a ordem não importa)'],
  ['sentar 5 pessoas em 5 cadeiras em fila', 'Permutação (ordenar todos)'],
] as const

const KINDS = [
  'Arranjo (a ordem importa)',
  'Combinação (a ordem não importa)',
  'Permutação (ordenar todos)',
] as const

const factors = (n: number, k: number) => Array.from({ length: k }, (_, at) => n - at).join(' × ')

export default topic({
  id: 't83',
  intro: [
    'Um arranjo é uma escolha ordenada de k elementos, sem repetir, de entre n: o 1.º lugar tem n hipóteses, o 2.º n − 1, … até k fatores. Escreve-se A(n, k) = n!/(n − k)!. Exemplo: pódio com 3 lugares numa corrida de 10 atletas, A(10, 3) = 10 × 9 × 8 = 720.',
    'Se pode repetir (arranjo com repetição), cada posição tem as n hipóteses: nᵏ. É o caso dos códigos de acesso: 4 algarismos dão 10⁴ = 10 000.',
    'A pergunta-chave é «a ordem importa?». Se trocar a ordem dá um resultado diferente (cargos, lugares, códigos), é arranjo. Se não (um grupo, uma comissão, um conjunto de números), é combinação, o próximo tópico. Se se ordenam todos os n, é uma permutação: A(n, n) = n!.',
  ],
  rule: 'A(n, k) = n × (n − 1) × … (k fatores) = n!/(n − k)! · com repetição: nᵏ · a ordem importa: arranjo; não importa: combinação; todos: permutação.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Presidente e vice entre 12 pessoas: 12 × 11 = 132', note: 'Cargos: a ordem importa.' },
        { text: 'PIN de 4 algarismos: 10⁴ = 10 000', note: 'Com repetição.' },
        { text: 'Bandeira de 3 riscas com 6 cores diferentes: 6 × 5 × 4 = 120', note: 'Arranjo.' },
        { text: 'A(n, 2) = 56 ⇔ n(n − 1) = 56 ⇔ n = 8', note: 'Resolver.' },
        { text: 'Pódio de 3 entre 10: 10 × 3 = 30?', note: 'Erro comum: são 10 × 9 × 8.' },
      ],
    },
  ],
  points: [
    'A ordem importa? Arranjo.',
    'A(n, k): k fatores a descer de n.',
    'Com repetição: nᵏ.',
    'Todos ordenados: n!.',
  ],
  quiz: [
    { prompt: 'Quanto é A(5, 2)?', options: ['20', '10', '25'], answer: 0 },
    {
      prompt: 'Escolher presidente e secretário de uma turma: a ordem importa?',
      options: ['Não', 'Sim', 'Depende do número de alunos'],
      answer: 1,
    },
    {
      prompt: 'Quantos códigos de 2 letras (26, podendo repetir) há?',
      options: ['52', '650', '676'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const n = c.int(5, 20)
      return c.num(
        `Numa corrida com ${n} atletas, quantos pódios diferentes (1.º, 2.º e 3.º) pode haver?`,
        arrange(n, 3),
        `A(${n}, 3) = ${factors(n, 3)} = ${thousands(arrange(n, 3))}.`,
      )
    },
    (c) => {
      const [n, k] = [c.int(6, 15), c.int(2, 4)]
      return c.num(
        `Uma associação de ${n} membros escolhe ${k} cargos diferentes (presidente, vice${k > 2 ? ', tesoureiro' : ''}${k > 3 ? ', secretário' : ''}). De quantas maneiras?`,
        arrange(n, k),
        `A ordem importa: A(${n}, ${k}) = ${factors(n, k)} = ${thousands(arrange(n, k))}.`,
      )
    },
    (c) => {
      const [n, k] = [c.int(2, 10), c.int(2, 5)]
      return c.num(
        `Um cadeado tem ${k} rodas, cada uma com ${n} símbolos. Quantas combinações de abertura há?`,
        n ** k,
        `Com repetição: ${n}${sup(k)} = ${thousands(n ** k)}.`,
      )
    },
    (c) => {
      const [n, k] = [c.int(5, 9), c.int(2, 4)]
      return c.num(
        `Quantos números de ${k} algarismos diferentes se formam com os algarismos 1 a ${n}?`,
        arrange(n, k),
        `A(${n}, ${k}) = ${factors(n, k)} = ${thousands(arrange(n, k))}.`,
      )
    },
    (c) => {
      const [n, k] = [c.int(4, 9), c.int(2, 3)]
      return c.num(
        `Uma bandeira tem ${k} riscas verticais, todas de cores diferentes, escolhidas entre ${n} cores. Quantas bandeiras há?`,
        arrange(n, k),
        `A(${n}, ${k}) = ${factors(n, k)} = ${arrange(n, k)}.`,
      )
    },
    (c) => {
      const n = c.int(4, 20)
      return c.num(
        `Sabe-se que A(n, 2) = ${n * (n - 1)}. Quanto é n?`,
        n,
        `n(n − 1) = ${n * (n - 1)} = ${n} × ${n - 1}, logo n = ${n}.`,
      )
    },
    (c) => {
      const [situation, kind] = c.pick(SITUATIONS)
      return c.ask(
        `Para contar as maneiras de ${situation}, usa-se…`,
        kind,
        [...KINDS],
        kind.startsWith('Arranjo')
          ? 'Trocar a ordem dá uma escolha diferente: arranjo.'
          : kind.startsWith('Combinação')
            ? 'Só interessa quem fica escolhido, não a ordem: combinação.'
            : 'Ordenam-se todos os elementos: permutação.',
      )
    },
    (c) => {
      const [n, k] = [c.int(5, 9), c.int(2, 4)]
      const last = c.int(1, n)
      return c.num(
        `Com os algarismos 1 a ${n}, sem repetir, quantos números de ${k} algarismos terminam em ${last}?`,
        arrange(n - 1, k - 1),
        `O último está fixo; os outros ${k - 1} escolhem-se entre ${n - 1}: A(${n - 1}, ${k - 1}) = ${arrange(n - 1, k - 1)}.`,
      )
    },
    (c) => {
      const [n, k] = [c.int(4, 12), c.int(2, 3)]
      return c.num(
        `Há A(${n}, ${k}) = ${thousands(arrange(n, k))} maneiras de escolher ${k} pessoas com cargos entre ${n}. Sem cargos (só o grupo), quantas são?`,
        arrange(n, k) / factorial(k),
        `Cada grupo aparece ${k}! = ${factorial(k)} vezes nos arranjos: ${thousands(arrange(n, k))}/${factorial(k)} = ${thousands(arrange(n, k) / factorial(k))}.`,
      )
    },
  ],
})
