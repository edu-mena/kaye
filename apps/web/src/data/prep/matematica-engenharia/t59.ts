import { dec, sub, thousands } from '../kit'
import { topic } from './topic'

// Topic 59: the sum of an arithmetic progression. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.4;
// written from scratch.

/** "(−3)" for a negative factor, "3" otherwise. */
const wrap = (value: number) => (value < 0 ? `(${dec(value)})` : dec(value))

export default topic({
  id: 't59',
  intro: [
    'A soma dos n primeiros termos de uma PA é Sₙ = (u₁ + uₙ) × n / 2: o primeiro mais o último, vezes o número de termos, a dividir por 2. A ideia é a do jovem Gauss: escrevendo a soma ao contrário e juntando as duas, cada par dá u₁ + uₙ, e há n pares.',
    'Exemplos famosos: 1 + 2 + … + n = n(n + 1)/2, e a soma dos n primeiros ímpares, 1 + 3 + 5 + … , é n². Se não se conhece o último termo, calcula-se primeiro: uₙ = u₁ + (n − 1)r.',
    'Para somar só uma parte (de uₖ até uₘ), usa-se a mesma fórmula com o primeiro e o último dessa parte, e o número de termos é m − k + 1. Contar os termos é onde se erra mais.',
  ],
  rule: 'Sₙ = (u₁ + uₙ) × n / 2 · 1 + 2 + … + n = n(n + 1)/2 · 1 + 3 + … (n ímpares) = n² · de uₖ a uₘ: m − k + 1 termos.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '1 + 2 + … + 100 = 101 × 100 / 2 = 5050', note: 'Gauss.' },
        {
          text: 'u₁ = 3, r = 4, S₁₀: u₁₀ = 39, S₁₀ = (3 + 39) × 10 / 2 = 210',
          note: 'Primeiro o último termo.',
        },
        {
          text: 'Múltiplos de 5 de 5 a 100: 20 termos, soma (5 + 100) × 20 / 2 = 1050',
          note: 'Contar: 100/5 = 20.',
        },
        { text: '1 + 3 + … + 19: 10 ímpares, soma 10² = 100', note: 'O n-ésimo ímpar é 2n − 1.' },
        { text: 'De u₅ a u₁₂ há 7 termos?', note: 'Erro comum: são 12 − 5 + 1 = 8.' },
      ],
    },
  ],
  points: [
    'Sₙ = (primeiro + último) × n / 2.',
    '1 + … + n = n(n + 1)/2.',
    'n primeiros ímpares: n².',
    'De uₖ a uₘ: m − k + 1 termos.',
  ],
  quiz: [
    { prompt: 'Quanto é 1 + 2 + … + 10?', options: ['55', '50', '110'], answer: 0 },
    { prompt: 'Quanto é 1 + 3 + 5 + 7 + 9?', options: ['20', '25', '30'], answer: 1 },
    { prompt: 'Quantos termos há de u₃ a u₁₀?', options: ['7', '10', '8'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [u1, r, n] = [c.int(-10, 20), c.int(1, 9) * c.pick([1, -1] as const), c.int(6, 40)]
      const last = u1 + (n - 1) * r
      return c.num(
        `Numa PA, u₁ = ${dec(u1)} e a razão é ${dec(r)}. Quanto é a soma dos ${n} primeiros termos?`,
        ((u1 + last) * n) / 2,
        `u${sub(n)} = ${dec(u1)} + ${n - 1} × ${wrap(r)} = ${dec(last)}; S${sub(n)} = (${dec(u1)} + ${wrap(last)}) × ${n} / 2 = ${dec(((u1 + last) * n) / 2)}.`,
      )
    },
    (c) => {
      const n = c.int(10, 200)
      return c.num(
        `Quanto é 1 + 2 + 3 + … + ${n}?`,
        (n * (n + 1)) / 2,
        `${n} × ${n + 1} / 2 = ${thousands((n * (n + 1)) / 2)}.`,
      )
    },
    (c) => {
      const n = c.int(5, 60)
      return c.num(
        `Quanto é a soma dos ${n} primeiros números ímpares, 1 + 3 + … + ${2 * n - 1}?`,
        n * n,
        `São ${n} ímpares: ${n}² = ${n * n}.`,
      )
    },
    (c) => {
      const [k, top] = [c.int(3, 9), c.int(100, 300)]
      const count = Math.floor(top / k)
      return c.num(
        `Quanto é a soma dos múltiplos de ${k} entre 1 e ${top}?`,
        (k * count * (count + 1)) / 2,
        `São ${k}, ${2 * k}, …, ${k * count}: ${count} termos, soma (${k} + ${k * count}) × ${count} / 2 = ${thousands((k * count * (count + 1)) / 2)}.`,
      )
    },
    (c) => {
      const [u1, last, n] = [c.int(-20, 20), c.int(-50, 100), 2 * c.int(3, 20)]
      return c.num(
        `Uma PA tem ${n} termos; o primeiro é ${dec(u1)} e o último ${dec(last)}. Quanto é a soma?`,
        ((u1 + last) * n) / 2,
        `(${dec(u1)} + ${wrap(last)}) × ${n} / 2 = ${dec(((u1 + last) * n) / 2)}.`,
      )
    },
    (c) => {
      const [start, more, months] = [
        c.int(1, 10) * 500,
        c.int(1, 4) * 250,
        c.pick([6, 10, 12, 18, 24] as const),
      ]
      const last = start + (months - 1) * more
      const total = ((start + last) * months) / 2
      return c.num(
        `Uma jovem poupa ${thousands(start)} Kz no 1.º mês e, em cada mês seguinte, mais ${more} Kz do que no anterior. Quanto juntou ao fim de ${months} meses?`,
        total,
        `No ${months}.º mês poupa ${thousands(start)} + ${months - 1} × ${more} = ${thousands(last)} Kz; total (${thousands(start)} + ${thousands(last)}) × ${months} / 2 = ${thousands(total)} Kz.`,
      )
    },
    (c) => {
      const n = c.int(5, 60)
      return c.num(
        `Somando 1 + 2 + 3 + … até n, obtém-se ${thousands((n * (n + 1)) / 2)}. Quanto é n?`,
        n,
        `n(n + 1)/2 = ${(n * (n + 1)) / 2} ⇔ n(n + 1) = ${n * (n + 1)} = ${n} × ${n + 1}, logo n = ${n}.`,
      )
    },
    (c) => {
      const [u1, r, k, more] = [c.int(-5, 10), c.int(1, 6), c.int(3, 10), c.int(4, 12)]
      const m = k + more
      const [uk, um] = [u1 + (k - 1) * r, u1 + (m - 1) * r]
      return c.num(
        `Numa PA com u₁ = ${dec(u1)} e razão ${r}, quanto é a soma de u${sub(k)} até u${sub(m)} (inclusive)?`,
        ((uk + um) * (more + 1)) / 2,
        `u${sub(k)} = ${dec(uk)}, u${sub(m)} = ${dec(um)}, ${m} − ${k} + 1 = ${more + 1} termos: (${dec(uk)} + ${wrap(um)}) × ${more + 1} / 2 = ${dec(((uk + um) * (more + 1)) / 2)}.`,
      )
    },
    (c) => {
      const [bottom, layers] = [c.int(15, 30), c.int(5, 12)]
      const top = bottom - layers + 1
      return c.num(
        `Numa pilha de tubos, a camada de baixo tem ${bottom} tubos e cada camada tem menos 1 do que a de baixo. Há ${layers} camadas. Quantos tubos há?`,
        ((bottom + top) * layers) / 2,
        `A de cima tem ${bottom} − ${layers - 1} = ${top}; total (${bottom} + ${top}) × ${layers} / 2 = ${((bottom + top) * layers) / 2}.`,
      )
    },
  ],
})
