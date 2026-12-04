import { dec, derive, evaluate, poly } from '../kit'
import { topic } from './topic'

// Topic 79: monotonicity, extrema and concavity. Written from scratch by Kayé; the results are standard.

/** f(x) = x³ − 3p²x + k, with critical points ±p. */
const cubic = (p: number, k: number) => [1, 0, -3 * p * p, k]

export default topic({
  id: 't79',
  intro: [
    'O sinal da derivada diz como a função varia: onde f′(x) > 0, f é crescente; onde f′(x) < 0, é decrescente. Os pontos onde f′(x) = 0 (pontos críticos) são os candidatos a máximo ou mínimo local.',
    'Num ponto crítico, se f′ passa de positiva a negativa há um máximo local; de negativa a positiva, um mínimo. Outra forma é a segunda derivada: f″(a) < 0 dá máximo (concavidade para baixo), f″(a) > 0 dá mínimo (concavidade para cima). Onde f″ muda de sinal há um ponto de inflexão.',
    'Num intervalo fechado [a, b], o máximo e o mínimo absolutos estão nos pontos críticos de dentro ou nos extremos do intervalo: calcula-se f em todos e compara-se.',
  ],
  rule: 'f′ > 0: crescente · f′ < 0: decrescente · f′(a) = 0 e f″(a) < 0: máximo · f″(a) > 0: mínimo · f″ muda de sinal: inflexão · em [a, b]: comparar críticos e extremos.',
  extra: [
    {
      type: 'table',
      caption: 'f(x) = x³ − 3x: f′(x) = 3x² − 3 = 3(x − 1)(x + 1)',
      head: ['x', ']−∞, −1[', '−1', ']−1, 1[', '1', ']1, +∞['],
      rows: [
        ['f′(x)', '+', '0', '−', '0', '+'],
        ['f(x)', '↗', 'máx. 2', '↘', 'mín. −2', '↗'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = −x² + 6x: f′ = 0 em x = 3, máximo f(3) = 9', note: 'Parábola para baixo.' },
        { text: 'x³ − 3x: máximo local em −1, mínimo em 1', note: 'Tabela de sinais.' },
        { text: 'x³ − 6x² + 1: inflexão em x = 2', note: 'f″(x) = 6x − 12.' },
        { text: 'x² em [−1, 3]: mínimo 0 (em 0), máximo 9 (em 3)', note: 'Comparar crítico e extremos.' },
        {
          text: 'f′(a) = 0, logo há extremo em a?',
          note: 'Erro comum: x³ tem f′(0) = 0 e não tem extremo em 0.',
        },
      ],
    },
  ],
  points: [
    'Sinal de f′: cresce ou decresce.',
    'f′ = 0: candidato a extremo.',
    'f″ < 0 máximo; f″ > 0 mínimo.',
    'Intervalo fechado: ver também os extremos.',
  ],
  quiz: [
    {
      prompt: 'Se f′(x) > 0 num intervalo, f nesse intervalo é…',
      options: ['crescente', 'decrescente', 'constante'],
      answer: 0,
    },
    {
      prompt: 'f′(a) = 0 e f″(a) > 0. Em a há…',
      options: ['um máximo local', 'um mínimo local', 'um ponto de inflexão'],
      answer: 1,
    },
    { prompt: 'Qual é o valor máximo de f(x) = −x² + 4?', options: ['−4', '0', '4'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [p, k, max] = [c.int(1, 4), c.int(-9, 9), c.int(0, 1) === 1]
      return c.num(
        `f(x) = ${poly(cubic(p, k))}. Em que abcissa tem f um ${max ? 'máximo' : 'mínimo'} local?`,
        max ? -p : p,
        `f′(x) = 3x² − ${3 * p * p} = 0 ⇔ x = ±${p}. f″(x) = 6x: f″(−${p}) < 0 (máximo), f″(${p}) > 0 (mínimo).`,
      )
    },
    (c) => {
      const [a, x0, right] = [c.int(1, 4) * c.pick([1, -1] as const), c.int(-5, 5), c.int(0, 1) === 1]
      const coefs = [a, -2 * a * x0, c.int(-9, 9)]
      const growing = a > 0 === right
      return c.ask(
        `f(x) = ${poly(coefs)}. Em ${right ? `]${dec(x0)}, +∞[` : `]−∞, ${dec(x0)}[`}, f é…`,
        growing ? 'Crescente' : 'Decrescente',
        ['Crescente', 'Decrescente', 'Constante'],
        `f′(x) = ${poly(derive(coefs))}, que é ${growing ? 'positiva' : 'negativa'} ${right ? `para x > ${dec(x0)}` : `para x < ${dec(x0)}`}.`,
      )
    },
    (c) => {
      const [x0, k] = [c.int(-6, 6), c.int(-9, 9)]
      const coefs = [-1, 2 * x0, k]
      return c.num(
        `Qual é o valor máximo de f(x) = ${poly(coefs)}?`,
        evaluate(coefs, x0),
        `f′(x) = ${poly(derive(coefs))} = 0 ⇔ x = ${dec(x0)}; f(${dec(x0)}) = ${dec(evaluate(coefs, x0))}.`,
      )
    },
    (c) => {
      const [a, x0, k] = [c.int(1, 4), c.int(-5, 5), c.int(-9, 9)]
      const coefs = [a, -2 * a * x0, k]
      return c.num(
        `Qual é o valor mínimo de f(x) = ${poly(coefs)}?`,
        evaluate(coefs, x0),
        `f′(x) = ${poly(derive(coefs))} = 0 ⇔ x = ${dec(x0)}; f(${dec(x0)}) = ${dec(evaluate(coefs, x0))}.`,
      )
    },
    (c) => {
      // f(x) = x³ + bx² + cx + k, so f′(x) = 3x² + 2bx + c: two roots, one double root, or none.
      const kind = c.pick(['two', 'double', 'none'] as const)
      const b = kind === 'double' ? c.pick([-3, 0, 3] as const) : c.int(-4, 4)
      const linear =
        kind === 'two'
          ? Math.floor((b * b) / 3) - c.int(1, 5)
          : kind === 'double'
            ? (b * b) / 3
            : Math.floor((b * b) / 3) + c.int(1, 5)
      const coefs = [1, b, linear, c.int(-9, 9)]
      const count = kind === 'two' ? 2 : 0
      return c.num(
        `Quantos extremos locais tem f(x) = ${poly(coefs)}?`,
        count,
        `f′(x) = ${poly(derive(coefs))}, com discriminante ${dec(4 * b * b - 12 * linear)}: ${
          kind === 'two'
            ? 'dois zeros onde f′ muda de sinal, logo dois extremos'
            : kind === 'double'
              ? 'um zero duplo, onde f′ não muda de sinal: nenhum extremo'
              : 'f′ nunca se anula: nenhum extremo'
        }.`,
      )
    },
    (c) => {
      const [a, sign] = [c.int(-5, 5), c.pick([1, -1] as const)]
      const second = sign * c.int(1, 9)
      return c.ask(
        `f′(${dec(a)}) = 0 e f″(${dec(a)}) = ${dec(second)}. Em x = ${dec(a)}, f tem…`,
        second < 0 ? 'Um máximo local' : 'Um mínimo local',
        ['Um máximo local', 'Um mínimo local', 'Um ponto de inflexão'],
        `f″ ${second < 0 ? '< 0: concavidade para baixo, máximo' : '> 0: concavidade para cima, mínimo'}.`,
      )
    },
    (c) => {
      const [x0, low, high] = [c.int(-2, 2), c.int(-5, -3), c.int(3, 6)]
      const coefs = [1, -2 * x0, 0]
      const values = [low, x0, high].map((x) => evaluate(coefs, x))
      return c.num(
        `Qual é o máximo absoluto de f(x) = ${poly(coefs)} no intervalo [${dec(low)}, ${dec(high)}]?`,
        Math.max(...values),
        `Crítico em x = ${dec(x0)}. f(${dec(low)}) = ${dec(values[0])}, f(${dec(x0)}) = ${dec(values[1])}, f(${dec(high)}) = ${dec(values[2])}: o maior é ${dec(Math.max(...values))}.`,
      )
    },
    (c) => {
      const [a, x0] = [c.int(1, 3) * c.pick([1, -1] as const), c.int(-4, 4)]
      const coefs = [a, -3 * a * x0, c.int(-9, 9), c.int(-9, 9)]
      return c.num(
        `Em que abcissa tem f(x) = ${poly(coefs)} um ponto de inflexão?`,
        x0,
        `f″(x) = ${poly(derive(derive(coefs)))} = 0 ⇔ x = ${dec(x0)}, e muda de sinal aí.`,
      )
    },
    (c) => {
      const p = c.int(1, 5)
      return c.ask(
        `Em que intervalo é decrescente f(x) = ${poly(cubic(p, 0))}?`,
        `]−${p}, ${p}[`,
        [`]${p}, +∞[`, `]−∞, −${p}[`, `]0, ${p * p * 3}[`],
        `f′(x) = 3x² − ${3 * p * p} = 3(x − ${p})(x + ${p}) < 0 entre as raízes: ]−${p}, ${p}[.`,
      )
    },
  ],
})
