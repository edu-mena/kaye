import { dec, factor, poly, raise, sup } from '../kit'
import { topic } from './topic'

// Topic 77: the chain rule. Written from scratch by Kayé; the rule is standard.

const two = (value: number) => Math.round(value * 100) / 100

/** "3x", or "x" for 1. */
const times = (k: number) => (k === 1 ? 'x' : `${dec(k)}x`)

export default topic({
  id: 't77',
  intro: [
    'Numa função composta, f(g(x)), há uma função «de fora» (f) e uma «de dentro» (g). A regra da cadeia diz que (f(g(x)))′ = f′(g(x)) × g′(x): deriva-se a de fora, deixando a de dentro como está, e multiplica-se pela derivada da de dentro.',
    'Na prática: ((3x + 1)⁵)′ = 5(3x + 1)⁴ × 3; (e^(g(x)))′ = e^(g(x)) × g′(x); (ln g(x))′ = g′(x)/g(x); (sen g(x))′ = cos g(x) × g′(x); (√g(x))′ = g′(x)/(2√g(x)).',
    'O erro mais comum é esquecer o último fator, g′(x). Se a de dentro for só x, g′(x) = 1 e não se nota; com qualquer outra coisa, faz toda a diferença.',
  ],
  rule: '(f(g(x)))′ = f′(g(x)) × g′(x) · (gⁿ)′ = n gⁿ⁻¹ g′ · (eᵍ)′ = eᵍ g′ · (ln g)′ = g′/g · (sen g)′ = cos g × g′ · (√g)′ = g′/(2√g).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '((2x − 1)³)′ = 3(2x − 1)² × 2 = 6(2x − 1)²', note: 'De fora, depois de dentro.' },
        { text: '(e³ˣ)′ = 3e³ˣ', note: 'g′ = 3.' },
        { text: '(ln(x² + 1))′ = 2x/(x² + 1)', note: 'g′/g.' },
        { text: '(sen(5x))′ = 5 cos(5x)', note: 'O 5 sai para fora.' },
        {
          text: '((2x − 1)³)′ = 3(2x − 1)²?',
          note: 'Erro comum: falta multiplicar pela derivada de dentro, 2.',
        },
      ],
    },
  ],
  points: [
    'De fora (com a de dentro igual) × derivada de dentro.',
    '(gⁿ)′ = n gⁿ⁻¹ g′.',
    '(eᵍ)′ = eᵍ g′; (ln g)′ = g′/g.',
    'Não esquecer g′.',
  ],
  quiz: [
    { prompt: 'Qual é a derivada de e²ˣ?', options: ['2e²ˣ', 'e²ˣ', '2xe²ˣ'], answer: 0 },
    { prompt: 'Qual é a derivada de sen(3x)?', options: ['cos(3x)', '3 cos(3x)', '−3 cos(3x)'], answer: 1 },
    { prompt: 'Qual é a derivada de ln(2x)?', options: ['1/(2x)', '2/x', '1/x'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, b, n, x0] = [c.int(1, 3) * c.pick([1, -1] as const), c.int(-4, 4), c.int(2, 4), c.int(-2, 2)]
      const inner = a * x0 + b
      return c.num(
        `f(x) = (${poly([a, b])})${sup(n)}. Quanto é f′(${dec(x0)})?`,
        n * a * inner ** (n - 1),
        `f′(x) = ${n}(${poly([a, b])})${n - 1 === 1 ? '' : sup(n - 1)} × ${factor(a)}; em ${dec(x0)}: ${n} × ${factor(inner)}${n - 1 === 1 ? '' : sup(n - 1)} × ${factor(a)} = ${dec(n * a * inner ** (n - 1))}.`,
      )
    },
    (c) => {
      const k = c.int(2, 9) * c.pick([1, -1] as const)
      return c.ask(
        `Qual é a derivada de e${raise(times(k))}?`,
        `${dec(k)}e${raise(times(k))}`,
        [`e${raise(times(k))}`, `${dec(k)}xe${raise(times(k))}`, `e${raise(times(k - 1))}`],
        `De fora e^(…) fica igual; de dentro dá ${dec(k)}.`,
      )
    },
    (c) => {
      const [a, b, x0] = [c.int(1, 6), c.int(1, 9), c.int(0, 4)]
      return c.num(
        `f(x) = ln(${poly([a, b])}). Quanto é f′(${x0})? (2 casas decimais)`,
        two(a / (a * x0 + b)),
        `f′(x) = ${a}/(${poly([a, b])}); em ${x0}: ${a}/${a * x0 + b} ≈ ${dec(two(a / (a * x0 + b)))}.`,
        0.011,
      )
    },
    (c) => {
      const [k, fn] = [c.int(2, 9), c.pick(['sen', 'cos'] as const)]
      const right = fn === 'sen' ? `${k} cos(${k}x)` : `−${k} sen(${k}x)`
      return c.ask(
        `Qual é a derivada de ${fn}(${k}x)?`,
        right,
        [
          fn === 'sen' ? `cos(${k}x)` : `−sen(${k}x)`,
          fn === 'sen' ? `−${k} cos(${k}x)` : `${k} sen(${k}x)`,
          fn === 'sen' ? `${k} cos x` : `−${k} sen x`,
        ],
        `De fora: ${fn === 'sen' ? 'cos' : '−sen'}(${k}x); vezes a de dentro, ${k}.`,
      )
    },
    (c) => {
      const [a, s, x0] = [c.int(1, 6), c.int(1, 6), c.int(-3, 3)]
      const b = s * s - a * x0
      return c.num(
        `f(x) = √(${poly([a, b])}). Quanto é f′(${dec(x0)})? (decimal)`,
        a / (2 * s),
        `f′(x) = ${a}/(2√(${poly([a, b])})); em ${dec(x0)} a raiz é √${s * s} = ${s}: ${a}/${2 * s} = ${dec(a / (2 * s))}.`,
        0.001,
      )
    },
    (c) => {
      const [g, dg, df] = [c.int(-5, 5), c.int(-6, 6), c.int(-6, 6)]
      return c.num(
        `Sabe-se que g(1) = ${dec(g)}, g′(1) = ${dec(dg)} e f′(${dec(g)}) = ${dec(df)}. Quanto é (f ∘ g)′(1)?`,
        df * dg,
        `(f ∘ g)′(1) = f′(g(1)) × g′(1) = ${dec(df)} × ${factor(dg)} = ${dec(df * dg)}.`,
      )
    },
    (c) => {
      const [cc, n, x0] = [c.int(-3, 3), c.int(2, 3), c.int(-2, 2)]
      const inner = x0 * x0 + cc
      return c.num(
        `f(x) = (${poly([1, 0, cc])})${sup(n)}. Quanto é f′(${dec(x0)})?`,
        n * inner ** (n - 1) * 2 * x0,
        `f′(x) = ${n}(${poly([1, 0, cc])})${n - 1 === 1 ? '' : sup(n - 1)} × 2x; em ${dec(x0)}: ${n} × ${factor(inner)}${n - 1 === 1 ? '' : sup(n - 1)} × ${dec(2 * x0)} = ${dec(n * inner ** (n - 1) * 2 * x0)}.`,
      )
    },
    (c) => {
      const [a, x0] = [c.pick([1, -1, 0.5, 2] as const), c.pick([1, -1, 0.5] as const)]
      const value = 2 * a * x0 * Math.exp(a * x0 * x0)
      return c.num(
        `f(x) = e^(${a === 1 ? '' : a === -1 ? '−' : dec(a)}x²). Quanto é f′(${dec(x0)})? (2 casas decimais)`,
        two(value),
        `f′(x) = ${dec(2 * a)}x × e^(${dec(a)}x²); em ${dec(x0)}: ${dec(2 * a * x0)} × e^${dec(a * x0 * x0)} ≈ ${dec(two(value))}.`,
        0.011,
      )
    },
    (c) => {
      const [cc, x0] = [c.int(1, 9), c.int(-4, 4)]
      return c.num(
        `f(x) = ln(x² + ${cc}). Quanto é f′(${dec(x0)})? (2 casas decimais)`,
        two((2 * x0) / (x0 * x0 + cc)),
        `f′(x) = 2x/(x² + ${cc}); em ${dec(x0)}: ${dec(2 * x0)}/${x0 * x0 + cc} ≈ ${dec(two((2 * x0) / (x0 * x0 + cc)))}.`,
        0.011,
      )
    },
  ],
})
