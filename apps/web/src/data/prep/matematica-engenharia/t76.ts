import { dec, factor, frac, poly, sup } from '../kit'
import { topic } from './topic'

// Topic 76: product and quotient rules. Written from scratch by Kayé; the rules are standard.

const two = (value: number) => Math.round(value * 100) / 100

export default topic({
  id: 't76',
  intro: [
    'A derivada de um produto não é o produto das derivadas. A regra do produto é (u × v)′ = u′ × v + u × v′: deriva-se um fator de cada vez, mantendo o outro. Por exemplo, (x² × sen x)′ = 2x sen x + x² cos x.',
    'A regra do quociente é (u / v)′ = (u′ × v − u × v′) / v², com v ≠ 0. A ordem no numerador importa (primeiro u′v), e o denominador é o quadrado de v. Um caso útil: (1/v)′ = −v′/v².',
    'Com estas regras deriva-se, por exemplo, a tangente: tg x = sen x / cos x dá (cos² x + sen² x)/cos² x = 1/cos² x. Nos exames muitas vezes só se dão os valores de u, v, u′ e v′ num ponto: basta substituir na regra.',
  ],
  rule: '(u v)′ = u′ v + u v′ · (u / v)′ = (u′ v − u v′) / v² · (1/v)′ = −v′ / v² · (tg x)′ = 1/cos² x.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '(x eˣ)′ = eˣ + x eˣ = (1 + x) eˣ', note: 'Produto.' },
        { text: '((x + 1)/(x − 1))′ = ((x − 1) − (x + 1))/(x − 1)² = −2/(x − 1)²', note: 'Quociente.' },
        {
          text: 'u(2) = 3, u′(2) = 1, v(2) = 4, v′(2) = −2: (uv)′(2) = 4 − 6 = −2',
          note: 'Substituir na regra.',
        },
        { text: '(x ln x)′ = ln x + 1', note: 'x × 1/x = 1.' },
        { text: '(x² sen x)′ = 2x cos x?', note: 'Erro comum: multiplicar as derivadas.' },
      ],
    },
  ],
  points: [
    '(uv)′ = u′v + uv′.',
    '(u/v)′ = (u′v − uv′)/v².',
    'No quociente, a ordem conta.',
    'Com valores num ponto: substitui.',
  ],
  quiz: [
    {
      prompt: 'Qual é a regra do produto?',
      options: ['(uv)′ = u′v + uv′', '(uv)′ = u′v′', '(uv)′ = u′v − uv′'],
      answer: 0,
    },
    {
      prompt: 'Qual é o denominador na regra do quociente (u/v)′?',
      options: ['v', 'v²', 'u²'],
      answer: 1,
    },
    { prompt: 'Qual é a derivada de x eˣ?', options: ['eˣ', 'x eˣ', '(1 + x) eˣ'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [u, du, v, dv] = [c.int(-6, 6), c.int(-6, 6), c.int(-6, 6), c.int(-6, 6)]
      return c.num(
        `Em x = 2: u = ${dec(u)}, u′ = ${dec(du)}, v = ${dec(v)} e v′ = ${dec(dv)}. Quanto é (u × v)′ em x = 2?`,
        du * v + u * dv,
        `u′v + uv′ = ${dec(du)} × ${factor(v)} + ${dec(u)} × ${factor(dv)} = ${dec(du * v + u * dv)}.`,
      )
    },
    (c) => {
      const [u, du, v, dv] = [c.int(-6, 6), c.int(-6, 6), c.pick([1, 2, -2, 4, 5] as const), c.int(-6, 6)]
      const value = (du * v - u * dv) / (v * v)
      return c.num(
        `Em x = 1: u = ${dec(u)}, u′ = ${dec(du)}, v = ${dec(v)} e v′ = ${dec(dv)}. Quanto é (u / v)′ em x = 1? (decimal)`,
        value,
        `(u′v − uv′)/v² = (${dec(du * v)} − ${factor(u * dv)}) / ${v * v} = ${dec(value)}.`,
        0.001,
      )
    },
    (c) => {
      const [p, q, a] = [c.int(-9, 9), c.int(-9, 9), c.int(-5, 5)]
      return c.num(
        `f(x) = (${poly([1, p])})(${poly([1, q])}). Usa a regra do produto: quanto é f′(${dec(a)})?`,
        2 * a + p + q,
        `f′(x) = (${poly([1, q])}) + (${poly([1, p])}) = ${poly([2, p + q])}; em ${dec(a)}: ${dec(2 * a + p + q)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(1, 6) * c.pick([1, -1] as const), c.int(-9, 9)]
      return c.num(
        `f(x) = (${poly([a, b])}) eˣ. Quanto é f′(0)?`,
        a + b,
        `f′(x) = ${dec(a)}eˣ + (${poly([a, b])})eˣ; em 0: ${dec(a)} + ${factor(b)} = ${dec(a + b)}.`,
      )
    },
    (c) => {
      const [a, b, cc, d, x0] = [c.int(1, 5), c.int(-6, 6), c.int(1, 3), c.int(-6, 6), c.int(-3, 3)]
      const bottom = cc * x0 + d === 0 ? d + 1 : d
      const det = a * bottom - b * cc
      const den = cc * x0 + bottom
      return c.num(
        `f(x) = (${poly([a, b])}) / (${poly([cc, bottom])}). Quanto é f′(${dec(x0)})? (2 casas decimais)`,
        two(det / (den * den)),
        `f′(x) = (${a}(${poly([cc, bottom])}) − ${cc}(${poly([a, b])})) / (${poly([cc, bottom])})² = ${dec(det)} / (${poly([cc, bottom])})²; em ${dec(x0)}: ${dec(det)} / ${den * den} ≈ ${dec(two(det / (den * den)))}.`,
        0.011,
      )
    },
    (c) => {
      const k = c.int(1, 9)
      return c.num(
        `f(x) = x ln x. Quanto é f′(e${k === 1 ? '' : sup(k)})?`,
        k + 1,
        `f′(x) = ln x + x × 1/x = ln x + 1; ln(e${k === 1 ? '' : sup(k)}) = ${k}, logo ${k + 1}.`,
      )
    },
    (c) => {
      const [angle, value] = c.pick([
        ['0', 1],
        ['π/4', 2],
        ['π/3', 4],
        ['π/6', 4 / 3],
      ] as const)
      return c.num(
        `Quanto é a derivada de tg x em x = ${angle}? (2 casas decimais)`,
        two(value),
        `(tg x)′ = 1/cos² x; em ${angle}, 1/cos² = ${dec(two(value))}.`,
        0.011,
      )
    },
    (c) => {
      const [u, du] = [c.int(-6, 6), c.int(-6, 6)]
      return c.num(
        `Em x = 3: u = ${dec(u)} e u′ = ${dec(du)}. Usa a regra do produto em u × u: quanto é (u²)′ em x = 3?`,
        2 * u * du,
        `(u × u)′ = u′u + uu′ = 2uu′ = 2 × ${factor(u)} × ${factor(du)} = ${dec(2 * u * du)}.`,
      )
    },
    (c) => {
      const [v, dv] = [c.pick([1, 2, -2, 4, 5, -5] as const), c.int(-9, 9)]
      return c.ask(
        `Em x = 0: v = ${dec(v)} e v′ = ${dec(dv)}. Quanto é (1/v)′ em x = 0?`,
        frac(-dv, v * v),
        [frac(dv, v * v), frac(-dv, v), frac(-1, v * v)],
        `(1/v)′ = −v′/v² = ${frac(-dv, 1)}/${v * v} = ${frac(-dv, v * v)}.`,
      )
    },
  ],
})
