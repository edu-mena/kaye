import { dec, logOf, minusX, sup } from '../kit'
import { topic } from './topic'

// Topic 39: the logarithmic function. Theme from College Algebra 2e (CC BY 4.0), section 6.4; written from scratch.

const BASES = [
  ['2', 2],
  ['3', 3],
  ['10', 10],
  ['(1/2)', 0.5],
  ['0,1', 0.1],
  ['(1/3)', 1 / 3],
] as const

export default topic({
  id: 't39',
  intro: [
    'A função logarítmica f(x) = logₐ x é a inversa da exponencial aˣ: o gráfico de uma é o da outra refletido na reta y = x. Por isso, o que era contradomínio passa a domínio: só existe para x > 0, e o domínio é ]0, +∞[. O contradomínio é ℝ.',
    'O gráfico passa em (1, 0), porque logₐ 1 = 0, e tem uma assíntota vertical no eixo dos y (x = 0). Se a > 1, é crescente (muito devagar); se 0 < a < 1, é decrescente.',
    'Com deslocamentos: logₐ(x − p) só existe para x > p, a assíntota passa a x = p e o zero a x = p + 1. Para o domínio de logₐ(expressão), resolve-se expressão > 0, que pode ser uma inequação do 1.º ou do 2.º grau.',
  ],
  rule: 'logₐ x: domínio ]0, +∞[, contradomínio ℝ · passa em (1, 0) · assíntota x = 0 · a > 1 cresce, 0 < a < 1 decresce · inversa de aˣ · domínio de logₐ(E): E > 0.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: 'f(x) = log₂(x − 3): domínio ]3, +∞[, assíntota x = 3',
          note: 'O argumento tem de ser positivo.',
        },
        { text: 'Zero de log₂(x − 3): x − 3 = 1, x = 4', note: 'logₐ 1 = 0.' },
        { text: 'g(x) = log(5 − x): domínio ]−∞, 5[', note: '5 − x > 0 ⇔ x < 5.' },
        { text: 'A inversa de f(x) = 3ˣ é f⁻¹(x) = log₃ x', note: 'Exponencial e logaritmo desfazem-se.' },
        { text: 'Domínio de log x: [0, +∞[?', note: 'Erro comum: o 0 não entra, log 0 não existe.' },
      ],
    },
  ],
  points: [
    'Domínio: argumento > 0.',
    'Passa em (1, 0); assíntota vertical x = 0.',
    'a > 1 cresce; 0 < a < 1 decresce.',
    'logₐ x é a inversa de aˣ.',
  ],
  quiz: [
    { prompt: 'Qual é o domínio de f(x) = log x?', options: ['ℝ', ']0, +∞[', '[0, +∞['], answer: 1 },
    { prompt: 'Quanto é log₂ 1?', options: ['0', '1', '2'], answer: 0 },
    { prompt: 'Qual é a inversa de f(x) = 10ˣ?', options: ['x¹⁰', '10/x', 'log x'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [b, p] = [c.pick([2, 3, 10] as const), c.int(-9, 9) || 4]
      return c.ask(
        `Qual é o domínio de f(x) = ${logOf(b)}(${minusX(p)})?`,
        `]${dec(p)}, +∞[`,
        [`[${dec(p)}, +∞[`, `]${dec(-p)}, +∞[`, 'ℝ'],
        `${minusX(p)} > 0 ⇔ x > ${dec(p)}.`,
      )
    },
    (c) => {
      const p = c.int(-9, 9) || 6
      return c.ask(
        `Qual é o domínio de f(x) = log(${dec(p)} − x)?`,
        `]−∞, ${dec(p)}[`,
        [`]${dec(p)}, +∞[`, `]−∞, ${dec(p)}]`, `]−∞, ${dec(-p)}[`],
        `${dec(p)} − x > 0 ⇔ x < ${dec(p)}.`,
      )
    },
    (c) => {
      const [b, p] = [c.pick([2, 3, 10] as const), c.int(-9, 9)]
      return c.num(
        `Qual é o zero de f(x) = ${logOf(b)}(${minusX(p)})?`,
        p + 1,
        `${logOf(b)}(${minusX(p)}) = 0 ⇔ ${minusX(p)} = 1 ⇔ x = ${dec(p + 1)}.`,
      )
    },
    (c) => {
      const [b, p] = [c.pick([2, 3, 10] as const), c.int(-9, 9) || -3]
      return c.ask(
        `Qual é a assíntota vertical de f(x) = ${logOf(b)}(${minusX(p)})?`,
        `x = ${dec(p)}`,
        [`y = ${dec(p)}`, `x = ${dec(-p)}`, `x = ${dec(p + 1)}`],
        `O argumento aproxima-se de 0 quando x se aproxima de ${dec(p)}.`,
      )
    },
    (c) => {
      const [b, k] = [c.pick([2, 3, 5, 10] as const), c.int(1, 9) * c.pick([1, -1] as const)]
      return c.ask(
        `Qual é a inversa de f(x) = ${b}ˣ ${k < 0 ? '−' : '+'} ${Math.abs(k)}?`,
        `${logOf(b)}(${minusX(k)})`,
        [
          `${logOf(b)}(${minusX(-k)})`,
          `${logOf(b)} x ${k < 0 ? '+' : '−'} ${Math.abs(k)}`,
          `${b}^(${minusX(k)})`,
        ],
        `y = ${b}ˣ ${k < 0 ? '−' : '+'} ${Math.abs(k)} ⇔ ${b}ˣ = y ${k < 0 ? '+' : '−'} ${Math.abs(k)} ⇔ x = ${logOf(b)}(y ${k < 0 ? '+' : '−'} ${Math.abs(k)}); troca as letras.`,
      )
    },
    (c) => {
      const [shown, value] = c.pick(BASES)
      const growing = value > 1
      return c.ask(
        `A função f(x) = log de base ${shown} de x é…`,
        growing ? 'crescente' : 'decrescente',
        [growing ? 'decrescente' : 'crescente', 'constante'],
        `A base é ${growing ? 'maior que 1' : 'entre 0 e 1'}.`,
      )
    },
    (c) => {
      const [b, n, k] = [c.pick([2, 3, 10] as const), c.int(-2, 4), c.int(-9, 9)]
      const shown = n >= 0 ? String(b ** n) : `1/${b ** -n}`
      return c.num(
        `Se f(x) = ${logOf(b)} x ${k < 0 ? '−' : '+'} ${Math.abs(k)}, quanto é f(${shown})?`,
        n + k,
        `${logOf(b)} ${shown} = ${dec(n)} (porque ${b}${sup(n)} = ${shown}); ${dec(n)} ${k < 0 ? '−' : '+'} ${Math.abs(k)} = ${dec(n + k)}.`,
      )
    },
    (c) => {
      const a = c.int(1, 9)
      return c.ask(
        `Qual é o domínio de f(x) = log(x² − ${a * a})?`,
        `]−∞, ${dec(-a)}[ ∪ ]${a}, +∞[`,
        [`]${dec(-a)}, ${a}[`, `]${a}, +∞[`, `]−∞, ${dec(-a)}] ∪ [${a}, +∞[`],
        `x² − ${a * a} > 0: fora das raízes ${dec(-a)} e ${a}, sem elas.`,
      )
    },
    (c) => {
      const n = c.int(1, 6)
      return c.ask(
        `Para que valores de x é log₂ x < ${n}?`,
        `]0, ${2 ** n}[`,
        [`]−∞, ${2 ** n}[`, `]0, ${n}[`, `]${2 ** n}, +∞[`],
        `log₂ é crescente: x < 2${sup(n)} = ${2 ** n}, e o domínio exige x > 0.`,
      )
    },
  ],
})
