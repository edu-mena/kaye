import { gcd, sup } from '../kit'
import { topic } from './topic'

// Topic 4: roots and radicals. Theme from OpenStax Prealgebra 2e (CC BY 4.0), section 9.1, and College Algebra 2e,
// section 1.3; written from scratch.

/** Numbers with no square factor, so k√m is already simplified. */
const FREE = [2, 3, 5, 6, 7, 10, 11] as const

/** k√m written the usual way: "√3", "5√3". */
const root = (k: number, m: number) => `${k === 1 ? '' : k}√${m}`

/** Pairs k√m with all different values (k²m = 12, 18, 20, 32, 27, 28, 50, 45). */
const COMPARE = [
  [2, 3],
  [3, 2],
  [2, 5],
  [4, 2],
  [3, 3],
  [2, 7],
  [5, 2],
  [3, 5],
] as const

export default topic({
  id: 't04',
  intro: [
    'A raiz quadrada de a (√a) é o número não negativo que, ao quadrado, dá a: √49 = 7 porque 7² = 49. A raiz cúbica (∛a) é o número que, ao cubo, dá a: ∛8 = 2. Uma raiz é uma potência de expoente fracionário: ⁿ√a = a^(1/n) e ⁿ√(aᵐ) = a^(m/n).',
    'Para simplificar √72, procura-se o maior quadrado que divide 72: 72 = 36 × 2, por isso √72 = √36 × √2 = 6√2. Só se somam radicais com o mesmo radicando (2√3 + 5√3 = 7√3), como se somam "3 maçãs + 2 maçãs".',
    'Racionalizar é tirar a raiz do denominador: multiplica-se em cima e em baixo pela raiz que lá está, e a fração fica igual. Atenção: a raiz não se distribui pela soma. √(9 + 16) = √25 = 5, e não 3 + 4.',
  ],
  rule: '√(a × b) = √a × √b · √(a/b) = √a / √b · ⁿ√(aᵐ) = a^(m/n) · a/√b = a√b / b. A raiz de uma soma não é a soma das raízes.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '√50 = √(25 × 2) = 5√2', note: 'Tirar para fora o maior quadrado.' },
        { text: '√8 + √18 = 2√2 + 3√2 = 5√2', note: 'Simplificar primeiro, depois somar.' },
        { text: '6/√3 = 6√3/3 = 2√3', note: 'Racionalizar: multiplicar por √3/√3.' },
        { text: '8^(2/3) = (∛8)² = 2² = 4', note: 'Expoente fracionário: raiz e depois potência.' },
        { text: '√(9 + 16) = 5 ≠ 3 + 4', note: 'Erro comum: tirar a raiz de cada parcela.' },
      ],
    },
  ],
  points: [
    'Simplificar: tirar para fora da raiz o maior quadrado.',
    'Só se somam radicais com o mesmo radicando.',
    'Racionalizar: multiplicar em cima e em baixo pela raiz do denominador.',
    '√(a + b) ≠ √a + √b.',
  ],
  quiz: [
    { prompt: 'Qual é a forma simplificada de √12?', options: ['3√2', '2√3', '4√3'], answer: 1 },
    { prompt: 'Quanto é 3√5 + 2√5?', options: ['5√5', '5√10', '6√5'], answer: 0 },
    { prompt: 'Quanto é √(36 + 64)?', options: ['14', '100', '10'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [k, m] = [c.int(2, 6), c.pick(FREE)]
      return c.ask(
        `Simplifica √${k * k * m}.`,
        root(k, m),
        [root(m, k), root(k * k, m), `√${k * m}`],
        `${k * k * m} = ${k * k} × ${m}, e √${k * k} = ${k}.`,
      )
    },
    (c) => {
      const n = c.int(11, 25)
      return c.num(`Calcula √${n * n}.`, n, `${n}² = ${n * n}.`)
    },
    (c) => {
      const [a, b, m] = [c.int(2, 9), c.int(2, 9), c.pick(FREE)]
      return c.ask(
        `Quanto é ${root(a, m)} + ${root(b, m)}?`,
        root(a + b, m),
        [root(a + b, 2 * m), root(a * b, m), `√${(a + b) * m}`],
        `O mesmo radicando: somam-se os coeficientes, ${a} + ${b} = ${a + b}.`,
      )
    },
    (c) => {
      const [k, j, m] = [c.int(2, 5), c.int(2, 5), c.pick([2, 3, 5] as const)]
      return c.ask(
        `Quanto é √${k * k * m} + √${j * j * m}?`,
        root(k + j, m),
        [`√${k * k * m + j * j * m}`, root(k * j, m), root(k + j, 2 * m)],
        `Simplifica cada uma: ${root(k, m)} + ${root(j, m)} = ${root(k + j, m)}.`,
      )
    },
    (c) => {
      const [m, q] = [c.pick(FREE), c.int(2, 5)]
      return c.num(
        `Calcula √${m} × √${m * q * q}.`,
        m * q,
        `√${m} × √${m * q * q} = √${m * m * q * q} = ${m} × ${q} = ${m * q}.`,
      )
    },
    (c) => {
      const [a, m] = [c.int(2, 12), c.pick(FREE)]
      const g = gcd(a, m)
      const top = root(a / g, m)
      const right = m / g === 1 ? top : `${top}/${m / g}`
      return c.ask(
        `Racionaliza ${a}/√${m}.`,
        right,
        [`${root(a, m)}/${m * m}`, `${a}/${m}`, root(a * m, m)],
        `Multiplica em cima e em baixo por √${m}: ${a}√${m}/${m}${g > 1 ? `, e simplifica por ${g}` : ''}.`,
      )
    },
    (c) => {
      const n = c.int(2, 6)
      return c.num(`Calcula ∛${n ** 3}.`, n, `${n}³ = ${n ** 3}.`)
    },
    (c) => {
      const [r, n, m] = [c.int(2, 4), c.int(2, 3), c.int(1, 3)]
      return c.num(
        `Calcula ${r ** n}^(${m}/${n}).`,
        r ** m,
        `Raiz de índice ${n} de ${r ** n} é ${r}; depois ${r}${sup(m)} = ${r ** m}.`,
      )
    },
    (c) => {
      const [a, b, h] = c.pick([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [8, 15, 17],
        [9, 12, 15],
        [7, 24, 25],
      ] as const)
      return c.num(
        `Calcula √(${a}² + ${b}²).`,
        h,
        `${a * a} + ${b * b} = ${h * h} e √${h * h} = ${h}. Não é ${a} + ${b}: a raiz não se distribui pela soma.`,
      )
    },
    (c) => {
      const first = c.int(0, COMPARE.length - 1)
      const second = (first + c.int(1, COMPARE.length - 1)) % COMPARE.length
      const [k, m] = COMPARE[first] ?? COMPARE[0]
      const [j, n] = COMPARE[second] ?? COMPARE[1]
      const [left, right] = [root(k, m), root(j, n)]
      return c.ask(
        `Qual é o maior: ${left} ou ${right}?`,
        k * k * m > j * j * n ? left : right,
        [k * k * m > j * j * n ? right : left, 'São iguais'],
        `Põe tudo dentro da raiz: ${left} = √${k * k * m} e ${right} = √${j * j * n}.`,
      )
    },
  ],
})
