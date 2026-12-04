import { dec, factor, frac, poly, terms } from '../kit'
import { topic } from './topic'

// Topic 74: the derivative from the definition and the derivative function. Theme from OpenStax Precalculus 2e
// (CC BY 4.0), section 12.4; written from scratch.

export default topic({
  id: 't74',
  intro: [
    'A derivada de f em a é f′(a) = lim (h → 0) (f(a + h) − f(a)) / h, quando o limite existe e é finito; diz-se então que f é diferenciável em a. Fazendo o mesmo para cada x obtém-se uma nova função, a função derivada f′(x).',
    'Pela definição: (mx + b)′ = m (o declive), (x²)′ = 2x, (x³)′ = 3x², (1/x)′ = −1/x² e (√x)′ = 1/(2√x). O método é sempre o mesmo: desenvolver f(x + h) − f(x), simplificar o h do denominador e só depois fazer h → 0.',
    'Uma função pode ser contínua sem ser diferenciável: |x| tem um «bico» em 0, e os limites laterais da TVM são −1 e 1, por isso f′(0) não existe. Ao contrário, toda a função diferenciável é contínua.',
  ],
  rule: 'f′(a) = lim (h → 0) (f(a + h) − f(a)) / h · (mx + b)′ = m · (x²)′ = 2x · (x³)′ = 3x² · (1/x)′ = −1/x² · (√x)′ = 1/(2√x) · diferenciável ⇒ contínua (não o contrário).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = 3x² + 1: (3(x + h)² − 3x²)/h = 6x + 3h → 6x', note: 'f′(x) = 6x.' },
        {
          text: 'f(x) = 1/x: (1/(x + h) − 1/x)/h = −1/(x(x + h)) → −1/x²',
          note: 'Reduzir ao mesmo denominador.',
        },
        { text: 'f(x) = √x: f′(4) = 1/(2 × 2) = 1/4', note: 'Conjugado na definição.' },
        { text: 'f(x) = |x| em 0: laterais −1 e 1', note: 'Contínua, mas sem derivada em 0.' },
        {
          text: 'Fazer h = 0 logo no início: 0/0',
          note: 'Erro comum: primeiro simplifica, depois o limite.',
        },
      ],
    },
  ],
  points: [
    'Definição: desenvolver, simplificar h, limite.',
    'Afim: a derivada é o declive.',
    '(x²)′ = 2x, (1/x)′ = −1/x², (√x)′ = 1/(2√x).',
    'Bico: contínua mas sem derivada.',
  ],
  quiz: [
    { prompt: 'Qual é a derivada de f(x) = 5x − 3?', options: ['5', '−3', '5x'], answer: 0 },
    { prompt: 'Qual é a derivada de x²?', options: ['x', '2x', '2x²'], answer: 1 },
    {
      prompt: 'f(x) = |x| é diferenciável em 0?',
      options: ['Sim, f′(0) = 0', 'Sim, f′(0) = 1', 'Não'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m, b] = [c.int(1, 12) * c.pick([1, -1] as const), c.int(-9, 9)]
      return c.num(
        `Pela definição, qual é f′(x) para f(x) = ${poly([m, b])}?`,
        m,
        `(${dec(m)}(x + h) ${b < 0 ? '−' : '+'} ${Math.abs(b)} − (${poly([m, b])})) / h = ${dec(m)}h / h = ${dec(m)}.`,
      )
    },
    (c) => {
      const [a, b, x0] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-6, 6), c.int(-4, 4)]
      return c.num(
        `Para f(x) = ${poly([a, b, 0])}, a definição dá f′(x) = ${poly([2 * a, b])}. Quanto é f′(${dec(x0)})?`,
        2 * a * x0 + b,
        `${dec(2 * a)} × ${factor(x0)}${b === 0 ? '' : ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}`} = ${dec(2 * a * x0 + b)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-9, 9)]
      return c.ask(
        `Pela definição, (f(x + h) − f(x))/h para f(x) = ${poly([a, 0, b])} simplifica-se em ${terms([
          [2 * a, 'x'],
          [a, 'h'],
        ])}. Qual é f′(x)?`,
        poly([2 * a, 0]),
        [poly([a, 0]), poly([2 * a, b]), poly([2 * a, a])],
        `Com h → 0 o termo em h desaparece: f′(x) = ${poly([2 * a, 0])}.`,
      )
    },
    (c) => {
      const a = c.int(1, 9) * c.pick([1, -1] as const)
      return c.ask(
        `Para f(x) = 1/x, quanto é f′(${dec(a)})?`,
        frac(-1, a * a),
        [frac(1, a * a), frac(-1, a), frac(-2, a ** 3)],
        `f′(x) = −1/x², logo f′(${dec(a)}) = −1/${a * a}.`,
      )
    },
    (c) => {
      const s = c.int(1, 10)
      return c.ask(
        `Para f(x) = √x, quanto é f′(${s * s})?`,
        frac(1, 2 * s),
        [frac(1, s), frac(s, 2), frac(1, 2 * s * s)],
        `f′(x) = 1/(2√x): 1/(2 × ${s}) = ${frac(1, 2 * s)}.`,
      )
    },
    (c) => {
      const a = c.int(1, 6) * c.pick([1, -1] as const)
      return c.num(
        `Para f(x) = x³, a definição dá f′(x) = 3x². Qual é o declive da tangente ao gráfico em x = ${dec(a)}?`,
        3 * a * a,
        `f′(${dec(a)}) = 3 × ${a * a} = ${3 * a * a}.`,
      )
    },
    (c) => {
      const [a, side] = [c.int(-5, 5), c.pick(['⁺', '⁻'] as const)]
      return c.num(
        `Para f(x) = |${poly([1, -a])}|, quanto é o limite lateral lim (h → 0${side}) (f(${dec(a)} + h) − f(${dec(a)}))/h?`,
        side === '⁺' ? 1 : -1,
        `f(${dec(a)}) = 0 e f(${dec(a)} + h) = |h|; |h|/h = ${side === '⁺' ? '1 para h > 0' : '−1 para h < 0'}.`,
      )
    },
    (c) => {
      const kind = c.pick(['corner', 'smooth', 'jump'] as const)
      const a = c.int(-4, 4)
      const text =
        kind === 'corner'
          ? `f(x) = |${poly([1, -a])}|`
          : kind === 'smooth'
            ? `f(x) = (${poly([1, -a])})²`
            : `f(x) = 0 se x < ${dec(a)} e f(x) = 1 se x ≥ ${dec(a)}`
      return c.ask(
        `${text}. Em x = ${dec(a)}, f é…`,
        kind === 'corner'
          ? 'Contínua mas não diferenciável'
          : kind === 'smooth'
            ? 'Diferenciável'
            : 'Descontínua (logo não diferenciável)',
        ['Contínua mas não diferenciável', 'Diferenciável', 'Descontínua (logo não diferenciável)'],
        kind === 'corner'
          ? 'Tem um bico: laterais da TVM −1 e 1.'
          : kind === 'smooth'
            ? `f′(x) = 2(${poly([1, -a])}), que existe em todo o lado; f′(${dec(a)}) = 0.`
            : 'Dá um salto: nem é contínua, e sem continuidade não há derivada.',
      )
    },
    (c) => {
      const [x1, m, b, gap] = [
        c.int(-4, 2),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(-9, 9),
        c.int(1, 4),
      ]
      return c.num(
        `A reta tangente ao gráfico de f em x = ${dec(x1)} passa pelos pontos (${dec(x1)}, ${dec(m * x1 + b)}) e (${dec(x1 + gap)}, ${dec(m * (x1 + gap) + b)}). Quanto é f′(${dec(x1)})?`,
        m,
        `f′(${dec(x1)}) é o declive da tangente: ${dec(m * gap)} / ${gap} = ${dec(m)}.`,
      )
    },
  ],
})
