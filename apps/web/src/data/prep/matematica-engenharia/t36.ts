import { dec, frac, logOf, sup, thousands } from '../kit'
import { topic } from './topic'

// Topic 36: logarithms. Theme from College Algebra 2e (CC BY 4.0), section 6.3; written from scratch.

/** bⁿ as it appears in a question: an integer, or 1/bⁿ for a negative n. */
const power = (b: number, n: number) => (n >= 0 ? String(b ** n) : `1/${b ** -n}`)

export default topic({
  id: 't36',
  intro: [
    'O logaritmo responde à pergunta "a que expoente tenho de elevar a base para obter este número?". logₐ b = c quer dizer exatamente aᶜ = b (com a > 0, a ≠ 1 e b > 0). Assim, log₂ 8 = 3, porque 2³ = 8.',
    'Dois logaritmos têm nome próprio: log, sem base escrita, é o de base 10 (log 1000 = 3), e ln é o de base e ≈ 2,718 (o logaritmo natural, ln eⁿ = n). Em qualquer base, logₐ 1 = 0 (porque a⁰ = 1) e logₐ a = 1.',
    'O logaritmo é a operação inversa da potência: logₐ(aⁿ) = n e a^(logₐ b) = b. Só existe logaritmo de números positivos. Quando o número não é uma potência exata, fica entre dois inteiros: log₂ 20 está entre 4 e 5, porque 2⁴ = 16 e 2⁵ = 32.',
  ],
  rule: 'logₐ b = c ⇔ aᶜ = b (a > 0, a ≠ 1, b > 0) · logₐ 1 = 0 · logₐ a = 1 · logₐ(aⁿ) = n · log = base 10 · ln = base e.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'log₃ 81 = 4, porque 3⁴ = 81', note: 'Que expoente dá 81?' },
        { text: 'log₂(1/8) = −3, porque 2⁻³ = 1/8', note: 'Um logaritmo pode ser negativo.' },
        { text: 'log 0,01 = −2, porque 10⁻² = 0,01', note: 'Base 10.' },
        { text: 'log₅ x = 2 ⇔ x = 5² = 25', note: 'Passar para a forma de potência.' },
        { text: 'log₂ 8 = 8/2 = 4?', note: 'Erro comum: dividir. É o expoente: 3.' },
      ],
    },
  ],
  points: [
    'logₐ b é o expoente que leva a a b.',
    'logₐ 1 = 0 e logₐ a = 1.',
    'log é base 10; ln é base e.',
    'Só há logaritmo de números positivos.',
  ],
  quiz: [
    { prompt: 'Quanto é log₂ 8?', options: ['3', '4', '2'], answer: 0 },
    { prompt: 'Quanto é log 1?', options: ['1', '0', '10'], answer: 1 },
    { prompt: 'Se log₃ x = 2, quanto é x?', options: ['6', '8', '9'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [b, n] = [c.pick([2, 3, 4, 5, 10] as const), c.int(-2, 5)]
      return c.num(
        `Quanto é ${logOf(b)} ${power(b, n)}?`,
        n,
        `${b}${sup(n)} = ${power(b, n)}, logo ${logOf(b)} ${power(b, n)} = ${dec(n)}.`,
      )
    },
    (c) => {
      const [b, one] = [c.pick([2, 3, 5, 7, 10] as const), c.int(0, 1) === 1]
      return c.ask(
        `Quanto é ${logOf(b)} ${one ? 1 : b}?`,
        one ? '0' : '1',
        [one ? '1' : '0', String(b), 'Não existe'],
        one ? `${b}⁰ = 1.` : `${b}¹ = ${b}.`,
      )
    },
    (c) => {
      const [b, n] = [c.pick([2, 3, 4, 5, 10] as const), c.int(1, 4)]
      return c.num(`Se ${logOf(b)} x = ${n}, quanto é x?`, b ** n, `x = ${b}${sup(n)} = ${b ** n}.`)
    },
    (c) => {
      const [b, n] = [c.int(2, 6), c.int(2, 3)]
      return c.num(
        `Se logₓ ${b ** n} = ${n}, quanto é a base x?`,
        b,
        `x${sup(n)} = ${b ** n}, logo x = ${b}.`,
      )
    },
    (c) => {
      const [b, n] = [c.int(2, 6), c.int(2, 4)]
      const v = b ** n
      return c.ask(
        `${b}${sup(n)} = ${v} escreve-se, com logaritmos…`,
        `${logOf(b)} ${v} = ${n}`,
        [`${logOf(v)} ${b} = ${n}`, `${logOf(n)} ${v} = ${b}`, `${logOf(b)} ${n} = ${v}`],
        `logₐ b = c ⇔ aᶜ = b: a base fica, o resultado da potência vai para dentro do log.`,
      )
    },
    (c) => {
      const n = c.int(-4, 6)
      const shown = n >= 0 ? thousands(10 ** n) : dec(10 ** n)
      return c.num(`Quanto é log ${shown}?`, n, `10${sup(n)} = ${shown}, logo log ${shown} = ${dec(n)}.`)
    },
    (c) => {
      const n = c.int(-5, 9)
      return c.num(`Quanto é ln(e${sup(n)})?`, n, `ln é o logaritmo de base e: ln(e${sup(n)}) = ${dec(n)}.`)
    },
    (c) => {
      const k = c.int(1, 8)
      const v = c.int(2 ** k + 1, 2 ** (k + 1) - 1)
      return c.ask(
        `Entre que inteiros está log₂ ${v}?`,
        `Entre ${k} e ${k + 1}`,
        [
          `Entre ${k - 1} e ${k}`,
          `Entre ${k + 1} e ${k + 2}`,
          `Entre ${Math.floor(v / 2)} e ${Math.floor(v / 2) + 1}`,
        ],
        `2${sup(k)} = ${2 ** k} < ${v} < ${2 ** (k + 1)} = 2${sup(k + 1)}.`,
      )
    },
    (c) => {
      const [b, n] = [c.pick([2, 3, 5, 7, 10] as const), c.int(2, 4)]
      const root = n === 2 ? '√' : n === 3 ? '∛' : '∜'
      return c.ask(
        `Quanto é ${logOf(b)} ${root}${b}?`,
        frac(1, n),
        [String(n), frac(-1, n), '0'],
        `${root}${b} = ${b}^(1/${n}), logo o logaritmo é 1/${n}.`,
      )
    },
  ],
})
