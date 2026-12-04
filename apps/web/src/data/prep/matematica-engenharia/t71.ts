import { dec, factor, minusX, poly } from '../kit'
import { topic } from './topic'

// Topic 71: continuity. Theme from OpenStax Precalculus 2e (CC BY 4.0), section 12.3; written from scratch.

const KINDS = ['Removível (buraco)', 'Salto', 'Infinita (assíntota vertical)'] as const

export default topic({
  id: 't71',
  intro: [
    'Uma função f é contínua em x = a quando três coisas acontecem: f(a) existe, lim (x → a) f(x) existe e os dois são iguais. Intuitivamente, o gráfico passa por a sem levantar o lápis.',
    'Quando falha, há uma descontinuidade. É removível se o limite existe mas f(a) é diferente ou não existe (um «buraco»: redefinir f(a) resolve). É de salto se os limites laterais são finitos mas diferentes. É infinita se algum lateral é ±∞, como numa assíntota vertical.',
    'Polinómios, exponenciais, seno e cosseno são contínuos em todo o ℝ; frações de polinómios, raízes, logaritmos e a tangente são contínuos onde estão definidos. Numa função por ramos, só é preciso verificar os pontos de junção, e é aí que se escolhem parâmetros para a tornar contínua.',
  ],
  rule: 'Contínua em a: f(a) existe, lim (x → a) f(x) existe e lim = f(a) · descontinuidades: removível, de salto, infinita · ramos: igualar os laterais com f(a) na junção.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = x² se x ≤ 2 e 2x se x > 2: 4 = 4, contínua em 2', note: 'Laterais e f(2) iguais.' },
        { text: 'f(x) = (x² − 1)/(x − 1) e f(1) = 5: removível', note: 'O limite é 2, não 5.' },
        { text: 'f(x) = kx + 1 se x ≤ 1 e x² + 3 se x > 1: k + 1 = 4, k = 3', note: 'Igualar na junção.' },
        { text: 'f(x) = 1/(x − 4): infinita em x = 4', note: 'Assíntota vertical.' },
        {
          text: 'f(2) existe, logo f é contínua em 2?',
          note: 'Erro comum: também é preciso que o limite exista e seja igual.',
        },
      ],
    },
  ],
  points: [
    'Contínua: f(a) = lim (x → a) f(x).',
    'Removível, salto ou infinita.',
    'Polinómios: contínuos em ℝ.',
    'Ramos: igualar na junção.',
  ],
  quiz: [
    {
      prompt: 'Para f ser contínua em a, é preciso que…',
      options: ['lim (x → a) f(x) = f(a)', 'f(a) = 0', 'f seja polinomial'],
      answer: 0,
    },
    {
      prompt: 'Laterais finitos mas diferentes num ponto: que descontinuidade é?',
      options: ['Removível', 'De salto', 'Infinita'],
      answer: 1,
    },
    {
      prompt: 'Qual destas funções é contínua em todo o ℝ?',
      options: ['1/x', 'tg x', 'x³ − 2x'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [p, q, a, continuous] = [c.int(-4, 4), c.int(-9, 9), c.int(-3, 3), c.int(0, 1) === 1]
      const s = p * a + q - a * a + (continuous ? 0 : c.int(1, 4))
      return c.ask(
        `f(x) = ${poly([p, q])} se x ≤ ${dec(a)} e f(x) = ${poly([1, 0, s])} se x > ${dec(a)}. f é contínua em x = ${dec(a)}?`,
        continuous ? 'Sim' : 'Não',
        [continuous ? 'Não' : 'Sim'],
        `f(${dec(a)}) = ${dec(p * a + q)} e o limite pela direita é ${dec(a * a + s)}: ${continuous ? 'iguais, é contínua' : 'diferentes, não é contínua'}.`,
      )
    },
    (c) => {
      const [p, q, a] = [c.int(-5, 5), c.int(-9, 9), c.int(-4, 4)]
      const k = p * a + q - a * a
      return c.num(
        `f(x) = ${poly([p, q])} se x < ${dec(a)} e f(x) = x² + k se x ≥ ${dec(a)}. Para que valor de k é f contínua?`,
        k,
        `Na junção: ${factor(a)}² + k = ${dec(p * a + q)}, logo k = ${dec(p * a + q)} − ${a * a} = ${dec(k)}.`,
      )
    },
    (c) => {
      const a = c.int(1, 9) * c.pick([1, -1] as const)
      return c.num(
        `f(x) = (x² − ${a * a}) / (${minusX(a)}) para x ≠ ${dec(a)} e f(${dec(a)}) = k. Para que valor de k é f contínua em ${dec(a)}?`,
        2 * a,
        `O limite é lim (${minusX(-a)}) = ${dec(2 * a)}; f(${dec(a)}) tem de ser igual.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(-6, 6), c.int(-6, 6)]
      const other = b === a ? b + 2 : b
      const [low, high] = a < other ? [a, other] : [other, a]
      return c.ask(
        `Em que pontos não é contínua f(x) = (x + 10) / ((${minusX(a)})(${minusX(other)}))?`,
        `x = ${dec(low)} e x = ${dec(high)}`,
        [`Só em x = ${dec(low)}`, `Só em x = ${dec(high)}`, 'É contínua em ℝ', `x = −10`],
        `Fora do domínio, onde o denominador se anula: x = ${dec(low)} e x = ${dec(high)}.`,
      )
    },
    (c) => {
      const kind = c.pick(KINDS)
      const a = c.int(-5, 5)
      const text =
        kind === 'Removível (buraco)'
          ? `os dois laterais valem ${dec(a + 3)} mas f(${dec(a)}) = ${dec(a + 4)}`
          : kind === 'Salto'
            ? `lim (x → ${dec(a)}⁻) f(x) = ${dec(a + 3)} e lim (x → ${dec(a)}⁺) f(x) = ${dec(a + 5)}`
            : `lim (x → ${dec(a)}⁺) f(x) = +∞`
      return c.ask(
        `Em x = ${dec(a)}, ${text}. Que descontinuidade é?`,
        kind,
        [...KINDS],
        kind === 'Removível (buraco)'
          ? 'O limite existe mas é diferente de f(a): removível.'
          : kind === 'Salto'
            ? 'Laterais finitos e diferentes: salto.'
            : 'Um lateral infinito: assíntota vertical.',
      )
    },
    (c) => {
      const a = c.int(-9, 9)
      return c.ask(
        `Em que intervalo é contínua f(x) = √(${minusX(a)})?`,
        `[${dec(a)}, +∞[`,
        [`]${dec(a)}, +∞[`, `]−∞, ${dec(a)}]`, 'ℝ'],
        `A raiz é contínua onde está definida: ${minusX(a)} ≥ 0 ⇔ x ≥ ${dec(a)}.`,
      )
    },
    (c) => {
      const a = c.int(1, 5) * c.pick([1, -1] as const)
      return c.num(
        `f(x) = (x³ ${a < 0 ? '+' : '−'} ${Math.abs(a ** 3)}) / (${minusX(a)}) para x ≠ ${dec(a)}. Que valor deve ter f(${dec(a)}) para f ser contínua?`,
        3 * a * a,
        `x³ − a³ = (x − a)(x² + ax + a²); o limite é 3a² = ${3 * a * a}.`,
      )
    },
    (c) => {
      // Not −1: there every k works.
      const a = c.pick([1, 2, 3, 4, 5, 6, -2, -3, -4, -5] as const)
      return c.num(
        `f(x) = kx + 1 se x ≤ ${dec(a)} e f(x) = x² − k se x > ${dec(a)}. Para que valor de k é f contínua?`,
        a - 1,
        `k × ${factor(a)} + 1 = ${a * a} − k ⇔ k(${dec(a)} + 1) = ${a * a - 1} ⇔ k = ${dec(a - 1)}.`,
      )
    },
    (c) => {
      const [a, jump] = [c.int(-4, 4), c.int(1, 6)]
      return c.num(
        `f(x) = ${minusX(-a)} se x < ${dec(a)} e f(x) = ${poly([1, a + jump])} se x ≥ ${dec(a)}. De quanto é o salto em x = ${dec(a)}?`,
        jump,
        `Pela esquerda ${dec(2 * a)}, pela direita ${dec(2 * a + jump)}: o salto é ${jump}.`,
      )
    },
  ],
})
