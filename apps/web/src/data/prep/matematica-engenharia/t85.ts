import { choose, dec, factor, poly, sup, thousands } from '../kit'
import { topic } from './topic'

// Topic 85: the binomial theorem and Pascal's triangle. Theme from OpenStax College Algebra 2e (CC BY 4.0), section
// 9.6; written from scratch.

export default topic({
  id: 't85',
  intro: [
    'O binómio de Newton desenvolve (a + b)ⁿ sem multiplicar à mão: (a + b)ⁿ = Σ C(n, k) aⁿ⁻ᵏ bᵏ, com k de 0 a n. Há n + 1 termos; os expoentes de a descem de n a 0 e os de b sobem de 0 a n, somando sempre n.',
    'Os coeficientes C(n, k) são a linha n do triângulo de Pascal (1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; …), em que cada número é a soma dos dois de cima. A soma da linha n é 2ⁿ, e a linha é simétrica.',
    'O termo geral é Tₖ₊₁ = C(n, k) aⁿ⁻ᵏ bᵏ: é com ele que se encontra um coeficiente sem desenvolver tudo. Se b é negativo, os sinais alternam; se b tem x no denominador, como em (x + 1/x)ⁿ, o termo independente é aquele em que os expoentes de x se anulam.',
  ],
  rule: '(a + b)ⁿ = Σ C(n, k) aⁿ⁻ᵏ bᵏ · n + 1 termos · termo geral C(n, k) aⁿ⁻ᵏ bᵏ · soma da linha n: 2ⁿ.',
  extra: [
    {
      type: 'table',
      caption: 'Triângulo de Pascal',
      head: ['n', 'Coeficientes'],
      rows: [
        ['0', '1'],
        ['1', '1 1'],
        ['2', '1 2 1'],
        ['3', '1 3 3 1'],
        ['4', '1 4 6 4 1'],
        ['5', '1 5 10 10 5 1'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '(x + 2)³ = x³ + 6x² + 12x + 8', note: '1, 3 × 2, 3 × 4, 8.' },
        { text: 'Coeficiente de x² em (x + 1)⁶: C(6, 2) = 15', note: 'Termo geral.' },
        { text: '(x − 1)⁴ = x⁴ − 4x³ + 6x² − 4x + 1', note: 'Sinais alternados.' },
        { text: 'Termo independente de (x + 1/x)⁴: C(4, 2) = 6', note: 'x² × 1/x² = 1.' },
        { text: '(x + 2)² = x² + 4?', note: 'Erro comum: falta o termo do meio, 4x.' },
      ],
    },
  ],
  points: [
    'Coeficientes: linha n de Pascal.',
    'n + 1 termos; expoentes somam n.',
    'Termo geral C(n, k) aⁿ⁻ᵏ bᵏ.',
    'Soma da linha: 2ⁿ.',
  ],
  quiz: [
    { prompt: 'Quantos termos tem (a + b)⁷?', options: ['8', '7', '14'], answer: 0 },
    {
      prompt: 'Qual é a linha 4 do triângulo de Pascal?',
      options: ['1 3 3 1', '1 4 6 4 1', '1 4 4 1'],
      answer: 1,
    },
    {
      prompt: 'Qual é o desenvolvimento de (x + 1)²?',
      options: ['x² + 1', 'x² + x + 1', 'x² + 2x + 1'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const n = c.int(4, 12)
      const k = c.int(1, n - 1)
      return c.num(
        `Qual é o coeficiente de x${k === 1 ? '' : sup(k)} no desenvolvimento de (x + 1)${sup(n)}?`,
        choose(n, k),
        `O termo com x${k === 1 ? '' : sup(k)} é C(${n}, ${n - k}) x${k === 1 ? '' : sup(k)} × 1: C(${n}, ${k}) = ${choose(n, k)}.`,
      )
    },
    (c) => {
      const [n, a] = [c.int(3, 6), c.int(2, 3) * c.pick([1, -1] as const)]
      const k = c.int(1, n - 1)
      const coefficient = choose(n, k) * a ** (n - k)
      return c.num(
        `Qual é o coeficiente de x${k === 1 ? '' : sup(k)} em (${poly([1, a])})${sup(n)}?`,
        coefficient,
        `C(${n}, ${k}) × ${factor(a)}${sup(n - k)} = ${choose(n, k)} × ${dec(a ** (n - k))} = ${thousands(coefficient)}.`,
      )
    },
    (c) => {
      const n = c.int(3, 30)
      return c.num(
        `Quantos termos tem o desenvolvimento de (a + b)${sup(n)}?`,
        n + 1,
        `De k = 0 a k = ${n}: ${n + 1} termos.`,
      )
    },
    (c) => {
      const [a, n] = [c.int(1, 3), c.int(2, 8)]
      return c.num(
        `Quanto é a soma dos coeficientes do desenvolvimento de (${poly([a, 1])})${sup(n)}?`,
        (a + 1) ** n,
        `Faz-se x = 1: (${a} + 1)${sup(n)} = ${thousands((a + 1) ** n)}.`,
      )
    },
    (c) => {
      const [m, a] = [c.int(1, 4), c.int(1, 3)]
      const n = 2 * m
      return c.num(
        `Qual é o termo independente de x em (x + ${a}/x)${sup(n)}?`,
        choose(n, m) * a ** m,
        `Precisa de x${sup(n - m)} × (1/x)${sup(m)}: k = ${m}; C(${n}, ${m}) × ${a}${sup(m)} = ${choose(n, m)} × ${a ** m} = ${thousands(choose(n, m) * a ** m)}.`,
      )
    },
    (c) => {
      const n = c.int(3, 8)
      return c.num(
        `Qual é o coeficiente de x${sup(n - 1)} em (2x − 1)${sup(n)}?`,
        -n * 2 ** (n - 1),
        `C(${n}, 1) × 2${sup(n - 1)} × (−1) = ${n} × ${2 ** (n - 1)} × (−1) = ${dec(-n * 2 ** (n - 1))}.`,
      )
    },
    (c) => {
      const m = c.int(2, 7)
      return c.num(
        `Qual é o coeficiente do termo do meio de (x + y)${sup(2 * m)}?`,
        choose(2 * m, m),
        `Há ${2 * m + 1} termos; o do meio é C(${2 * m}, ${m}) = ${thousands(choose(2 * m, m))}.`,
      )
    },
    (c) => {
      const [a, n] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(2, 3)]
      const coefs = Array.from({ length: n + 1 }, (_, k) => choose(n, k) * a ** k)
      return c.ask(
        `Qual é o desenvolvimento de (${poly([1, a])})${sup(n)}?`,
        poly(coefs),
        [
          poly([1, ...Array.from({ length: n - 1 }, () => 0), a ** n]),
          poly(Array.from({ length: n + 1 }, (_, k) => choose(n, k) * Math.abs(a) ** k)),
          poly(Array.from({ length: n + 1 }, (_, k) => a ** k)),
        ],
        `Coeficientes da linha ${n} (${Array.from({ length: n + 1 }, (_, k) => choose(n, k)).join(' ')}) vezes as potências de ${dec(a)}: ${poly(coefs)}.`,
      )
    },
    (c) => {
      const n = c.int(5, 16)
      return c.num(
        `Quanto é a soma de todos os números da linha ${n} do triângulo de Pascal?`,
        2 ** n,
        `C(${n}, 0) + … + C(${n}, ${n}) = (1 + 1)${sup(n)} = ${thousands(2 ** n)}.`,
      )
    },
  ],
})
