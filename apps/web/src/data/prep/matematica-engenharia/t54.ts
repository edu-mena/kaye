import { dec, point, poly, terms } from '../kit'
import { topic } from './topic'

// Topic 54: the circle. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 8.1 and Algebra and
// Trigonometry 2e, section 12.1; written from scratch.

/** "(x − 2)²", or "x²" when the shift is zero. */
const square = (shift: number, variable: string) =>
  shift === 0 ? `${variable}²` : `(${poly([1, -shift], variable)})²`

/** "(x − a)² + (y − b)² = r²", with r² worked out. */
const equation = (a: number, b: number, r2: number) => `${square(a, 'x')} + ${square(b, 'y')} = ${r2}`

/** The general form "x² + y² − 6x + 4y − 12 = 0" of the circle with centre (a, b) and F = f. */
const general = (a: number, b: number, f: number) =>
  `x² + y² ${terms([
    [-2 * a, 'x'],
    [-2 * b, 'y'],
    [f, ''],
  ])
    .replace(/^(?!−)/, '+ ')
    .replace(/^−/, '− ')} = 0`

/** Steps with a whole distance: (dx, dy, d). */
const STEPS = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [4, 3, 5],
  [0, 5, 5],
  [7, 0, 7],
] as const

export default topic({
  id: 't54',
  intro: [
    'A circunferência de centro C(a, b) e raio r é o conjunto dos pontos que estão à distância r de C. Pela fórmula da distância, P(x, y) está nela quando (x − a)² + (y − b)² = r². É a equação reduzida: o centro lê-se com os sinais trocados, e o raio é a raiz do segundo membro.',
    'Ao desenvolver os quadrados fica a forma geral x² + y² + Dx + Ey + F = 0. Para voltar à reduzida, completa-se o quadrado: o centro é (−D/2, −E/2) e r² = (D/2)² + (E/2)² − F.',
    'Para saber onde fica um ponto, substitui-o no primeiro membro: menos que r² é interior, igual é sobre a circunferência, mais é exterior. Se [AB] é um diâmetro, o centro é o ponto médio de A e B e o raio metade de AB.',
  ],
  rule: '(x − a)² + (y − b)² = r²: centro (a, b), raio r · forma geral x² + y² + Dx + Ey + F = 0: centro (−D/2, −E/2), r² = (D/2)² + (E/2)² − F · ponto: < r² interior, = r² sobre, > r² exterior.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '(x − 3)² + (y + 1)² = 49: centro (3, −1), raio 7', note: 'Sinais trocados; r = √49.' },
        { text: 'Centro (−2, 5) e raio 4: (x + 2)² + (y − 5)² = 16', note: 'O raio entra ao quadrado.' },
        {
          text: 'x² + y² − 6x + 4y − 12 = 0: centro (3, −2), r² = 9 + 4 + 12 = 25',
          note: 'Completar o quadrado.',
        },
        { text: 'Ponto (1, 1) em x² + y² = 4: 1 + 1 = 2 < 4, interior', note: 'Substituir e comparar.' },
        {
          text: '(x − 2)² + (y + 3)² = 25: centro (−2, 3)?',
          note: 'Erro comum: os sinais do centro são os opostos dos da equação.',
        },
      ],
    },
  ],
  points: [
    'Centro (a, b): sinais trocados na equação.',
    'O segundo membro é r², não r.',
    'Forma geral: centro (−D/2, −E/2).',
    'Posição de um ponto: substitui e compara com r².',
  ],
  quiz: [
    {
      prompt: 'Qual é o centro de (x − 2)² + (y + 3)² = 25?',
      options: ['(2, −3)', '(−2, 3)', '(2, 3)'],
      answer: 0,
    },
    { prompt: 'Qual é o raio de (x − 2)² + (y + 3)² = 25?', options: ['25', '5', '√5'], answer: 1 },
    { prompt: 'Qual é o raio de x² + y² = 9?', options: ['9', '81', '3'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, b, r] = [
        c.int(1, 9) * c.pick([1, -1] as const),
        c.int(1, 9) * c.pick([1, -1] as const),
        c.int(1, 9),
      ]
      return c.ask(
        `Qual é o centro da circunferência ${equation(a, b, r * r)}?`,
        point(a, b),
        [point(-a, -b), point(-a, b), point(a, -b)],
        `Na forma (x − a)² + (y − b)² = r², o centro é (a, b): ${point(a, b)}.`,
      )
    },
    (c) => {
      const [a, b, r] = [c.int(-9, 9), c.int(-9, 9), c.int(2, 12)]
      return c.num(
        `Qual é o raio da circunferência ${equation(a, b, r * r)}?`,
        r,
        `r² = ${r * r}, logo r = √${r * r} = ${r}.`,
      )
    },
    (c) => {
      const [a, b, r] = [
        c.int(1, 9) * c.pick([1, -1] as const),
        c.int(1, 9) * c.pick([1, -1] as const),
        c.int(2, 9),
      ]
      return c.ask(
        `Qual é a equação da circunferência de centro ${point(a, b)} e raio ${r}?`,
        equation(a, b, r * r),
        [equation(-a, -b, r * r), equation(a, b, r), equation(-a, -b, r)],
        `(x − a)² + (y − b)² = r² com a = ${dec(a)}, b = ${dec(b)} e r² = ${r * r}.`,
      )
    },
    (c) => {
      const [[dx, dy, r], a, b, on] = [c.pick(STEPS), c.int(-5, 5), c.int(-5, 5), c.int(0, 1) === 1]
      const [x, y] = [a + dx, b + (on ? dy : dy + 1)]
      const value = (x - a) ** 2 + (y - b) ** 2
      return c.ask(
        `O ponto ${point(x, y)} pertence à circunferência ${equation(a, b, r * r)}?`,
        on ? 'Sim' : 'Não',
        [on ? 'Não' : 'Sim'],
        `Substituindo: ${(x - a) ** 2} + ${(y - b) ** 2} = ${value}, ${on ? 'igual' : 'diferente'} de ${r * r}.`,
      )
    },
    (c) => {
      const [a, b, r] = [
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(1, 8),
      ]
      const f = a * a + b * b - r * r
      return c.ask(
        `Qual é o centro da circunferência ${general(a, b, f)}?`,
        point(a, b),
        [point(-a, -b), point(-2 * a, -2 * b), point(2 * a, 2 * b)],
        `Centro (−D/2, −E/2) = (${dec(a)}, ${dec(b)}).`,
      )
    },
    (c) => {
      const [a, b, r] = [
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(1, 8),
      ]
      const f = a * a + b * b - r * r
      return c.num(
        `Qual é o raio da circunferência ${general(a, b, f)}?`,
        r,
        `Centro (${dec(a)}, ${dec(b)}); r² = ${a * a} + ${b * b} − ${f < 0 ? `(${dec(f)})` : f} = ${r * r}, logo r = ${r}.`,
      )
    },
    (c) => {
      const [[dx, dy, r], a, b] = [c.pick(STEPS), c.int(-5, 5), c.int(-5, 5)]
      return c.ask(
        `Qual é a equação da circunferência de centro ${point(a, b)} que passa por ${point(a + dx, b - dy)}?`,
        equation(a, b, r * r),
        [equation(a, b, r), equation(-a, -b, r * r), equation(a + dx, b - dy, r * r)],
        `O raio é a distância do centro ao ponto: √(${dx * dx} + ${dy * dy}) = ${r}, e r² = ${r * r}.`,
      )
    },
    (c) => {
      const [r, x, y] = [c.int(2, 8), c.int(-9, 9), c.int(-9, 9)]
      const value = x * x + y * y
      const where = value < r * r ? 'No interior' : value === r * r ? 'Sobre a circunferência' : 'No exterior'
      return c.ask(
        `Onde fica o ponto ${point(x, y)} em relação à circunferência x² + y² = ${r * r}?`,
        where,
        ['No interior', 'Sobre a circunferência', 'No exterior'],
        `${dec(x)}² + ${dec(y)}² = ${value}, ${value < r * r ? 'menor' : value === r * r ? 'igual' : 'maior'} que ${r * r}.`,
      )
    },
    (c) => {
      const [[dx, dy, d], x, y] = [
        c.pick([
          [6, 8, 10],
          [8, 6, 10],
          [10, 24, 26],
          [0, 8, 8],
          [6, 0, 6],
        ] as const),
        c.int(-5, 5),
        c.int(-5, 5),
      ]
      const [a, b, r] = [x + dx / 2, y + dy / 2, d / 2]
      return c.ask(
        `[AB] é um diâmetro, com A${point(x, y)} e B${point(x + dx, y + dy)}. Qual é a equação da circunferência?`,
        equation(a, b, r * r),
        [equation(a, b, d * d), equation(-a, -b, r * r), equation(x, y, r * r)],
        `Centro no ponto médio ${point(a, b)}; raio ${d}/2 = ${r}, r² = ${r * r}.`,
      )
    },
  ],
})
