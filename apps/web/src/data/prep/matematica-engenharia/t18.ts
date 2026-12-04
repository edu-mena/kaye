import { dec, poly } from '../kit'
import { topic } from './topic'

// Topic 18: the domain of a function. Theme from College Algebra 2e (CC BY 4.0), section 3.2; written from scratch.

/** "x − 3", "x + 2", or "x" for r = 0. */
const minus = (r: number) => poly([1, -r])

export default topic({
  id: 't18',
  intro: [
    'O domínio de uma função é o conjunto dos x para os quais a expressão faz sentido. Quando não se diz nada, é o maior conjunto possível dentro dos números reais (ℝ).',
    'Nos exames só há duas proibições a procurar. Um denominador não pode ser zero: em f(x) = 1/(x − 3), tira-se o 3, e o domínio é ℝ \\ {3}. O que está dentro de uma raiz quadrada não pode ser negativo: em f(x) = √(x − 3), exige-se x − 3 ≥ 0, ou seja, [3, +∞[.',
    'Se a raiz estiver no denominador, o radicando tem de ser estritamente positivo (> 0), porque também não pode dar zero. Os polinómios (sem denominadores nem raízes) têm domínio ℝ. Quando há várias condições, o domínio é a interseção de todas.',
  ],
  rule: 'Denominador ≠ 0 · radicando de raiz quadrada ≥ 0 · raiz no denominador: radicando > 0 · polinómios: domínio ℝ · várias condições: interseção.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = 5/(x + 2): x ≠ −2, domínio ℝ \\ {−2}', note: 'O denominador não pode ser zero.' },
        {
          text: 'g(x) = √(6 − 2x): 6 − 2x ≥ 0 ⇔ x ≤ 3, domínio ]−∞, 3]',
          note: 'Dividir por −2 troca o sentido.',
        },
        { text: 'h(x) = 1/(x² − 9): x ≠ 3 e x ≠ −3', note: 'x² − 9 = 0 tem duas soluções.' },
        {
          text: 'k(x) = 1/√(x − 1): x − 1 > 0, domínio ]1, +∞[',
          note: 'Raiz em baixo: estritamente positivo.',
        },
        {
          text: 'f(x) = √(x − 4): domínio [4, +∞[, não ]4, +∞[',
          note: 'Erro comum: esquecer que √0 = 0 existe.',
        },
      ],
    },
  ],
  points: [
    'Procura denominadores e raízes; o resto não restringe.',
    'Denominador: tira os valores que o anulam.',
    'Raiz quadrada: radicando ≥ 0; se estiver em baixo, > 0.',
    'Várias condições ao mesmo tempo: interseção.',
  ],
  quiz: [
    { prompt: 'Qual é o domínio de f(x) = 1/x?', options: ['ℝ \\ {0}', 'ℝ', '[0, +∞['], answer: 0 },
    { prompt: 'Qual é o domínio de f(x) = √x?', options: ['ℝ', '[0, +∞[', ']0, +∞['], answer: 1 },
    { prompt: 'Qual é o domínio de f(x) = 1/(x − 2)?', options: ['ℝ \\ {−2}', 'ℝ', 'ℝ \\ {2}'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, r] = [c.int(1, 9), c.int(-9, 9) || 4]
      return c.ask(
        `Qual é o domínio de f(x) = ${a}/(${minus(r)})?`,
        `ℝ \\ {${dec(r)}}`,
        [`ℝ \\ {${dec(-r)}}`, `]${dec(r)}, +∞[`, 'ℝ'],
        `${minus(r)} = 0 quando x = ${dec(r)}: é o único valor a tirar.`,
      )
    },
    (c) => {
      const r = c.int(-9, 9) || 2
      return c.ask(
        `Qual é o domínio de f(x) = √(${minus(r)})?`,
        `[${dec(r)}, +∞[`,
        [`]${dec(r)}, +∞[`, `]−∞, ${dec(r)}]`, `[${dec(-r)}, +∞[`],
        `${minus(r)} ≥ 0 ⇔ x ≥ ${dec(r)}, e o ${dec(r)} entra porque √0 = 0.`,
      )
    },
    (c) => {
      const a = c.int(-9, 9) || 5
      return c.ask(
        `Qual é o domínio de f(x) = √(${poly([-1, a])})?`,
        `]−∞, ${dec(a)}]`,
        [`[${dec(a)}, +∞[`, `]−∞, ${dec(a)}[`, `]−∞, ${dec(-a)}]`],
        `${poly([-1, a])} ≥ 0 ⇔ −x ≥ ${dec(-a)} ⇔ x ≤ ${dec(a)} (o sentido troca).`,
      )
    },
    (c) => {
      const [k, r] = [c.int(2, 6), c.int(-6, 9) || 3]
      return c.ask(
        `Qual é o domínio de f(x) = √(${poly([k, -k * r])})?`,
        `[${dec(r)}, +∞[`,
        [`[${dec(k * r)}, +∞[`, `]${dec(r)}, +∞[`, `]−∞, ${dec(r)}]`],
        `${poly([k, -k * r])} ≥ 0 ⇔ ${k}x ≥ ${dec(k * r)} ⇔ x ≥ ${dec(r)}.`,
      )
    },
    (c) => {
      const a = c.int(1, 9)
      return c.ask(
        `Qual é o domínio de f(x) = 1/(${poly([1, 0, -a * a])})?`,
        `ℝ \\ {${dec(-a)}, ${a}}`,
        [`ℝ \\ {${a}}`, `ℝ \\ {${a * a}}`, 'ℝ'],
        `x² − ${a * a} = 0 ⇔ x = ${a} ou x = ${dec(-a)}: tiram-se os dois.`,
      )
    },
    (c) => {
      const r = c.int(-9, 9) || 1
      return c.ask(
        `Qual é o domínio de f(x) = 1/√(${minus(r)})?`,
        `]${dec(r)}, +∞[`,
        [`[${dec(r)}, +∞[`, `ℝ \\ {${dec(r)}}`, `]−∞, ${dec(r)}[`],
        `A raiz está no denominador: ${minus(r)} > 0 ⇔ x > ${dec(r)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(-3, 13), c.int(-3, 13)]
      const second = b === a ? a + 1 : b
      const inside = [a, second].filter((value) => value >= 0 && value <= 10).length
      return c.num(
        `Quantos números inteiros de 0 a 10 ficam fora do domínio de f(x) = 1/((${minus(a)})(${minus(second)}))?`,
        inside,
        `Saem x = ${dec(a)} e x = ${dec(second)}; de 0 a 10 estão ${inside} deles.`,
      )
    },
    (c) => {
      const r = c.int(-5, 5)
      const s = r + c.int(1, 6)
      return c.ask(
        `Qual é o domínio de f(x) = √(${minus(r)}) + 1/(${minus(s)})?`,
        `[${dec(r)}, ${dec(s)}[ ∪ ]${dec(s)}, +∞[`,
        [`[${dec(r)}, +∞[`, `]${dec(r)}, ${dec(s)}[ ∪ ]${dec(s)}, +∞[`, `ℝ \\ {${dec(s)}}`],
        `As duas condições: x ≥ ${dec(r)} (raiz) e x ≠ ${dec(s)} (denominador).`,
      )
    },
    (c) => {
      const [a, b, k] = [c.int(1, 5), c.int(-9, 9), c.int(-9, 9)]
      return c.ask(
        `Qual é o domínio de f(x) = ${poly([a, b, k])}?`,
        'ℝ',
        ['ℝ \\ {0}', '[0, +∞[', `ℝ \\ {${dec(k)}}`],
        'É um polinómio: sem denominadores nem raízes, qualquer número real serve.',
      )
    },
  ],
})
