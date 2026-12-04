import { dec, poly, vertexForm } from '../kit'
import { topic } from './topic'

// Topic 27: the discriminant. Theme from College Algebra 2e (CC BY 4.0), section 2.5; written from scratch.

const GRAPH = [
  'Corta o eixo dos x em dois pontos',
  'Toca o eixo dos x num só ponto',
  'Não toca o eixo dos x',
] as const

/** Coefficients with 2, 1 or 0 real roots, from a(x − h)² + k: kind 0 two, 1 one, 2 none. */
function shaped(kind: number, a: number, h: number, size: number): number[] {
  const k = kind === 1 ? 0 : kind === 0 ? -Math.sign(a) * size : Math.sign(a) * size
  return [a, -2 * a * h, a * h * h + k]
}

export default topic({
  id: 't27',
  intro: [
    'O discriminante, Δ = b² − 4ac, é o número que está dentro da raiz na fórmula resolvente. Só por ele já se sabe quantas soluções reais tem a equação, sem a resolver.',
    'Se Δ > 0, há duas soluções diferentes (±√Δ dá dois valores). Se Δ = 0, há uma só (dupla), porque ±0 é o mesmo; a parábola toca o eixo dos x no vértice. Se Δ < 0, não há soluções reais: não existe a raiz de um número negativo, e a parábola não toca o eixo dos x.',
    'O Δ também responde a perguntas com um parâmetro: "para que valores de k a equação tem duas soluções?" resolve-se com a inequação Δ > 0. Nas contas, cuidado com os sinais: em x² + 4x − 5, c = −5 e −4ac = +20.',
  ],
  rule: 'Δ = b² − 4ac · Δ > 0: duas soluções · Δ = 0: uma (dupla) · Δ < 0: nenhuma real · um parâmetro: resolve Δ > 0, Δ = 0 ou Δ < 0.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'x² + 4x − 5: Δ = 16 + 20 = 36 > 0, duas soluções', note: '−4 × 1 × (−5) = +20.' },
        { text: 'x² − 6x + 9: Δ = 36 − 36 = 0, uma solução (x = 3)', note: 'É (x − 3)².' },
        {
          text: 'x² + x + 1: Δ = 1 − 4 = −3 < 0, sem soluções reais',
          note: 'A parábola fica acima do eixo.',
        },
        { text: 'x² + 6x + k com uma só solução: 36 − 4k = 0, k = 9', note: 'Um parâmetro: Δ = 0.' },
        { text: 'x² − 2x − 3: Δ = 4 − 12?', note: 'Erro comum: −4ac com c negativo dá +12; Δ = 16.' },
      ],
    },
  ],
  points: [
    'Δ = b² − 4ac, com os sinais de a, b e c.',
    'Δ > 0: duas. Δ = 0: uma. Δ < 0: nenhuma real.',
    'Δ = 0: a parábola toca o eixo no vértice.',
    'Com parâmetro, resolve a condição sobre Δ.',
  ],
  quiz: [
    { prompt: 'Quanto é Δ em x² + 2x + 1 = 0?', options: ['0', '4', '8'], answer: 0 },
    {
      prompt: 'Se Δ < 0, a equação tem…',
      options: ['duas soluções', 'nenhuma solução real', 'uma solução'],
      answer: 1,
    },
    { prompt: 'Quanto é Δ em x² − 4x + 3 = 0?', options: ['28', '−4', '4'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, b, k] = [c.int(1, 4) * c.pick([1, -1] as const), c.int(-8, 8), c.int(-9, 9) || -2]
      return c.num(
        `Calcula o discriminante de ${poly([a, b, k])} = 0.`,
        b * b - 4 * a * k,
        `Δ = (${dec(b)})² − 4 × (${dec(a)}) × (${dec(k)}) = ${dec(b * b - 4 * a * k)}.`,
      )
    },
    (c) => {
      const kind = c.int(0, 2)
      const coefs = shaped(kind, c.int(1, 3) * c.pick([1, -1] as const), c.int(-4, 4), c.int(1, 9))
      const [a, b, k] = [coefs[0] ?? 1, coefs[1] ?? 0, coefs[2] ?? 0]
      return c.num(
        `Quantas soluções reais tem ${poly([a, b, k])} = 0?`,
        2 - kind,
        `Δ = ${dec(b * b - 4 * a * k)}, que é ${kind === 0 ? 'positivo: duas' : kind === 1 ? 'zero: uma' : 'negativo: nenhuma'}.`,
      )
    },
    (c) => {
      const b = 2 * c.int(1, 8) * c.pick([1, -1] as const)
      return c.num(
        `Para que valor de k a equação ${poly([1, b, 0])} + k = 0 tem uma só solução?`,
        (b * b) / 4,
        `Δ = ${b * b} − 4k = 0 ⇔ k = ${(b * b) / 4}.`,
      )
    },
    (c) => {
      const b = 2 * c.int(1, 7) * c.pick([1, -1] as const)
      const limit = (b * b) / 4
      return c.ask(
        `Para que valores de k a equação ${poly([1, b, 0])} + k = 0 tem duas soluções?`,
        `k < ${limit}`,
        [`k > ${limit}`, `k ≤ ${limit}`, `k < ${b * b}`],
        `Δ = ${b * b} − 4k > 0 ⇔ 4k < ${b * b} ⇔ k < ${limit}.`,
      )
    },
    (c) => {
      const kind = c.int(0, 2)
      const coefs = shaped(kind, c.int(1, 3) * c.pick([1, -1] as const), c.int(-4, 4), c.int(1, 9))
      const [a, b, k] = [coefs[0] ?? 1, coefs[1] ?? 0, coefs[2] ?? 0]
      const answer = GRAPH[kind] ?? GRAPH[0]
      return c.ask(
        `O gráfico de y = ${poly([a, b, k])}…`,
        answer,
        GRAPH.filter((text) => text !== answer),
        `Δ = ${dec(b * b - 4 * a * k)}: ${kind === 0 ? 'duas raízes' : kind === 1 ? 'uma raiz dupla' : 'nenhuma raiz real'}.`,
      )
    },
    (c) => {
      const b = c.int(1, 6) * c.pick([1, -1] as const)
      return c.num(
        `Para que valor de m a equação mx² ${b < 0 ? '−' : '+'} ${Math.abs(2 * b)}x + 1 = 0 tem uma só solução (m ≠ 0)?`,
        b * b,
        `Δ = (${dec(2 * b)})² − 4m = ${4 * b * b} − 4m = 0 ⇔ m = ${b * b}.`,
      )
    },
    (c) => {
      const [a, h, k] = [c.int(1, 4) * c.pick([1, -1] as const), c.int(-5, 5), c.int(-9, 9)]
      const count = -k / a > 0 ? 2 : k === 0 ? 1 : 0
      return c.num(
        `Quantas soluções reais tem ${vertexForm(a, h, k)} = 0?`,
        count,
        `(${poly([1, -h])})² = ${dec(-k / a)}, que é ${count === 2 ? 'positivo: duas' : count === 1 ? 'zero: uma' : 'negativo: nenhuma'}.`,
      )
    },
    (c) => {
      const b = 2 * c.int(1, 5) * c.pick([1, -1] as const)
      const edge = (b * b) / 4
      const [bad, good] = [edge + c.int(1, 6), edge - c.int(1, 6)]
      return c.ask(
        'Qual destas equações não tem soluções reais?',
        `${poly([1, b, bad])} = 0`,
        [`${poly([1, b, good])} = 0`, `${poly([1, b, edge])} = 0`, `${poly([1, 0, -c.int(1, 9)])} = 0`],
        `Em ${poly([1, b, bad])}, Δ = ${b * b} − ${4 * bad} = ${b * b - 4 * bad} < 0.`,
      )
    },
    (c) => {
      const [a, r] = [c.int(1, 3), c.int(-6, 4)]
      const s = r + c.int(1, 6)
      return c.num(
        `Quanto é √Δ em ${poly([a, -a * (r + s), a * r * s])} = 0?`,
        a * (s - r),
        `Δ = ${dec((a * (r + s)) ** 2)} − ${dec(4 * a * a * r * s)} = ${(a * (s - r)) ** 2}, e √${(a * (s - r)) ** 2} = ${a * (s - r)}.`,
      )
    },
  ],
})
