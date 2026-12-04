import { dec, sub, sup, thousands } from '../kit'
import { topic } from './topic'

// Topic 60: geometric progressions. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.3; written from
// scratch.

/** "(−3)" for a negative factor, "3" otherwise. */
const wrap = (value: number) => (value < 0 ? `(${dec(value)})` : dec(value))

const RATIOS = [2, 3, -2, -3, 0.5, 4, 5, 10] as const

export default topic({
  id: 't60',
  intro: [
    'Uma progressão geométrica (PG) é uma sucessão em que se passa de um termo ao seguinte multiplicando sempre pelo mesmo número r, a razão: uₙ₊₁ = uₙ × r. Exemplo: 3, 6, 12, 24, … tem razão 2. A razão calcula-se dividindo um termo pelo anterior.',
    'Para chegar ao termo de ordem n multiplica-se o primeiro n − 1 vezes pela razão: uₙ = u₁ × rⁿ⁻¹. Entre dois termos, uₘ = uₖ × rᵐ⁻ᵏ. É o modelo do que cresce em percentagem: bactérias que duplicam, juros compostos, uma população.',
    'Com u₁ > 0, a PG é crescente se r > 1 e decrescente se 0 < r < 1; com r < 0 os sinais alternam e não é monótona. Em três termos seguidos positivos, o do meio é a média geométrica dos outros dois: b = √(a × c).',
  ],
  rule: 'uₙ₊₁ / uₙ = r · uₙ = u₁ × rⁿ⁻¹ · uₘ = uₖ × rᵐ⁻ᵏ · termo do meio (positivos): √(a × c) · r < 0: sinais alternados.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'u₁ = 3, r = 2: u₆ = 3 × 2⁵ = 96', note: '5 multiplicações, não 6.' },
        { text: '80, 40, 20, …: r = 40/80 = 0,5', note: 'Dividir um termo pelo anterior.' },
        { text: 'u₂ = 6 e u₄ = 54: r² = 9, r = 3 (se positiva)', note: 'Dois passos de distância.' },
        { text: '4, x, 25 positivos em PG: x = √100 = 10', note: 'Média geométrica.' },
        { text: 'u₁ = 3, r = 2: u₆ = 3 × 2⁶ = 192?', note: 'Erro comum: o expoente é n − 1.' },
      ],
    },
  ],
  points: [
    'Razão: um termo a dividir pelo anterior.',
    'uₙ = u₁ × rⁿ⁻¹.',
    'Termo do meio (positivos): √(a × c).',
    'r < 0: sinais alternam.',
  ],
  quiz: [
    { prompt: 'Qual é a razão da PG 5, 15, 45, …?', options: ['3', '10', '5'], answer: 0 },
    { prompt: 'Numa PG com u₁ = 2 e razão 3, quanto é u₄?', options: ['162', '54', '18'], answer: 1 },
    { prompt: 'Qual é o termo do meio na PG 2, ?, 18?', options: ['10', '9', '6'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [u1, r, n] = [
        c.int(1, 9) * c.pick([1, -1] as const),
        c.pick([2, 3, -2, 4, 5] as const),
        c.int(3, 7),
      ]
      const value = u1 * r ** (n - 1)
      return c.num(
        `Numa PG, u₁ = ${dec(u1)} e a razão é ${dec(r)}. Quanto é u${sub(n)}?`,
        value,
        `u${sub(n)} = ${dec(u1)} × ${wrap(r)}${sup(n - 1)} = ${dec(u1)} × ${dec(r ** (n - 1))} = ${dec(value)}.`,
      )
    },
    (c) => {
      const [u1, r] = [c.pick([1, 2, 3, 5, 6] as const) * 64 * c.pick([1, -1] as const), c.pick(RATIOS)]
      const list = [0, 1, 2].map((at) => u1 * r ** at)
      return c.num(
        `Qual é a razão da PG ${list.map((value) => dec(value)).join(', ')}, …? (decimal)`,
        r,
        `${dec(list[1])} / ${wrap(list[0])} = ${dec(r)}.`,
        0.001,
      )
    },
    (c) => {
      const [u1, r, k] = [c.int(1, 9) * c.pick([1, -1] as const), c.pick([2, 3, -2] as const), c.int(3, 6)]
      const uk = u1 * r ** (k - 1)
      return c.num(
        `Numa PG de razão ${dec(r)}, u${sub(k)} = ${dec(uk)}. Quanto é u₁?`,
        u1,
        `u₁ = u${sub(k)} / ${wrap(r)}${sup(k - 1)} = ${dec(uk)} / ${dec(r ** (k - 1))} = ${dec(u1)}.`,
      )
    },
    (c) => {
      const [u1, r, is] = [c.int(1, 6), c.pick([2, 3] as const), c.int(0, 1) === 1]
      const list = [0, 1, 2, 3].map((at) => u1 * r ** at + (!is && at === 3 ? u1 : 0))
      const ratios = list.slice(1).map((value, at) => dec(value / list[at]))
      return c.ask(
        `A sucessão ${list.join(', ')}, … pode ser uma PG?`,
        is ? 'Sim' : 'Não',
        [is ? 'Não' : 'Sim'],
        `Os quocientes entre termos seguidos são ${ratios.join('; ')}: ${is ? 'todos iguais' : 'não são todos iguais'}.`,
      )
    },
    (c) => {
      const [u1, r, later] = [c.int(1, 6), c.pick([2, 3, 4] as const), c.int(5, 7)]
      const [u2, u4] = [u1 * r, u1 * r ** 3]
      return c.num(
        `Numa PG de termos positivos, u₂ = ${u2} e u₄ = ${thousands(u4)}. Quanto é u${sub(later)}?`,
        u1 * r ** (later - 1),
        `r² = ${thousands(u4)} / ${u2} = ${r * r}, logo r = ${r}; u${sub(later)} = u₄ × ${r}${sup(later - 4)} = ${thousands(u1 * r ** (later - 1))}.`,
      )
    },
    (c) => {
      const [a, r] = [c.int(1, 9), c.int(2, 6)]
      return c.num(
        `Os números positivos ${a}, x e ${a * r * r} são termos seguidos de uma PG. Quanto é x?`,
        a * r,
        `x = √(${a} × ${a * r * r}) = √${a * a * r * r} = ${a * r}.`,
      )
    },
    (c) => {
      const [start, every, hours] = [c.int(1, 9) * 100, c.pick([1, 2, 3] as const), c.int(3, 8)]
      const total = start * 2 ** hours
      return c.num(
        `Uma cultura começa com ${start} bactérias e duplica a cada ${every === 1 ? 'hora' : `${every} horas`}. Quantas há ao fim de ${hours * every} horas?`,
        total,
        `São ${hours} duplicações: ${start} × 2${sup(hours)} = ${thousands(total)}.`,
      )
    },
    (c) => {
      const [u1, r, n] = [c.int(1, 5), c.pick([2, 3] as const), c.int(4, 9)]
      const value = u1 * r ** (n - 1)
      return c.num(
        `Numa PG com u₁ = ${u1} e razão ${r}, que ordem tem o termo ${thousands(value)}?`,
        n,
        `${u1} × ${r}ⁿ⁻¹ = ${thousands(value)} ⇔ ${r}ⁿ⁻¹ = ${thousands(r ** (n - 1))} = ${r}${sup(n - 1)}, logo n − 1 = ${n - 1} e n = ${n}.`,
      )
    },
    (c) => {
      const [u1, r] = [c.int(1, 9) * c.pick([1, -1] as const), c.pick([3, 2, 0.5, 0.25, -2, -0.5] as const)]
      const kind = r < 0 ? 'Nem crescente nem decrescente' : u1 > 0 === r > 1 ? 'Crescente' : 'Decrescente'
      return c.ask(
        `Uma PG tem u₁ = ${dec(u1)} e razão ${dec(r)}. É…`,
        kind,
        ['Crescente', 'Decrescente', 'Nem crescente nem decrescente'],
        r < 0
          ? 'Com razão negativa, os sinais alternam.'
          : `Cada termo é o anterior vezes ${dec(r)}, ${r > 1 ? 'maior' : 'menor'} que 1, com termos ${u1 > 0 ? 'positivos' : 'negativos'}: ${kind.toLowerCase()}.`,
      )
    },
  ],
})
