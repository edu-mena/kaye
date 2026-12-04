import { dec, determinant, factor, fillMatrix, matrix } from '../kit'
import { topic } from './topic'

// Topic 95: determinants (2 × 2, 3 × 3 and their properties). Theme from OpenStax College Algebra 2e (CC BY 4.0),
// section 7.8; written from scratch.

export default topic({
  id: 't95',
  intro: [
    'O determinante é um número associado a uma matriz quadrada. Para 2 × 2: det [a b; c d] = ad − bc (diagonal principal menos a outra). Para 3 × 3 usa-se a regra de Sarrus: somam-se os três produtos «para a direita» e subtraem-se os três «para a esquerda», ou desenvolve-se pela primeira linha com sinais + − +.',
    'O determinante diz se uma matriz é invertível (det ≠ 0) e se um sistema tem uma só solução. Em geometria, |det [a b; c d]| é a área do paralelogramo definido pelos vetores (a, b) e (c, d).',
    'Propriedades: trocar duas linhas muda o sinal; uma linha de zeros, ou duas linhas iguais ou proporcionais, dão det = 0; multiplicar uma linha por k multiplica o det por k (e a matriz toda n × n por k, multiplica por kⁿ); det(AB) = det A × det B; det Aᵀ = det A.',
  ],
  rule: 'det [a b; c d] = ad − bc · 3 × 3: Sarrus ou desenvolver pela 1.ª linha (+ − +) · det ≠ 0 ⇔ invertível · trocar linhas: muda o sinal · linhas proporcionais: 0 · det(kA) = kⁿ det A · det(AB) = det A det B.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'det [3 1; 4 2] = 6 − 4 = 2', note: 'ad − bc.' },
        {
          text: 'det [1 2 0; 0 1 3; 2 0 1] = 1 × 1 − 2 × (−6) + 0 = 13',
          note: 'Primeira linha, sinais + − +.',
        },
        { text: 'det [2 4; 1 2] = 0', note: 'Linhas proporcionais: não é invertível.' },
        { text: 'det A = 5 (2 × 2): det(3A) = 9 × 5 = 45', note: '3² porque é 2 × 2.' },
        { text: 'det [3 1; 4 2] = 3 × 2 + 1 × 4 = 10?', note: 'Erro comum: é menos, ad − bc.' },
      ],
    },
  ],
  points: [
    '2 × 2: ad − bc.',
    '3 × 3: Sarrus ou + − + pela 1.ª linha.',
    'det = 0: não invertível.',
    'Trocar linhas: muda o sinal.',
  ],
  quiz: [
    { prompt: 'Quanto é det [2 1; 3 4]?', options: ['5', '11', '8'], answer: 0 },
    {
      prompt: 'Uma matriz com duas linhas iguais tem determinante…',
      options: ['1', '0', 'o dobro'],
      answer: 1,
    },
    {
      prompt: 'Trocando duas linhas de uma matriz, o determinante…',
      options: ['fica igual', 'passa a 0', 'muda de sinal'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const m = fillMatrix(c, 2, 2, 9)
      const [[a, b], [cc, d]] = m
      return c.num(
        `Quanto é det ${matrix(m)}?`,
        determinant(m),
        `${dec(a)} × ${factor(d)} − ${factor(b)} × ${factor(cc)} = ${dec(a * d)} − ${factor(b * cc)} = ${dec(determinant(m))}.`,
      )
    },
    (c) => {
      const m = fillMatrix(c, 3, 3, 3)
      return c.num(
        `Quanto é det ${matrix(m)}?`,
        determinant(m),
        `Pela 1.ª linha: ${dec(m[0][0])} × (${dec(m[1][1] * m[2][2] - m[1][2] * m[2][1])}) − ${factor(m[0][1])} × (${dec(m[1][0] * m[2][2] - m[1][2] * m[2][0])}) + ${factor(m[0][2])} × (${dec(m[1][0] * m[2][1] - m[1][1] * m[2][0])}) = ${dec(determinant(m))}.`,
      )
    },
    (c) => {
      const [a, b, k] = [c.int(-6, 6), c.int(-6, 6), c.int(2, 4) * c.pick([1, -1] as const)]
      return c.num(
        `Quanto é det ${matrix([
          [a, b],
          [k * a, k * b],
        ])}?`,
        0,
        `A 2.ª linha é ${dec(k)} vezes a 1.ª: ${dec(a * k * b)} − ${factor(b * k * a)} = 0.`,
      )
    },
    (c) => {
      const m = fillMatrix(c, 2, 2, 9)
      const value = determinant(m)
      return c.num(
        `det ${matrix(m)} = ${dec(value)}. Quanto é det ${matrix([m[1], m[0]])}?`,
        -value,
        `As linhas trocaram de lugar, o que muda o sinal: ${dec(-value)}.`,
      )
    },
    (c) => {
      const [value, k, n] = [c.int(-9, 9) || 1, c.int(2, 3), c.int(2, 3)]
      return c.num(
        `A é uma matriz ${n} × ${n} com det A = ${dec(value)}. Quanto é det(${k}A)?`,
        k ** n * value,
        `Cada uma das ${n} linhas é multiplicada por ${k}: ${k}${n === 2 ? '²' : '³'} × ${factor(value)} = ${dec(k ** n * value)}.`,
      )
    },
    (c) => {
      const [p, q] = [c.int(-6, 6) || 2, c.int(-6, 6) || 3]
      return c.num(
        `det A = ${dec(p)} e det B = ${dec(q)} (ambas 3 × 3). Quanto é det(AB)?`,
        p * q,
        `det(AB) = det A × det B = ${dec(p)} × ${factor(q)} = ${dec(p * q)}.`,
      )
    },
    (c) => {
      const [a, b, cc, d] = [c.int(-8, 8), c.int(-8, 8), c.int(-8, 8), c.int(-8, 8)]
      const area = Math.abs(a * d - b * cc)
      return c.num(
        `Qual é a área do paralelogramo definido pelos vetores (${dec(a)}, ${dec(b)}) e (${dec(cc)}, ${dec(d)})?`,
        area,
        `|det [${dec(a)} ${dec(b)}; ${dec(cc)} ${dec(d)}]| = |${dec(a * d - b * cc)}| = ${area}.`,
      )
    },
    (c) => {
      // det [a b; k bt] = abt − bk = 0 gives k = at.
      const [a, b, t] = [
        c.int(1, 6),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(1, 4) * c.pick([1, -1] as const),
      ]
      const d = b * t
      return c.num(
        `Para que valor de k é det [${a} ${dec(b)}; k ${dec(d)}] = 0?`,
        a * t,
        `${a} × ${factor(d)} − ${factor(b)} × k = 0 ⇔ ${dec(b)}k = ${dec(a * d)} ⇔ k = ${dec(a * t)}.`,
      )
    },
    (c) => {
      const m = fillMatrix(c, 2, 2, 6)
      const value = determinant(m)
      return c.ask(
        `A matriz ${matrix(m)} é invertível?`,
        value !== 0 ? 'Sim' : 'Não',
        [value !== 0 ? 'Não' : 'Sim'],
        `det = ${dec(value)}${value !== 0 ? ' ≠ 0: é invertível' : ': não é invertível'}.`,
      )
    },
  ],
})
