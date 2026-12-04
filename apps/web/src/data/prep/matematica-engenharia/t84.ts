import { choose, thousands } from '../kit'
import { topic } from './topic'

// Topic 84: combinations. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.5; written from scratch.

/** "C(10, 3)". */
const comb = (n: number, k: number) => `C(${n}, ${k})`

export default topic({
  id: 't84',
  intro: [
    'Uma combinação é uma escolha de k elementos entre n em que a ordem não importa: um grupo, uma comissão, uma mão de cartas. Conta-se como um arranjo e divide-se pelas k! ordens de cada grupo: C(n, k) = n!/(k! (n − k)!). Exemplo: C(10, 3) = 10 × 9 × 8 / 3! = 120.',
    'Propriedades úteis: C(n, k) = C(n, n − k) (escolher quem entra é o mesmo que escolher quem fica de fora), C(n, 0) = C(n, n) = 1, e C(n, k) + C(n, k + 1) = C(n + 1, k + 1), a regra do triângulo de Pascal.',
    'Com grupos misturados multiplica-se: 2 raparigas entre 6 e 3 rapazes entre 5 dá C(6, 2) × C(5, 3). Para «pelo menos um», muitas vezes é mais fácil contar tudo e tirar os casos sem nenhum.',
  ],
  rule: 'C(n, k) = n!/(k! (n − k)!) = A(n, k)/k! · C(n, k) = C(n, n − k) · C(n, k) + C(n, k + 1) = C(n + 1, k + 1) · pelo menos um = total − nenhum.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Comissão de 3 entre 8: C(8, 3) = 56', note: '8 × 7 × 6 / 6.' },
        { text: 'Apertos de mão entre 10 pessoas: C(10, 2) = 45', note: 'Cada aperto é um par.' },
        { text: 'C(20, 18) = C(20, 2) = 190', note: 'Simetria.' },
        { text: '2 de 6 raparigas e 1 de 4 rapazes: 15 × 4 = 60', note: 'Multiplicar os grupos.' },
        {
          text: 'Comissão de 3 entre 8: 8 × 7 × 6 = 336?',
          note: 'Erro comum: isso são arranjos; falta dividir por 3!.',
        },
      ],
    },
  ],
  points: [
    'A ordem não importa: combinação.',
    'C(n, k) = A(n, k)/k!.',
    'C(n, k) = C(n, n − k).',
    'Pelo menos um: total − nenhum.',
  ],
  quiz: [
    { prompt: 'Quanto é C(5, 2)?', options: ['10', '20', '25'], answer: 0 },
    { prompt: 'C(12, 10) é igual a…', options: ['C(12, 1)', 'C(12, 2)', 'C(10, 2)'], answer: 1 },
    { prompt: 'Quanto é C(7, 0)?', options: ['0', '7', '1'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [n, k] = [c.int(5, 16), c.int(2, 5)]
      return c.num(
        `De quantas maneiras se escolhe uma comissão de ${k} pessoas numa turma de ${n}?`,
        choose(n, k),
        `A ordem não importa: ${comb(n, k)} = ${thousands(choose(n, k))}.`,
      )
    },
    (c) => {
      const [girls, boys, g, b] = [c.int(4, 9), c.int(4, 9), c.int(1, 3), c.int(1, 3)]
      return c.num(
        `Uma turma tem ${girls} raparigas e ${boys} rapazes. Quantas equipas de ${g} raparigas e ${b} rapazes se podem formar?`,
        choose(girls, g) * choose(boys, b),
        `${comb(girls, g)} × ${comb(boys, b)} = ${choose(girls, g)} × ${choose(boys, b)} = ${thousands(choose(girls, g) * choose(boys, b))}.`,
      )
    },
    (c) => {
      const n = c.int(5, 30)
      return c.num(
        `Numa reunião de ${n} pessoas, cada uma aperta a mão a todas as outras uma vez. Quantos apertos de mão há?`,
        choose(n, 2),
        `Cada aperto é um par: ${comb(n, 2)} = ${n} × ${n - 1}/2 = ${choose(n, 2)}.`,
      )
    },
    (c) => {
      const n = c.int(5, 20)
      return c.num(
        `Quantas diagonais tem um polígono convexo de ${n} lados?`,
        choose(n, 2) - n,
        `Pares de vértices menos os lados: ${comb(n, 2)} − ${n} = ${choose(n, 2)} − ${n} = ${choose(n, 2) - n}.`,
      )
    },
    (c) => {
      const [n, small] = [c.int(10, 30), c.int(1, 3)]
      return c.ask(
        `${comb(n, n - small)} é igual a…`,
        comb(n, small),
        [comb(n - small, small), comb(n, n - small - 1), comb(n - 1, small)],
        `C(n, k) = C(n, n − k): ${comb(n, n - small)} = ${comb(n, small)} = ${choose(n, small)}.`,
      )
    },
    (c) => {
      const [n, k] = [c.int(5, 12), c.int(1, 4)]
      return c.num(
        `Sabendo que ${comb(n, k)} = ${choose(n, k)} e ${comb(n, k + 1)} = ${choose(n, k + 1)}, quanto é ${comb(n + 1, k + 1)}?`,
        choose(n + 1, k + 1),
        `Regra de Pascal: ${choose(n, k)} + ${choose(n, k + 1)} = ${choose(n + 1, k + 1)}.`,
      )
    },
    (c) => {
      const [n, k] = [c.pick([25, 30, 36, 40, 45, 49] as const), c.int(3, 6)]
      return c.num(
        `Numa lotaria escolhem-se ${k} números diferentes de 1 a ${n}, sem importar a ordem. Quantos boletins diferentes há?`,
        choose(n, k),
        `${comb(n, k)} = ${thousands(choose(n, k))}.`,
      )
    },
    (c) => {
      const [women, men, k] = [c.int(2, 6), c.int(4, 8), c.int(2, 4)]
      const n = women + men
      return c.num(
        `Um grupo tem ${women} mulheres e ${men} homens. Quantas comissões de ${k} pessoas têm pelo menos uma mulher?`,
        choose(n, k) - choose(men, k),
        `Todas menos as só de homens: ${comb(n, k)} − ${comb(men, k)} = ${choose(n, k)} − ${choose(men, k)} = ${choose(n, k) - choose(men, k)}.`,
      )
    },
    (c) => {
      const n = c.int(4, 15)
      return c.num(
        `Marcam-se ${n} pontos numa circunferência. Quantos triângulos têm os três vértices nesses pontos?`,
        choose(n, 3),
        `Três pontos da circunferência nunca estão alinhados: ${comb(n, 3)} = ${choose(n, 3)}.`,
      )
    },
  ],
})
