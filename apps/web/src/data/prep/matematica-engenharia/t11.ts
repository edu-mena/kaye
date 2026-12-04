import { dec, poly } from '../kit'
import { topic } from './topic'

// Topic 11: factoring. Theme from College Algebra 2e (CC BY 4.0), section 1.5; written from scratch.

/** Coprime pairs, so a factored expression is complete. */
const COPRIME = [
  [2, 3],
  [3, 2],
  [2, 5],
  [3, 4],
  [4, 3],
  [5, 2],
  [3, 5],
  [5, 3],
  [4, 5],
] as const

export default topic({
  id: 't11',
  intro: [
    'Fatorizar é o caminho inverso da distributiva: escrever uma soma como um produto. 6x + 9 = 3(2x + 3). Serve para simplificar frações algébricas e, sobretudo, para resolver equações, porque um produto só é zero quando um dos fatores é zero.',
    'Há três ferramentas, por esta ordem: (1) pôr em evidência o fator comum (o maior número e a maior potência da letra que dividem todos os termos); (2) a diferença de quadrados, a² − b² = (a − b)(a + b); (3) o trinómio quadrado perfeito, a² ± 2ab + b² = (a ± b)².',
    'Fatoriza sempre até ao fim: 2x² − 18 = 2(x² − 9) = 2(x − 3)(x + 3). E confirma desenvolvendo: o produto tem de voltar a dar a expressão inicial. Atenção: x² + 9 (uma soma de quadrados) não se fatoriza nos números reais.',
  ],
  rule: 'Primeiro o fator comum · a² − b² = (a − b)(a + b) · a² + 2ab + b² = (a + b)² · a² − 2ab + b² = (a − b)² · A × B = 0 ⇔ A = 0 ou B = 0.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '12x + 18 = 6(2x + 3)', note: 'O maior divisor comum de 12 e 18 é 6.' },
        { text: '5x² − 15x = 5x(x − 3)', note: 'Põe-se em evidência o número e a letra.' },
        { text: 'x² − 25 = (x − 5)(x + 5)', note: 'Diferença de quadrados.' },
        { text: 'x² − 8x + 16 = (x − 4)²', note: '16 = 4² e 8x = 2 × x × 4.' },
        { text: '(x − 2)(x + 7) = 0 ⇔ x = 2 ou x = −7', note: 'Erro comum: dar só uma solução.' },
      ],
    },
  ],
  points: [
    'Começa sempre pelo fator comum.',
    'a² − b² = (a − b)(a + b); a² + b² não se fatoriza.',
    'Trinómio quadrado perfeito: confirma o termo do meio, 2ab.',
    'Um produto é zero quando algum fator é zero.',
  ],
  quiz: [
    { prompt: 'Fatoriza x² − 9.', options: ['(x − 3)²', '(x − 3)(x + 3)', '(x − 9)(x + 1)'], answer: 1 },
    { prompt: 'Fatoriza 6x + 9.', options: ['3(2x + 3)', '6(x + 9)', '3(2x + 9)'], answer: 0 },
    { prompt: 'Fatoriza x² + 10x + 25.', options: ['(x + 25)²', '(x + 5)(x − 5)', '(x + 5)²'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [[a, b], k] = [c.pick(COPRIME), c.int(2, 9)]
      return c.ask(
        `Fatoriza ${poly([k * a, k * b])}.`,
        `${k}(${poly([a, b])})`,
        [`${k}(${poly([k * a, b])})`, `${a}(${poly([k, k * b])})`, `${k}(${poly([a, -b])})`],
        `O maior divisor comum de ${k * a} e ${k * b} é ${k}.`,
      )
    },
    (c) => {
      const [a, b] = c.pick(COPRIME)
      return c.ask(
        `Fatoriza ${poly([a, b, 0])}.`,
        `x(${poly([a, b])})`,
        [`x²(${poly([a, b])})`, `${a}x(${poly([1, b])})`, `x(${poly([a, b, 1])})`],
        `Os dois termos têm x: põe-se o x em evidência e fica ${poly([a, b])}.`,
      )
    },
    (c) => {
      const a = c.int(2, 12)
      return c.ask(
        `Fatoriza ${poly([1, 0, -a * a])}.`,
        `(${poly([1, -a])})(${poly([1, a])})`,
        [`(${poly([1, -a])})²`, `(${poly([1, a])})²`, `(${poly([1, -a * a])})(${poly([1, 1])})`],
        `Diferença de quadrados: x² − ${a}² = (x − ${a})(x + ${a}).`,
      )
    },
    (c) => {
      const [k, a] = [c.int(2, 5), c.int(1, 9)]
      return c.ask(
        `Fatoriza ${poly([k * k, 0, -a * a])}.`,
        `(${poly([k, -a])})(${poly([k, a])})`,
        [`(${poly([k, -a])})²`, `(${poly([k * k, -a])})(${poly([1, a])})`, `${k}(${poly([k, 0, -a * a])})`],
        `${k * k}x² = (${k}x)² e ${a * a} = ${a}²: diferença de quadrados.`,
      )
    },
    (c) => {
      const a = c.int(2, 10)
      return c.ask(
        `Fatoriza ${poly([1, 2 * a, a * a])}.`,
        `(${poly([1, a])})²`,
        [`(${poly([1, 2 * a])})²`, `(${poly([1, a])})(${poly([1, -a])})`, `(${poly([1, a * a])})²`],
        `${a * a} = ${a}² e ${2 * a}x = 2 × x × ${a}: é (x + ${a})².`,
      )
    },
    (c) => {
      const a = c.int(2, 10)
      return c.ask(
        `Fatoriza ${poly([1, -2 * a, a * a])}.`,
        `(${poly([1, -a])})²`,
        [`(${poly([1, a])})²`, `(${poly([1, -a])})(${poly([1, a])})`, `(${poly([1, -2 * a])})²`],
        `${a * a} = ${a}² e o termo do meio é −2 × x × ${a}: é (x − ${a})².`,
      )
    },
    (c) => {
      const a = c.int(51, 99)
      const b = 100 - a
      return c.num(
        `Calcula ${a}² − ${b}² sem calcular os quadrados.`,
        (a - b) * 100,
        `(${a} − ${b})(${a} + ${b}) = ${a - b} × 100 = ${(a - b) * 100}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(1, 9), c.int(1, 9)]
      return c.ask(
        `Resolve (${poly([1, -a])})(${poly([1, b])}) = 0.`,
        `x = ${a} ou x = ${dec(-b)}`,
        [`x = ${dec(-a)} ou x = ${b}`, `x = ${a}`, `x = ${dec(-b)}`],
        `Um produto é zero quando um fator é zero: x − ${a} = 0 ou x + ${b} = 0.`,
      )
    },
    (c) => {
      const [k, a] = [c.int(2, 6), c.int(2, 7)]
      return c.ask(
        `Fatoriza completamente ${poly([k, 0, -k * a * a])}.`,
        `${k}(${poly([1, -a])})(${poly([1, a])})`,
        [`${k}(${poly([1, -a])})²`, `${k}(${poly([1, 0, -a * a])})`, `(${poly([k, -a])})(${poly([1, a])})`],
        `Fator comum ${k}: ${k}(x² − ${a * a}); depois a diferença de quadrados.`,
      )
    },
  ],
})
