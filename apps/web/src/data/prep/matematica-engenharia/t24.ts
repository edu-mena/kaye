import { dec, poly, ray } from '../kit'
import { topic } from './topic'

// Topic 24: zeros, sign and monotonicity. Theme from College Algebra 2e (CC BY 4.0), sections 3.3 and 4.1; written
// from scratch.

const minus = (r: number) => poly([1, -r])
const MONOTONY = ['Crescente', 'Decrescente', 'Nem crescente nem decrescente'] as const

export default topic({
  id: 't24',
  intro: [
    'Os zeros de uma função são os x em que f(x) = 0: os pontos onde o gráfico corta o eixo dos x. Entre dois zeros seguidos, uma função contínua não muda de sinal. Por isso, para saber onde f é positiva ou negativa, basta encontrar os zeros e testar um valor em cada intervalo, ou fazer um quadro de sinais.',
    'Num produto como (x − 1)(x − 4), cada fator muda de sinal no seu zero, e o produto é positivo quando os fatores têm o mesmo sinal. Fica: positivo antes de 1, negativo entre 1 e 4, positivo depois de 4. Num quociente faz-se igual, mas o zero do denominador nunca entra na solução.',
    'Uma função é crescente num intervalo se, quando x aumenta, f(x) aumenta também; decrescente se f(x) diminui. A taxa média de variação entre a e b, [f(b) − f(a)]/(b − a), diz o ritmo médio: positiva quando, em média, a função sobe.',
  ],
  rule: 'Zeros: f(x) = 0 · entre zeros seguidos, o sinal mantém-se · produto: sinal pelo quadro de sinais · quociente: o zero do denominador fica de fora · TMV = [f(b) − f(a)]/(b − a).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = 2x − 6 > 0 ⇔ x > 3', note: 'Afim de declive positivo: positiva depois do zero.' },
        {
          text: '(x − 1)(x − 4) < 0 ⇔ x ∈ ]1, 4[',
          note: 'Entre os zeros, os fatores têm sinais contrários.',
        },
        { text: '(x − 1)(x − 4) ≥ 0 ⇔ x ∈ ]−∞, 1] ∪ [4, +∞[', note: 'Fora dos zeros, com eles incluídos.' },
        { text: 'f(x) = x²: TMV em [1, 3] = (9 − 1)/(3 − 1) = 4', note: 'O ritmo médio de subida.' },
        {
          text: '(x − 2)/(x − 5) ≤ 0 ⇔ x ∈ [2, 5]?',
          note: 'Erro comum: incluir o 5, que anula o denominador.',
        },
      ],
    },
  ],
  points: [
    'Os zeros dividem a reta em intervalos de sinal constante.',
    'Produto: sinal pelo quadro de sinais; quociente igual, sem o zero de baixo.',
    'Crescente: x aumenta, f(x) aumenta.',
    'TMV = [f(b) − f(a)]/(b − a).',
  ],
  quiz: [
    { prompt: 'Qual é o zero de f(x) = x − 5?', options: ['5', '−5', '0'], answer: 0 },
    { prompt: 'A função f(x) = −x + 2 é…', options: ['crescente', 'decrescente', 'constante'], answer: 1 },
    { prompt: 'Onde é (x − 1)(x − 3) < 0?', options: ['x < 1', 'x > 3', '1 < x < 3'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [m, z] = [c.int(1, 6) * c.pick([1, -1] as const), c.int(-6, 6)]
      return c.ask(
        `Para que valores de x é f(x) = ${poly([m, -m * z])} positiva?`,
        ray(m > 0 ? '>' : '<', z),
        [ray(m > 0 ? '<' : '>', z), ray(m > 0 ? '≥' : '≤', z), ray(m > 0 ? '>' : '<', -z)],
        `O zero é ${dec(z)} e o declive é ${m > 0 ? 'positivo: positiva depois' : 'negativo: positiva antes'} do zero.`,
      )
    },
    (c) => {
      const a = c.int(-6, 4)
      const b = a + c.int(1, 6)
      return c.ask(
        `Resolve (${minus(a)})(${minus(b)}) < 0.`,
        `]${dec(a)}, ${dec(b)}[`,
        [`]−∞, ${dec(a)}[ ∪ ]${dec(b)}, +∞[`, `[${dec(a)}, ${dec(b)}]`, `]${dec(-b)}, ${dec(-a)}[`],
        `Os zeros são ${dec(a)} e ${dec(b)}; entre eles, os fatores têm sinais contrários.`,
      )
    },
    (c) => {
      const a = c.int(-6, 4)
      const b = a + c.int(1, 6)
      return c.ask(
        `Resolve (${minus(a)})(${minus(b)}) ≥ 0.`,
        `]−∞, ${dec(a)}] ∪ [${dec(b)}, +∞[`,
        [`[${dec(a)}, ${dec(b)}]`, `]−∞, ${dec(a)}[ ∪ ]${dec(b)}, +∞[`, `[${dec(b)}, +∞[`],
        `Fora dos zeros os fatores têm o mesmo sinal; o ≥ inclui ${dec(a)} e ${dec(b)}.`,
      )
    },
    (c) => {
      const a = c.int(-6, 4)
      const b = a + c.int(1, 6)
      return c.ask(
        `Resolve (${minus(a)})/(${minus(b)}) ≤ 0.`,
        `[${dec(a)}, ${dec(b)}[`,
        [`[${dec(a)}, ${dec(b)}]`, `]${dec(a)}, ${dec(b)}[`, `]−∞, ${dec(a)}] ∪ ]${dec(b)}, +∞[`],
        `Negativo entre ${dec(a)} e ${dec(b)}; o ${dec(a)} entra (dá 0), o ${dec(b)} não (anula o denominador).`,
      )
    },
    (c) => {
      const kind = c.int(0, 2)
      const start = c.int(-5, 5)
      const steps = [c.int(1, 4), c.int(1, 4), c.int(1, 4), c.int(1, 4)]
      const signs = kind === 0 ? [1, 1, 1, 1] : kind === 1 ? [-1, -1, -1, -1] : [1, 1, -1, -1]
      const values = [start]
      steps.forEach((step, at) => values.push((values.at(-1) ?? start) + step * (signs[at] ?? 1)))
      const answer = MONOTONY[kind] ?? MONOTONY[0]
      return c.ask(
        `Uma função tem ${values.map((value, at) => `f(${at}) = ${dec(value)}`).join(', ')}. Nestes pontos, é…`,
        answer,
        MONOTONY.filter((name) => name !== answer),
        kind === 0
          ? 'Cada valor é maior que o anterior.'
          : kind === 1
            ? 'Cada valor é menor que o anterior.'
            : 'Sobe e depois desce.',
      )
    },
    (c) => {
      const values = [c.int(-9, 9), c.int(-9, 9), c.int(-9, 9), c.int(-9, 9), c.int(-9, 9)]
      const table = values.map((value, at) => `f(${at}) = ${dec(value)}`).join(', ')
      return c.num(
        `Numa tabela, ${table}. Qual é o maior valor de f nestes pontos?`,
        Math.max(...values),
        `O maior dos valores é ${dec(Math.max(...values))}.`,
      )
    },
    (c) => {
      const a = c.int(-4, 4)
      const b = a + c.int(1, 4)
      return c.num(
        `Qual é a taxa média de variação de f(x) = x² entre ${dec(a)} e ${dec(b)}?`,
        a + b,
        `(${b * b} − ${a * a})/(${dec(b)} − (${dec(a)})) = ${b * b - a * a}/${b - a} = ${dec(a + b)}.`,
      )
    },
    (c) => {
      const [a, b, d] = [c.int(-4, 4), c.int(-4, 4), c.int(-4, 4)]
      const count = new Set([a, b, d]).size
      return c.num(
        `Quantos zeros diferentes tem f(x) = (${minus(a)})(${minus(b)})(${minus(d)})?`,
        count,
        `Os zeros são ${dec(a)}, ${dec(b)} e ${dec(d)}; diferentes, são ${count}.`,
      )
    },
    (c) => {
      const a = c.int(-5, 3)
      const b = a + c.int(1, 5)
      const v = c.int(a - 2, b + 2)
      const value = (v - a) * (v - b)
      const answer = value > 0 ? 'Positivo' : value < 0 ? 'Negativo' : 'Zero'
      return c.ask(
        `f(x) = (${minus(a)})(${minus(b)}). Qual é o sinal de f(${dec(v)})?`,
        answer,
        ['Positivo', 'Negativo', 'Zero'].filter((name) => name !== answer),
        `f(${dec(v)}) = (${dec(v - a)}) × (${dec(v - b)}) = ${dec(value)}.`,
      )
    },
  ],
})
