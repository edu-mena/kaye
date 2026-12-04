import { dec, logOf, sup } from '../kit'
import { topic } from './topic'

// Topic 38: logarithmic equations. Theme from College Algebra 2e (CC BY 4.0), section 6.6; written from scratch.

export default topic({
  id: 't38',
  intro: [
    'Uma equação logarítmica tem a incógnita dentro de um logaritmo. O caminho mais curto é a definição: logₐ(algo) = c ⇔ algo = aᶜ. Assim, log₂(x − 1) = 3 ⇔ x − 1 = 8 ⇔ x = 9.',
    'Se houver vários logaritmos, primeiro junta-os num só com as propriedades (log x + log y = log xy) e depois usa a definição, ou iguala os argumentos: logₐ M = logₐ N ⇔ M = N.',
    'O passo que não se pode saltar é o domínio: o argumento de cada logaritmo tem de ser positivo NA EQUAÇÃO INICIAL. Ao juntar logaritmos podem aparecer soluções falsas, e essas rejeitam-se. Para equações exponenciais sem base comum, o logaritmo resolve: 2ˣ = 7 ⇔ x = log₂ 7 = ln 7 / ln 2 ≈ 2,81.',
  ],
  rule: 'logₐ(algo) = c ⇔ algo = aᶜ · logₐ M = logₐ N ⇔ M = N · junta os logaritmos com as propriedades · confirma que cada argumento é positivo · aˣ = b ⇔ x = logₐ b.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'log₃ x = 4 ⇔ x = 81', note: 'A definição.' },
        { text: 'log(x + 2) = 1 ⇔ x + 2 = 10 ⇔ x = 8', note: 'Base 10.' },
        {
          text: 'log₂ x + log₂(x − 2) = 3 ⇔ x(x − 2) = 8 ⇔ x = 4 (x = −2 rejeita-se)',
          note: 'O domínio elimina o −2.',
        },
        { text: '5ˣ = 12 ⇔ x = ln 12 / ln 5 ≈ 1,54', note: 'Sem base comum: logaritmo.' },
        { text: '2 log x = log 9 ⇔ x = ±3?', note: 'Erro comum: só x = 3, porque log(−3) não existe.' },
      ],
    },
  ],
  points: [
    'logₐ(algo) = c ⇔ algo = aᶜ.',
    'Junta os logaritmos num só antes de resolver.',
    'Cada argumento tem de ser positivo: confirma as soluções.',
    'aˣ = b ⇔ x = logₐ b = ln b / ln a.',
  ],
  quiz: [
    { prompt: 'Resolve log₂ x = 5.', options: ['x = 32', 'x = 10', 'x = 25'], answer: 0 },
    { prompt: 'Resolve log x = 0.', options: ['x = 0', 'x = 1', 'x = 10'], answer: 1 },
    {
      prompt: 'Em log x + log(x − 3) = 1, porque se rejeita x = −2?',
      options: [
        'Porque é negativo e o x tem de ser inteiro',
        'Porque não verifica a equação',
        'Porque log(−2) não existe',
      ],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [b, n] = [c.pick([2, 3, 5, 10] as const), c.int(1, 4)]
      return c.num(`Resolve ${logOf(b)} x = ${n}.`, b ** n, `x = ${b}${sup(n)} = ${b ** n}.`)
    },
    (c) => {
      const [b, n, p] = [c.pick([2, 3, 10] as const), c.int(1, 3), c.int(1, 9)]
      return c.num(
        `Resolve ${logOf(b)}(x − ${p}) = ${n}.`,
        b ** n + p,
        `x − ${p} = ${b}${sup(n)} = ${b ** n}, logo x = ${b ** n + p} (e x − ${p} > 0).`,
      )
    },
    (c) => {
      const [n, i] = [c.int(3, 7), c.int(1, 2)]
      return c.num(
        `Resolve log₂(${2 ** i}x) = ${n}.`,
        2 ** (n - i),
        `${2 ** i}x = 2${sup(n)} = ${2 ** n}, logo x = ${2 ** (n - i)}.`,
      )
    },
    (c) => {
      const big = c.int(2, 4)
      const small = c.int(0, big - 1)
      const [x, p] = [2 ** big, 2 ** big - 2 ** small]
      return c.num(
        `Resolve log₂ x + log₂(x − ${p}) = ${big + small}.`,
        x,
        `x(x − ${p}) = ${2 ** (big + small)} ⇔ x² − ${p}x − ${2 ** (big + small)} = 0: x = ${x} ou x = ${dec(-(2 ** small))}. O negativo rejeita-se (log de um negativo não existe).`,
      )
    },
    (c) => {
      const k = c.int(2, 9)
      return c.ask(
        `Resolve 2 log x = log ${k * k}.`,
        `x = ${k}`,
        [`x = ${dec(-k)} ou x = ${k}`, `x = ${k * k}`, `x = ${2 * k}`],
        `log(x²) = log ${k * k} ⇔ x² = ${k * k}, mas na equação inicial x > 0: só x = ${k}.`,
      )
    },
    (c) => {
      const p = c.int(1, 9)
      return c.num(`Resolve ln(x − ${p}) = 0.`, p + 1, `x − ${p} = e⁰ = 1, logo x = ${p + 1}.`)
    },
    (c) => {
      const [b, p, q] = [c.pick([2, 3, 5] as const), c.int(2, 9), c.int(2, 9)]
      return c.num(
        `Resolve ${logOf(b)} x = ${logOf(b)} ${p} + ${logOf(b)} ${q}.`,
        p * q,
        `${logOf(b)} ${p} + ${logOf(b)} ${q} = ${logOf(b)} ${p * q}, logo x = ${p * q}.`,
      )
    },
    (c) => {
      const [b, q, n] = [c.pick([2, 3, 10] as const), c.int(2, 9), c.int(1, 3)]
      return c.num(
        `Resolve ${logOf(b)} x − ${logOf(b)} ${q} = ${n}.`,
        q * b ** n,
        `${logOf(b)}(x/${q}) = ${n} ⇔ x/${q} = ${b ** n} ⇔ x = ${q * b ** n}.`,
      )
    },
    (c) => {
      const [a, v] = [c.pick([2, 3, 5] as const), c.int(3, 60)]
      const x = Math.log(v) / Math.log(a)
      return c.num(
        `Resolve ${a}ˣ = ${v}, com duas casas decimais.`,
        Math.round(x * 100) / 100,
        `x = ${logOf(a)} ${v} = ln ${v} / ln ${a} ≈ ${dec(Math.round(x * 100) / 100)}.`,
        0.011,
      )
    },
  ],
})
