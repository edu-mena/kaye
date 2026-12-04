import { dec, determinant, factor, fillMatrix, frac, matrix, matrixProduct, vector } from '../kit'
import { topic } from './topic'

// Topic 96: the inverse matrix and Cramer's rule. Theme from OpenStax College Algebra 2e (CC BY 4.0), sections 7.7 and
// 7.8; written from scratch.

/** "[a b; c d]" with whole entries and determinant 1, from two simple factors. */
const unimodular = (p: number, q: number) => [
  [1 + p * q, p],
  [q, 1],
]

/** A 2 × 2 matrix with a nonzero determinant: if it came out singular, use one with determinant 1. */
const invertible = (m: number[][]) =>
  determinant(m) === 0
    ? [
        [1, m[0][1]],
        [0, 1],
      ]
    : m

export default topic({
  id: 't96',
  intro: [
    'A inversa de uma matriz quadrada A é a matriz A⁻¹ tal que A A⁻¹ = A⁻¹ A = I. Só existe se det A ≠ 0. Para 2 × 2 há uma fórmula: se A = [a b; c d], então A⁻¹ = (1/(ad − bc)) × [d −b; −c a]: troca-se a diagonal principal, muda-se o sinal da outra e divide-se pelo determinante.',
    'Com a inversa resolve-se o sistema AX = B de uma vez: X = A⁻¹B. Propriedades: det(A⁻¹) = 1/det A e (AB)⁻¹ = B⁻¹A⁻¹ (a ordem troca).',
    'A regra de Cramer resolve sistemas com det A ≠ 0 só com determinantes: x = det Aₓ / det A e y = det Aᵧ / det A, em que Aₓ é A com a coluna de x substituída pela coluna dos termos independentes (e o mesmo para y).',
  ],
  rule: 'A⁻¹ existe ⇔ det A ≠ 0 · [a b; c d]⁻¹ = (1/(ad − bc)) [d −b; −c a] · AX = B ⇔ X = A⁻¹B · det A⁻¹ = 1/det A · (AB)⁻¹ = B⁻¹A⁻¹ · Cramer: x = det Aₓ / det A.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '[2 1; 5 3]⁻¹ = [3 −1; −5 2]', note: 'det = 1.' },
        { text: '[4 2; 1 1]⁻¹ = (1/2) [1 −2; −1 4]', note: 'det = 2.' },
        { text: '2x + y = 5, x − y = 1: det A = −3, det Aₓ = −6, x = 2', note: 'Cramer.' },
        { text: 'det A = 4: det A⁻¹ = 1/4', note: 'Inverso do determinante.' },
        {
          text: '[a b; c d]⁻¹ = [1/a 1/b; 1/c 1/d]?',
          note: 'Erro comum: a inversa não é inverter cada elemento.',
        },
      ],
    },
  ],
  points: [
    'Existe só se det ≠ 0.',
    '2 × 2: troca a diagonal, muda sinais, divide pelo det.',
    'X = A⁻¹B.',
    'Cramer: det Aₓ / det A.',
  ],
  quiz: [
    {
      prompt: 'Quando existe a inversa de A?',
      options: ['Quando det A ≠ 0', 'Sempre', 'Quando A não tem zeros'],
      answer: 0,
    },
    { prompt: 'Se det A = 5, quanto é det A⁻¹?', options: ['5', '1/5', '−5'], answer: 1 },
    { prompt: 'Quanto é (AB)⁻¹?', options: ['A⁻¹B⁻¹', 'BA', 'B⁻¹A⁻¹'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const m = unimodular(c.int(-3, 3), c.int(-3, 3))
      const [[a, b], [cc, d]] = m
      return c.ask(
        `Qual é a inversa de ${matrix(m)}? (o determinante é 1)`,
        matrix([
          [d, -b],
          [-cc, a],
        ]),
        [
          matrix([
            [a, -b],
            [-cc, d],
          ]),
          matrix([
            [d, b],
            [cc, a],
          ]),
          matrix([
            [-d, b],
            [cc, -a],
          ]),
        ],
        `Troca ${dec(a)} com ${dec(d)} e muda o sinal de ${dec(b)} e ${dec(cc)}; divide por 1: ${matrix([
          [d, -b],
          [-cc, a],
        ])}.`,
      )
    },
    (c) => {
      const m = invertible(fillMatrix(c, 2, 2, 6))
      const det = determinant(m)
      return c.ask(
        `Qual é o elemento da linha 1, coluna 1 da inversa de ${matrix(m)}?`,
        frac(m[1][1], det),
        [frac(m[0][0], det), frac(det, m[1][1] || 1), frac(-m[1][1], det)],
        `det = ${dec(det)}; o elemento é d/det = ${dec(m[1][1])}/${factor(det)} = ${frac(m[1][1], det)}.`,
      )
    },
    (c) => {
      const m = invertible(fillMatrix(c, 2, 2, 6))
      const det = determinant(m)
      return c.ask(
        `Quanto é det A⁻¹, com A = ${matrix(m)}?`,
        frac(1, det),
        [dec(det), frac(-1, det), dec(det * det)],
        `det A = ${dec(det)}, logo det A⁻¹ = 1/${factor(det)} = ${frac(1, det)}.`,
      )
    },
    (c) => {
      // p ≠ 0, so the wrong candidate really is wrong.
      const [m, right] = [unimodular(c.int(1, 3) * c.pick([1, -1] as const), c.int(1, 3)), c.int(0, 1) === 1]
      const [[a, b], [cc, d]] = m
      const candidate = right
        ? [
            [d, -b],
            [-cc, a],
          ]
        : [
            [d, b],
            [-cc, a],
          ]
      const product = matrixProduct(m, candidate)
      return c.ask(
        `${matrix(candidate)} é a inversa de ${matrix(m)}?`,
        right ? 'Sim' : 'Não',
        [right ? 'Não' : 'Sim'],
        `O produto dá ${matrix(product)}, ${right ? 'que é a identidade' : 'que não é a identidade'}.`,
      )
    },
    (c) => {
      const [x, y, m] = [c.int(-5, 5), c.int(-5, 5), invertible(fillMatrix(c, 2, 2, 5))]
      const [[a, b], [cc, d]] = m
      const [e, f] = [a * x + b * y, cc * x + d * y]
      const [det, dx] = [determinant(m), e * d - b * f]
      return c.num(
        `Usa a regra de Cramer para encontrar x: ${dec(a)}x + ${factor(b)}y = ${dec(e)} e ${dec(cc)}x + ${factor(d)}y = ${dec(f)}.`,
        x,
        `det A = ${dec(det)}; det Aₓ = det [${dec(e)} ${dec(b)}; ${dec(f)} ${dec(d)}] = ${dec(dx)}; x = ${dec(dx)}/${factor(det)} = ${dec(x)}.`,
      )
    },
    (c) => {
      const [x, y, m] = [c.int(-5, 5), c.int(-5, 5), invertible(fillMatrix(c, 2, 2, 5))]
      const [[a, b], [cc, d]] = m
      const [e, f] = [a * x + b * y, cc * x + d * y]
      const [det, dy] = [determinant(m), a * f - e * cc]
      return c.num(
        `Usa a regra de Cramer para encontrar y: ${dec(a)}x + ${factor(b)}y = ${dec(e)} e ${dec(cc)}x + ${factor(d)}y = ${dec(f)}.`,
        y,
        `det A = ${dec(det)}; det Aᵧ = det [${dec(a)} ${dec(e)}; ${dec(cc)} ${dec(f)}] = ${dec(dy)}; y = ${dec(dy)}/${factor(det)} = ${dec(y)}.`,
      )
    },
    (c) => {
      const [m, x, y] = [unimodular(c.int(-3, 3), c.int(-3, 3)), c.int(-5, 5), c.int(-5, 5)]
      const [[a, b], [cc, d]] = m
      const rhs = matrixProduct(m, [[x], [y]])
      const inverse = [
        [d, -b],
        [-cc, a],
      ]
      return c.ask(
        `A = ${matrix(m)} tem inversa ${matrix(inverse)}. Resolve AX = ${matrix(rhs)}, com X = [x; y].`,
        vector(x, y),
        [vector(y, x), vector(rhs[0][0], rhs[1][0]), vector(x + 1, y)],
        `X = A⁻¹B = ${matrix(inverse)} × ${matrix(rhs)} = [${dec(x)}; ${dec(y)}].`,
      )
    },
    (c) => {
      const kind = c.pick(['product', 'transpose', 'inverse'] as const)
      const [prompt, right, wrong] =
        kind === 'product'
          ? ['(AB)⁻¹', 'B⁻¹A⁻¹', ['A⁻¹B⁻¹', 'BA']]
          : kind === 'transpose'
            ? ['(Aᵀ)⁻¹', '(A⁻¹)ᵀ', ['A', 'Aᵀ']]
            : ['(A⁻¹)⁻¹', 'A', ['A⁻¹', 'I']]
      return c.ask(
        `Com A e B invertíveis, a que é igual ${prompt}?`,
        right,
        [...wrong, 'det A'],
        kind === 'product'
          ? '(AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = AA⁻¹ = I: a ordem troca.'
          : kind === 'transpose'
            ? 'Transpor e inverter podem fazer-se por qualquer ordem.'
            : 'A inversa da inversa é a própria matriz.',
      )
    },
    (c) => {
      const [d, t, cc] = [
        c.int(1, 4),
        c.int(1, 3) * c.pick([1, -1] as const),
        c.int(1, 5) * c.pick([1, -1] as const),
      ]
      const b = d * t
      return c.num(
        `Para que valor de k não é invertível a matriz [k ${dec(b)}; ${dec(cc)} ${d}]?`,
        t * cc,
        `det = ${d}k − ${factor(b)} × ${factor(cc)} = 0 ⇔ k = ${dec(b * cc)}/${d} = ${dec(t * cc)}.`,
      )
    },
  ],
})
