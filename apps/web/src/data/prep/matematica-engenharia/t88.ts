import { dec, frac, sup } from '../kit'
import { topic } from './topic'

// Topic 88: conditional probability and independence. Theme from OpenStax College Algebra 2e (CC BY 4.0), section
// 9.7; written from scratch.

/** A probability given in hundredths, written with the decimal comma. */
const hundredths = (value: number) => dec(value / 100)

export default topic({
  id: 't88',
  intro: [
    'A probabilidade condicionada P(A | B) é a probabilidade de A sabendo que B aconteceu: P(A | B) = P(A ∩ B) / P(B). Saber que B aconteceu reduz o espaço amostral a B. Numa tabela de contagens, é só olhar para a linha ou coluna de B.',
    'Daqui sai a regra do produto: P(A ∩ B) = P(B) × P(A | B). É o que se faz numa árvore: multiplica-se ao longo dos ramos e somam-se os caminhos que levam ao mesmo resultado (probabilidade total). Tirar duas bolas sem reposição é o exemplo típico: a segunda depende da primeira.',
    'A e B são independentes se saber um não muda a probabilidade do outro: P(A | B) = P(A), ou seja, P(A ∩ B) = P(A) × P(B). Lançamentos de moedas e dados, ou extrações com reposição, são independentes.',
  ],
  rule: 'P(A | B) = P(A ∩ B) / P(B) · P(A ∩ B) = P(B) P(A | B) · independentes: P(A ∩ B) = P(A) P(B) · árvore: multiplicar nos ramos, somar os caminhos.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'P(A ∩ B) = 0,12 e P(B) = 0,4: P(A | B) = 0,3', note: '0,12 / 0,4.' },
        {
          text: '3 brancas e 2 pretas, sem reposição: P(2 brancas) = 3/5 × 2/4 = 3/10',
          note: 'A 2.ª depende da 1.ª.',
        },
        { text: 'P(A) = 0,5, P(B) = 0,4, P(A ∩ B) = 0,2: independentes', note: '0,5 × 0,4 = 0,2.' },
        {
          text: 'Máquina M1 faz 60% com 2% de defeitos, M2 40% com 5%: P(defeito) = 0,032',
          note: '0,6 × 0,02 + 0,4 × 0,05.',
        },
        {
          text: 'P(A | B) = P(B | A)?',
          note: 'Erro comum: em geral são diferentes; divide-se por P(B) num e por P(A) no outro.',
        },
      ],
    },
  ],
  points: [
    'P(A | B) = P(A ∩ B) / P(B).',
    'Árvore: multiplicar e somar caminhos.',
    'Independentes: P(A ∩ B) = P(A) P(B).',
    'Sem reposição: a 2.ª depende da 1.ª.',
  ],
  quiz: [
    {
      prompt: 'Qual é a fórmula de P(A | B)?',
      options: ['P(A ∩ B) / P(B)', 'P(A) × P(B)', 'P(A ∩ B) / P(A)'],
      answer: 0,
    },
    {
      prompt: 'Duas moedas: «1.ª cara» e «2.ª cara» são…',
      options: ['incompatíveis', 'independentes', 'contrários'],
      answer: 1,
    },
    {
      prompt: 'P(A) = 0,5 e P(B) = 0,2, independentes. Quanto é P(A ∩ B)?',
      options: ['0,7', '0,3', '0,1'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [b, ratio] = [c.pick([20, 25, 40, 50] as const), c.pick([10, 20, 30, 40, 50, 60] as const)]
      const both = (b * ratio) / 100
      return c.num(
        `P(A ∩ B) = ${hundredths(both)} e P(B) = ${hundredths(b)}. Quanto é P(A | B)? (decimal)`,
        ratio / 100,
        `${hundredths(both)} / ${hundredths(b)} = ${hundredths(ratio)}.`,
        0.001,
      )
    },
    (c) => {
      const [a, given] = [c.int(1, 9) * 10, c.int(1, 9) * 10]
      return c.num(
        `P(A) = ${hundredths(a)} e P(B | A) = ${hundredths(given)}. Quanto é P(A ∩ B)? (decimal)`,
        (a * given) / 10000,
        `P(A) × P(B | A) = ${hundredths(a)} × ${hundredths(given)} = ${dec((a * given) / 10000)}.`,
        0.0001,
      )
    },
    (c) => {
      const [a, b] = [c.int(1, 9) * 10, c.int(1, 9) * 10]
      return c.num(
        `A e B são independentes, P(A) = ${hundredths(a)} e P(B) = ${hundredths(b)}. Quanto é P(A ∩ B)? (decimal)`,
        (a * b) / 10000,
        `${hundredths(a)} × ${hundredths(b)} = ${dec((a * b) / 10000)}.`,
        0.0001,
      )
    },
    (c) => {
      const [a, b, independent] = [c.int(1, 9) * 10, c.int(1, 9) * 10, c.int(0, 1) === 1]
      const product = (a * b) / 10000
      // Not independent: half the product, which stays a valid probability (below both P(A) and P(B)).
      const both = independent ? product : Math.floor((a * b) / 200) / 100
      return c.ask(
        `P(A) = ${hundredths(a)}, P(B) = ${hundredths(b)} e P(A ∩ B) = ${dec(both)}. A e B são independentes?`,
        independent ? 'Sim' : 'Não',
        [independent ? 'Não' : 'Sim'],
        `P(A) × P(B) = ${dec(product)}, ${independent ? 'igual' : 'diferente de'} P(A ∩ B)${independent ? '' : ` = ${dec(both)}`}.`,
      )
    },
    (c) => {
      const [white, black] = [c.int(2, 8), c.int(1, 8)]
      return c.ask(
        `Um saco tem ${white} bolas brancas e ${black} pretas. Tiram-se duas, uma a seguir à outra, sem reposição. Qual é a probabilidade de a 2.ª ser branca, sabendo que a 1.ª foi branca?`,
        frac(white - 1, white + black - 1),
        [frac(white, white + black), frac(white - 1, white + black), frac(white, white + black - 1)],
        `Ficam ${white - 1} brancas em ${white + black - 1} bolas: ${frac(white - 1, white + black - 1)}.`,
      )
    },
    (c) => {
      const [girlsEng, boysEng, girlsOther, boysOther] = [
        c.int(5, 30),
        c.int(5, 30),
        c.int(5, 30),
        c.int(5, 30),
      ]
      const eng = girlsEng + boysEng
      return c.ask(
        `Numa escola, Engenharia tem ${girlsEng} raparigas e ${boysEng} rapazes; os outros cursos têm ${girlsOther} raparigas e ${boysOther} rapazes. Escolhe-se um aluno de Engenharia ao acaso. Qual é a probabilidade de ser rapariga?`,
        frac(girlsEng, eng),
        [
          frac(girlsEng, girlsEng + girlsOther),
          frac(girlsEng, eng + girlsOther + boysOther),
          frac(boysEng, eng),
        ],
        `Só contam os de Engenharia: ${girlsEng}/${eng} = ${frac(girlsEng, eng)}.`,
      )
    },
    (c) => {
      const [share, d1, d2] = [c.pick([30, 40, 50, 60, 70] as const), c.int(1, 5), c.int(1, 9)]
      const total = (share * d1 + (100 - share) * d2) / 10000
      return c.num(
        `Uma fábrica tem duas máquinas: M1 faz ${share}% das peças, com ${d1}% de defeituosas; M2 faz o resto, com ${d2}% de defeituosas. Qual é a probabilidade de uma peça ao acaso ser defeituosa? (decimal)`,
        total,
        `${hundredths(share)} × ${hundredths(d1)} + ${hundredths(100 - share)} × ${hundredths(d2)} = ${dec(total)}.`,
        0.0001,
      )
    },
    (c) => {
      const [first, sum] = [c.int(1, 6), c.int(2, 12)]
      const possible = sum - first >= 1 && sum - first <= 6
      return c.ask(
        `Lançam-se dois dados; o primeiro deu ${first}. Qual é a probabilidade de a soma ser ${sum}?`,
        possible ? frac(1, 6) : '0',
        [frac(1, 36), possible ? '0' : frac(1, 6), frac(1, 11)],
        possible
          ? `O segundo tem de dar ${sum - first}: 1/6.`
          : `O segundo teria de dar ${sum - first}, impossível: 0.`,
      )
    },
    (c) => {
      const [p, k] = [c.pick([0.9, 0.8, 0.7, 0.6, 0.5] as const), c.int(2, 5)]
      return c.num(
        `Uma jogadora acerta cada lance livre com probabilidade ${dec(p)}, de forma independente. Qual é a probabilidade de acertar ${k} seguidos? (4 casas decimais)`,
        Math.round(p ** k * 10000) / 10000,
        `Independentes: ${dec(p)}${sup(k)} = ${dec(Math.round(p ** k * 10000) / 10000)}.`,
        0.0001,
      )
    },
  ],
})
