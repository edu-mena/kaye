import { dec, evaluate, minusX, poly } from '../kit'
import { topic } from './topic'

// Topic 32: the remainder theorem and the roots of a polynomial. Theme from College Algebra 2e (CC BY 4.0), sections
// 5.4 and 5.5; written from scratch.

/** Coefficients of (x − r)(x − s)(x − t). */
const cubic = (r: number, s: number, t: number) => [1, -(r + s + t), r * s + s * t + r * t, -r * s * t]

export default topic({
  id: 't32',
  intro: [
    'O teorema do resto diz que o resto da divisão de um polinómio p(x) por (x − a) é p(a). Não é preciso dividir: basta calcular o valor do polinómio em a. Atenção ao sinal: dividir por (x + 3) é dividir por (x − (−3)), e o resto é p(−3).',
    'Daqui sai a ideia mais útil: se p(a) = 0, então (x − a) é fator de p(x), e a é uma raiz. Com uma raiz conhecida, divide-se por Ruffini e fica um polinómio de grau mais baixo, que muitas vezes já se resolve com a fórmula resolvente.',
    'Para procurar raízes inteiras de um polinómio de coeficientes inteiros (com coeficiente principal 1), só vale a pena testar os divisores do termo independente. Um polinómio de grau n tem, no máximo, n raízes reais.',
  ],
  rule: 'Resto da divisão por (x − a) = p(a) · p(a) = 0 ⇔ (x − a) é fator · raízes inteiras: entre os divisores do termo independente · grau n: no máximo n raízes.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'p(x) = x³ − 2x + 5 por (x − 2): resto p(2) = 8 − 4 + 5 = 9', note: 'Sem dividir.' },
        {
          text: 'p(x) = x³ − 7x + 6: p(1) = 0, logo (x − 1) é fator',
          note: 'Raiz encontrada a testar divisores de 6.',
        },
        {
          text: 'x³ − 7x + 6 = (x − 1)(x² + x − 6) = (x − 1)(x − 2)(x + 3)',
          note: 'Ruffini, depois a fórmula.',
        },
        {
          text: 'x² + bx + 6 divisível por (x − 2): 4 + 2b + 6 = 0, b = −5',
          note: 'Um parâmetro: p(a) = 0.',
        },
        { text: 'Resto por (x + 3) = p(3)?', note: 'Erro comum: é p(−3).' },
      ],
    },
  ],
  points: [
    'O resto da divisão por (x − a) é p(a).',
    'Por (x + a), o resto é p(−a).',
    'p(a) = 0: a é raiz e (x − a) é fator.',
    'Raízes inteiras: divisores do termo independente.',
  ],
  quiz: [
    { prompt: 'O resto da divisão de p(x) por (x − 2) é…', options: ['p(2)', 'p(−2)', 'p(0)'], answer: 0 },
    { prompt: 'Se p(3) = 0, então…', options: ['x + 3 é fator', 'x − 3 é fator', '3 é o resto'], answer: 1 },
    {
      prompt: 'Quais são as raízes de (x − 1)(x + 2)(x − 5)?',
      options: ['−1, 2 e −5', '1, 2 e 5', '1, −2 e 5'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const p = [1, c.int(-4, 4), c.int(-6, 6), c.int(-9, 9)]
      const a = c.int(-3, 3) || 2
      return c.num(
        `Qual é o resto da divisão de ${poly(p)} por ${minusX(a)}?`,
        evaluate(p, a),
        `Teorema do resto: p(${dec(a)}) = ${dec(evaluate(p, a))}.`,
      )
    },
    (c) => {
      const p = [1, c.int(-4, 4), c.int(-6, 6), c.int(-9, 9)]
      const a = c.int(1, 3)
      return c.num(
        `Qual é o resto da divisão de ${poly(p)} por ${minusX(-a)}?`,
        evaluate(p, -a),
        `${minusX(-a)} = x − (${dec(-a)}): o resto é p(${dec(-a)}) = ${dec(evaluate(p, -a))}.`,
      )
    },
    (c) => {
      const [r, s, t, a] = [c.int(-4, 4), c.int(-4, 4), c.int(-4, 4), c.int(-4, 4)]
      const p = cubic(r, s, t)
      const holds = evaluate(p, a) === 0
      return c.ask(
        `${minusX(a)} é fator de ${poly(p)}?`,
        holds ? 'Sim' : 'Não',
        [holds ? 'Não' : 'Sim'],
        `p(${dec(a)}) = ${dec(evaluate(p, a))}: ${holds ? 'é zero, por isso é fator' : 'não é zero, por isso não é fator'}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(-5, 5) || 2, c.int(-6, 6)]
      return c.num(
        `Para que valor de k o polinómio ${poly([1, b, 0])} + k é divisível por ${minusX(a)}?`,
        -(a * a + a * b),
        `p(${dec(a)}) = ${a * a} ${a * b < 0 ? '−' : '+'} ${Math.abs(a * b)} + k = 0 ⇔ k = ${dec(-(a * a + a * b))}.`,
      )
    },
    (c) => {
      const [r, s, t] = [c.int(-4, 4) || 1, c.int(-4, 4), c.int(-4, 4)]
      return c.num(
        `${dec(r)} é raiz de ${poly(cubic(r, s, t))}. Quanto é a soma das outras duas raízes?`,
        s + t,
        `Divide por ${minusX(r)} (Ruffini): fica ${poly([1, -(s + t), s * t])}, cuja soma das raízes é ${dec(s + t)}.`,
      )
    },
    (c) => {
      const r = c.int(-4, 4) || 3
      const [s, t] = [c.int(-4, 4), c.int(-4, 4)]
      const p = cubic(r, s, t)
      const others = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].filter((v) => evaluate(p, v) !== 0)
      return c.ask(
        `Qual destes números é raiz de ${poly(p)}?`,
        dec(r),
        [c.pick(others), c.pick(others), c.pick(others)].map(dec),
        `p(${dec(r)}) = 0.`,
      )
    },
    (c) => {
      const [a, k, two] = [c.int(-5, 5), c.int(1, 9), c.int(0, 1) === 1]
      return c.num(
        `Quantas raízes reais tem (${minusX(a)})(${poly([1, 0, two ? -k * k : k * k])})?`,
        two ? new Set([a, k, -k]).size : 1,
        two
          ? `x = ${dec(a)}, x = ${k} e x = ${dec(-k)}; diferentes, são ${new Set([a, k, -k]).size}.`
          : `x² + ${k * k} nunca é zero: só x = ${dec(a)}.`,
      )
    },
    (c) => {
      const r = c.int(1, 3)
      const [s, t] = [-c.int(1, 4), c.int(4, 6)]
      return c.ask(
        `Sabendo que ${r} é raiz, fatoriza ${poly(cubic(r, s, t))}.`,
        `(${minusX(s)})(${minusX(r)})(${minusX(t)})`,
        [
          `(${minusX(-s)})(${minusX(-r)})(${minusX(-t)})`,
          `(${minusX(r)})(${poly([1, -(s + t), s * t])} + 1)`,
          `(${minusX(r)})(${minusX(-s)})(${minusX(t)})`,
        ],
        `Ruffini por ${minusX(r)} dá ${poly([1, -(s + t), s * t])}, com raízes ${dec(s)} e ${t}.`,
      )
    },
    (c) => {
      const p = [c.int(1, 3), c.int(-4, 4), c.int(-6, 6), c.int(-9, 9)]
      return c.num(
        `Qual é o resto da divisão de ${poly(p)} por x?`,
        p[3] ?? 0,
        `Dividir por x = x − 0: o resto é p(0), o termo independente, ${dec(p[3] ?? 0)}.`,
      )
    },
  ],
})
