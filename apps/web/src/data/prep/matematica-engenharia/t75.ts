import { dec, derive, evaluate, factor, frac, poly, sup } from '../kit'
import { topic } from './topic'

// Topic 75: differentiation rules (power, sum, constant multiple) and the basic derivatives. Written from scratch by
// Kayé; the rules are standard.

/** The derivatives every exam asks for. */
const BASICS = [
  ['sen x', 'cos x'],
  ['cos x', '−sen x'],
  ['eˣ', 'eˣ'],
  ['ln x', '1/x'],
  ['tg x', '1/cos² x'],
] as const

export default topic({
  id: 't75',
  intro: [
    'Não é preciso usar a definição de cada vez: há regras. A regra da potência diz que (xⁿ)′ = n xⁿ⁻¹ («baixa o expoente e tira-lhe 1»), e vale para qualquer expoente real: (1/x)′ = (x⁻¹)′ = −x⁻², (√x)′ = (x^(1/2))′ = 1/(2√x). A derivada de uma constante é 0.',
    'A derivada é linear: (f + g)′ = f′ + g′ e (c × f)′ = c × f′. Por isso um polinómio deriva-se termo a termo: (4x³ − 2x + 7)′ = 12x² − 2. Derivando outra vez obtém-se a segunda derivada f″, que mede como varia o declive.',
    'Derivadas básicas a saber de cor: (sen x)′ = cos x, (cos x)′ = −sen x, (eˣ)′ = eˣ, (ln x)′ = 1/x, (tg x)′ = 1/cos² x (ângulos em radianos).',
  ],
  rule: '(c)′ = 0 · (xⁿ)′ = n xⁿ⁻¹ · (f + g)′ = f′ + g′ · (c f)′ = c f′ · (sen x)′ = cos x · (cos x)′ = −sen x · (eˣ)′ = eˣ · (ln x)′ = 1/x.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '(5x⁴)′ = 20x³', note: '5 × 4 = 20, expoente 3.' },
        { text: '(2x³ − 6x² + x − 9)′ = 6x² − 12x + 1', note: 'Termo a termo; a constante desaparece.' },
        { text: '(3/x)′ = −3/x²', note: '3x⁻¹ → −3x⁻².' },
        { text: 'f(x) = x³: f″(x) = 6x', note: 'Derivar duas vezes.' },
        { text: '(x⁵)′ = 5x⁵?', note: 'Erro comum: o expoente também desce 1, fica 5x⁴.' },
      ],
    },
  ],
  points: [
    '(xⁿ)′ = n xⁿ⁻¹.',
    'Constante: 0.',
    'Polinómios: termo a termo.',
    'sen → cos, cos → −sen, eˣ → eˣ, ln x → 1/x.',
  ],
  quiz: [
    { prompt: 'Qual é a derivada de x³?', options: ['3x²', 'x²', '3x³'], answer: 0 },
    { prompt: 'Qual é a derivada de 7?', options: ['7', '0', '1'], answer: 1 },
    { prompt: 'Qual é a derivada de sen x?', options: ['−cos x', '−sen x', 'cos x'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, n] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(2, 9)]
      const right = poly([a * n, ...Array.from({ length: n - 1 }, () => 0)])
      return c.ask(
        `Qual é a derivada de ${poly([a, ...Array.from({ length: n }, () => 0)])}?`,
        right,
        [
          poly([a * n, ...Array.from({ length: n }, () => 0)]),
          poly([a, ...Array.from({ length: n - 1 }, () => 0)]),
          poly([a * (n - 1), ...Array.from({ length: n - 2 }, () => 0)]),
        ],
        `Baixa o ${n} e tira-lhe 1: ${dec(a)} × ${n} = ${dec(a * n)}, expoente ${n - 1}.`,
      )
    },
    (c) => {
      const coefs = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-9, 9), c.int(-9, 9), c.int(-9, 9)]
      const right = poly(derive(coefs))
      return c.ask(
        `Qual é a derivada de f(x) = ${poly(coefs)}?`,
        right,
        [poly([...derive(coefs), coefs[3]]), poly(coefs.slice(0, 3)), poly([...derive(coefs), 0])],
        `Termo a termo: ${right}.`,
      )
    },
    (c) => {
      const [coefs, x0] = [
        [c.int(1, 4) * c.pick([1, -1] as const), c.int(-6, 6), c.int(-9, 9), c.int(-9, 9)],
        c.int(-3, 3),
      ]
      const slope = evaluate(derive(coefs), x0)
      return c.num(
        `f(x) = ${poly(coefs)}. Quanto é f′(${dec(x0)})?`,
        slope,
        `f′(x) = ${poly(derive(coefs))}, e f′(${dec(x0)}) = ${dec(slope)}.`,
      )
    },
    (c) => {
      const [k, a] = [c.int(1, 12) * c.pick([1, -1] as const), c.int(1, 5) * c.pick([1, -1] as const)]
      return c.ask(
        `f(x) = ${dec(k)}/x. Quanto é f′(${dec(a)})?`,
        frac(-k, a * a),
        [frac(k, a * a), frac(-k, a), frac(-k, 2 * a)],
        `f(x) = ${dec(k)}x⁻¹, f′(x) = ${dec(-k)}x⁻² = ${dec(-k)}/x²; f′(${dec(a)}) = ${dec(-k)}/${a * a} = ${frac(-k, a * a)}.`,
      )
    },
    (c) => {
      const [k, s] = [c.int(1, 6), c.int(1, 9)]
      return c.ask(
        `f(x) = ${k === 1 ? '' : k}√x. Quanto é f′(${s * s})?`,
        frac(k, 2 * s),
        [frac(k, s), frac(1, 2 * s * k), frac(k * s, 2)],
        `f′(x) = ${k}/(2√x): ${k}/(2 × ${s}) = ${frac(k, 2 * s)}.`,
      )
    },
    (c) => {
      const [coefs, x0] = [
        [c.int(1, 3) * c.pick([1, -1] as const), c.int(-6, 6), c.int(-9, 9), c.int(-9, 9)],
        c.int(-3, 3),
      ]
      const second = derive(derive(coefs))
      return c.num(
        `f(x) = ${poly(coefs)}. Quanto é a segunda derivada f″(${dec(x0)})?`,
        evaluate(second, x0),
        `f′(x) = ${poly(derive(coefs))}, f″(x) = ${poly(second)}; f″(${dec(x0)}) = ${dec(evaluate(second, x0))}.`,
      )
    },
    (c) => {
      const [k, n] = [c.int(1, 6), c.int(1, 4)]
      return c.ask(
        `Qual é a derivada de ${k}/x${n === 1 ? '' : sup(n)}?`,
        `${dec(-k * n)}/x${sup(n + 1)}`,
        [
          `${dec(k * n)}/x${sup(n + 1)}`,
          `${dec(-k * n)}/x${n === 1 ? '' : sup(n - 1)}`,
          `${k}/x${sup(n + 1)}`,
        ],
        `${k}x${sup(-n)} → ${dec(-k * n)}x${sup(-n - 1)} = ${dec(-k * n)}/x${sup(n + 1)}.`,
      )
    },
    (c) => {
      const [fn, right] = c.pick(BASICS)
      return c.ask(
        `Qual é a derivada de ${fn}?`,
        right,
        BASICS.map(([, derivative]) => derivative),
        `(${fn})′ = ${right}: é das que se sabem de cor.`,
      )
    },
    (c) => {
      const [a, x0] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-6, 6)]
      const b = -2 * a * x0
      return c.num(
        `f(x) = ${poly([a, b, c.int(-9, 9)])}. Em que x é f′(x) = 0?`,
        x0,
        `f′(x) = ${poly([2 * a, b])} = 0 ⇔ x = ${dec(-b)} / ${factor(2 * a)} = ${dec(x0)}.`,
      )
    },
  ],
})
