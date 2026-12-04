import { poly } from '../kit'
import { topic } from './topic'

// Topic 10: special products. Theme from College Algebra 2e (CC BY 4.0), section 1.4; written from scratch.

export default topic({
  id: 't10',
  intro: [
    'Alguns produtos aparecem tantas vezes que vale a pena sabê-los de cor: os produtos notáveis. Saem da distributiva: (a + b)² = (a + b)(a + b) = a² + ab + ba + b² = a² + 2ab + b².',
    'Da mesma forma, (a − b)² = a² − 2ab + b², e (a + b)(a − b) = a² − b², porque os termos do meio se anulam. Este último chama-se diferença de quadrados.',
    'O erro mais caro dos exames é escrever (a + b)² = a² + b², esquecendo o termo 2ab. Confirma com números: (3 + 4)² = 49, mas 3² + 4² = 25. Bem usados, os produtos notáveis também servem para fazer contas de cabeça: 52 × 48 = (50 + 2)(50 − 2) = 2500 − 4 = 2496.',
  ],
  rule: '(a + b)² = a² + 2ab + b² · (a − b)² = a² − 2ab + b² · (a + b)(a − b) = a² − b².',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '(x + 5)² = x² + 10x + 25', note: '2 × x × 5 = 10x.' },
        { text: '(2x − 3)² = 4x² − 12x + 9', note: 'O quadrado de 2x é 4x²; 2 × 2x × 3 = 12x.' },
        { text: '(x + 7)(x − 7) = x² − 49', note: 'Diferença de quadrados.' },
        {
          text: '99² = (100 − 1)² = 10 000 − 200 + 1 = 9801',
          note: 'Conta de cabeça com um produto notável.',
        },
        { text: '(x + 3)² ≠ x² + 9', note: 'Erro comum: esquecer o 2ab = 6x.' },
      ],
    },
  ],
  points: [
    '(a + b)² = a² + 2ab + b²: não esqueças o 2ab.',
    '(a − b)² = a² − 2ab + b²: o último termo é sempre +.',
    '(a + b)(a − b) = a² − b².',
    'Na dúvida, confirma com números pequenos.',
  ],
  quiz: [
    { prompt: 'Quanto é (x + 3)²?', options: ['x² + 9', 'x² + 6x + 9', 'x² + 3x + 9'], answer: 1 },
    { prompt: 'Quanto é (x − 2)(x + 2)?', options: ['x² − 4', 'x² + 4', 'x² − 4x − 4'], answer: 0 },
    { prompt: 'Quanto é (2x)²?', options: ['2x²', '4x', '4x²'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const a = c.int(2, 12)
      return c.ask(
        `Desenvolve (${poly([1, a])})².`,
        poly([1, 2 * a, a * a]),
        [poly([1, 0, a * a]), poly([1, a, a * a]), poly([1, 2 * a, 2 * a])],
        `a² + 2ab + b²: x² + 2 × x × ${a} + ${a}².`,
      )
    },
    (c) => {
      const a = c.int(2, 12)
      return c.ask(
        `Desenvolve (${poly([1, -a])})².`,
        poly([1, -2 * a, a * a]),
        [poly([1, 0, -a * a]), poly([1, -2 * a, -a * a]), poly([1, 0, a * a])],
        `a² − 2ab + b²: o último termo, ${a}² = ${a * a}, é positivo.`,
      )
    },
    (c) => {
      const a = c.int(2, 15)
      return c.ask(
        `Desenvolve (${poly([1, a])})(${poly([1, -a])}).`,
        poly([1, 0, -a * a]),
        [poly([1, -2 * a, a * a]), poly([1, 0, a * a]), poly([1, -a, -a * a])],
        `Diferença de quadrados: x² − ${a}² = ${poly([1, 0, -a * a])}.`,
      )
    },
    (c) => {
      const [k, a] = [c.int(2, 5), c.int(1, 7) * c.pick([1, -1] as const)]
      return c.ask(
        `Desenvolve (${poly([k, a])})².`,
        poly([k * k, 2 * k * a, a * a]),
        [poly([k, 2 * k * a, a * a]), poly([k * k, k * a, a * a]), poly([k * k, 0, a * a])],
        `(${k}x)² = ${k * k}x² e 2 × ${k}x × (${a}) = ${poly([2 * k * a, 0])}.`,
      )
    },
    (c) => {
      const [a, sign] = [c.int(1, 9), c.pick([1, -1] as const)]
      const n = 100 + sign * a
      return c.num(
        `Calcula ${n}² de cabeça, com (100 ${sign > 0 ? '+' : '−'} ${a})².`,
        n * n,
        `10 000 ${sign > 0 ? '+' : '−'} ${200 * a} + ${a * a} = ${n * n}.`,
      )
    },
    (c) => {
      const [m, a] = [10 * c.int(3, 9), c.int(1, 6)]
      return c.num(
        `Calcula ${m + a} × ${m - a} de cabeça.`,
        m * m - a * a,
        `(${m} + ${a})(${m} − ${a}) = ${m}² − ${a}² = ${m * m} − ${a * a} = ${m * m - a * a}.`,
      )
    },
    (c) => {
      const a = c.int(2, 12)
      return c.num(
        `Que número falta para x² + __x + ${a * a} ser o quadrado de (x + ${a})?`,
        2 * a,
        `O termo do meio é 2 × ${a} = ${2 * a}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(2, 9), c.int(2, 9)]
      return c.num(
        `(${a} + ${b})² e ${a}² + ${b}² não são iguais. Qual é a diferença entre eles?`,
        2 * a * b,
        `(${a} + ${b})² = ${(a + b) ** 2} e ${a}² + ${b}² = ${a * a + b * b}: falta o 2ab = ${2 * a * b}.`,
      )
    },
    (c) => {
      const a = c.int(2, 9)
      return c.ask(
        `Simplifica (${poly([1, a])})² − (${poly([1, -a])})².`,
        poly([4 * a, 0]),
        ['0', poly([2, 0, 2 * a * a]), poly([2 * a, 0])],
        `(x² + ${2 * a}x + ${a * a}) − (x² − ${2 * a}x + ${a * a}) = ${poly([4 * a, 0])}.`,
      )
    },
  ],
})
