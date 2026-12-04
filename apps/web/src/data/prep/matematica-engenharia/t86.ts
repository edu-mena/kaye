import { frac, sup } from '../kit'
import { topic } from './topic'

// Topic 86: classical probability (Laplace's rule). Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.7;
// written from scratch.

/** How many of the 36 outcomes of two dice have a sum that passes the test. */
const dice = (test: (sum: number) => boolean) => {
  let count = 0
  for (let a = 1; a <= 6; a += 1) for (let b = 1; b <= 6; b += 1) if (test(a + b)) count += 1
  return count
}

const isPrime = (n: number) =>
  n > 1 && Array.from({ length: n - 2 }, (_, at) => at + 2).every((d) => n % d !== 0)

export default topic({
  id: 't86',
  intro: [
    'Uma experiência aleatória tem resultados que não se podem prever (lançar um dado, tirar uma bola de um saco). O espaço amostral é o conjunto de todos os resultados; um acontecimento é uma parte dele.',
    'Se todos os resultados são igualmente prováveis, vale a regra de Laplace: P(A) = casos favoráveis / casos possíveis. A probabilidade está sempre entre 0 (impossível) e 1 (certo). Com dois dados há 6 × 6 = 36 resultados, e as somas não são igualmente prováveis: o 7 sai de 6 maneiras, o 2 só de uma.',
    'O acontecimento contrário, «não A», tem P(não A) = 1 − P(A). É o atalho para «pelo menos um»: a probabilidade de sair pelo menos uma cara em 3 lançamentos é 1 − P(nenhuma) = 1 − 1/8 = 7/8.',
  ],
  rule: 'P(A) = favoráveis / possíveis (resultados igualmente prováveis) · 0 ≤ P(A) ≤ 1 · P(não A) = 1 − P(A) · pelo menos um = 1 − P(nenhum).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Dado: P(sair mais de 4) = 2/6 = 1/3', note: 'Favoráveis 5 e 6.' },
        { text: 'Dois dados: P(soma 7) = 6/36 = 1/6', note: '(1,6), (2,5), …, (6,1).' },
        { text: 'Saco com 3 brancas e 5 pretas: P(branca) = 3/8', note: '8 bolas ao todo.' },
        { text: '4 moedas: P(pelo menos uma cara) = 1 − 1/16 = 15/16', note: 'Contrário.' },
        {
          text: 'Dois dados: P(soma 7) = 1/11, porque há 11 somas?',
          note: 'Erro comum: as somas não são igualmente prováveis.',
        },
      ],
    },
  ],
  points: [
    'Laplace: favoráveis / possíveis.',
    'Entre 0 e 1.',
    'Contrário: 1 − P(A).',
    'Dois dados: 36 casos.',
  ],
  quiz: [
    {
      prompt: 'Lança-se um dado. Qual é a probabilidade de sair 6?',
      options: ['1/6', '1/2', '6'],
      answer: 0,
    },
    { prompt: 'Se P(A) = 0,3, quanto é P(não A)?', options: ['0,3', '0,7', '1,3'], answer: 1 },
    { prompt: 'Quantos resultados tem o lançamento de dois dados?', options: ['12', '11', '36'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [kind, k] = [c.pick(['above', 'multiple'] as const), c.int(2, 4)]
      const favourable = kind === 'above' ? 6 - k : Math.floor(6 / k)
      return c.ask(
        `Lança-se um dado. Qual é a probabilidade de sair ${kind === 'above' ? `um número maior que ${k}` : `um múltiplo de ${k}`}?`,
        frac(favourable, 6),
        [frac(favourable + 1, 6), frac(1, 6), frac(favourable, 5)],
        `${favourable} favoráveis em 6: ${frac(favourable, 6)}.`,
      )
    },
    (c) => {
      const sum = c.int(2, 12)
      const favourable = dice((value) => value === sum)
      return c.ask(
        `Lançam-se dois dados. Qual é a probabilidade de a soma ser ${sum}?`,
        frac(favourable, 36),
        [frac(1, 11), frac(favourable, 12), frac(favourable + 1, 36)],
        `${favourable} dos 36 pares dão soma ${sum}: ${frac(favourable, 36)}.`,
      )
    },
    (c) => {
      const [white, black] = [c.int(1, 12), c.int(1, 12)]
      return c.ask(
        `Um saco tem ${white} bolas brancas e ${black} pretas. Tira-se uma ao acaso. Qual é a probabilidade de ser branca?`,
        frac(white, white + black),
        [frac(white, black), frac(black, white + black), frac(1, white + black)],
        `${white} favoráveis em ${white + black}: ${frac(white, white + black)}.`,
      )
    },
    (c) => {
      const [top, bottom] = [c.int(1, 9), c.pick([10, 12, 20, 25] as const)]
      return c.ask(
        `P(A) = ${frac(top, bottom)}. Quanto é P(não A)?`,
        frac(bottom - top, bottom),
        [frac(top, bottom), frac(1, bottom - top), frac(bottom, top)],
        `1 − ${frac(top, bottom)} = ${frac(bottom - top, bottom)}.`,
      )
    },
    (c) => {
      const n = c.int(2, 6)
      return c.ask(
        `Lança-se uma moeda ${n} vezes. Qual é a probabilidade de sair sempre cara?`,
        frac(1, 2 ** n),
        [frac(1, 2 * n), frac(1, 2), frac(n, 2 ** n)],
        `Um caso favorável em 2${sup(n)} = ${2 ** n}: ${frac(1, 2 ** n)}.`,
      )
    },
    (c) => {
      const [total, k] = [c.pick([20, 30, 40, 50, 100] as const), c.int(3, 7)]
      const favourable = Math.floor(total / k)
      return c.ask(
        `Tira-se ao acaso um cartão numerado de 1 a ${total}. Qual é a probabilidade de ser múltiplo de ${k}?`,
        frac(favourable, total),
        [frac(1, k + 1), frac(favourable + 1, total), frac(k, total)],
        `Múltiplos de ${k} até ${total}: ${favourable}. P = ${favourable}/${total} = ${frac(favourable, total)}.`,
      )
    },
    (c) => {
      const at = c.int(4, 11)
      const favourable = dice((value) => value >= at)
      return c.ask(
        `Lançam-se dois dados. Qual é a probabilidade de a soma ser pelo menos ${at}?`,
        frac(favourable, 36),
        [frac(13 - at, 11), frac(favourable, 12), frac(36 - favourable, 36)],
        `Somas de ${at} a 12: ${favourable} pares em 36, ${frac(favourable, 36)}.`,
      )
    },
    (c) => {
      const n = c.int(2, 6)
      return c.ask(
        `Lança-se uma moeda ${n} vezes. Qual é a probabilidade de sair pelo menos uma cara?`,
        frac(2 ** n - 1, 2 ** n),
        [frac(1, 2 ** n), frac(n, 2 ** n), frac(1, 2)],
        `1 − P(nenhuma cara) = 1 − ${frac(1, 2 ** n)} = ${frac(2 ** n - 1, 2 ** n)}.`,
      )
    },
    (c) => {
      const total = c.pick([10, 20, 30, 40, 50] as const)
      const primes = Array.from({ length: total }, (_, at) => at + 1).filter(isPrime)
      return c.ask(
        `Escolhe-se ao acaso um número de 1 a ${total}. Qual é a probabilidade de ser primo?`,
        frac(primes.length, total),
        [frac(primes.length + 1, total), frac(1, 2), frac(primes.length - 1, total)],
        `Primos até ${total}: ${primes.join(', ')} (${primes.length}). P = ${frac(primes.length, total)}.`,
      )
    },
  ],
})
