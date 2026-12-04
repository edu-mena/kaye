import { dec, sub, sup, thousands } from '../kit'
import { topic } from './topic'

// Topic 61: the sum of a geometric progression. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.4;
// written from scratch.

/** The sum of the first n terms of a geometric progression. */
const total = (u1: number, r: number, n: number) => (u1 * (1 - r ** n)) / (1 - r)

/** "(−3)" for a negative factor, "3" otherwise. */
const wrap = (value: number) => (value < 0 ? `(${dec(value)})` : dec(value))

export default topic({
  id: 't61',
  intro: [
    'A soma dos n primeiros termos de uma PG de razão r ≠ 1 é Sₙ = u₁ × (1 − rⁿ) / (1 − r). Vem de um truque: multiplicando a soma por r, quase todos os termos ficam iguais aos da soma original; subtraindo as duas, sobra só Sₙ − rSₙ = u₁ − u₁rⁿ.',
    'Um caso que aparece em todo o lado: 1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1. Com r = 1 todos os termos são iguais e Sₙ = n × u₁. Se a razão é negativa, a fórmula serve na mesma, com cuidado nos sinais.',
    'Quando a soma é dada pelos termos (3 + 6 + 12 + … + 384), primeiro descobre-se quantos são: 384 = 3 × 2ⁿ⁻¹ dá 2ⁿ⁻¹ = 128 = 2⁷, logo n = 8. É também assim que se somam pagamentos que crescem em percentagem.',
  ],
  rule: 'Sₙ = u₁ × (1 − rⁿ) / (1 − r), com r ≠ 1 · r = 1: Sₙ = n × u₁ · 1 + 2 + … + 2ⁿ⁻¹ = 2ⁿ − 1 · contar os termos primeiro.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'u₁ = 3, r = 2, S₅ = 3 × (1 − 32) / (1 − 2) = 93', note: '3 + 6 + 12 + 24 + 48.' },
        { text: '1 + 2 + 4 + … + 512 = 1023', note: '10 termos: 2¹⁰ − 1.' },
        { text: 'u₁ = 1, r = −2, S₄ = (1 − 16) / 3 = −5', note: '1 − 2 + 4 − 8.' },
        { text: 'u₁ = 64, r = 0,5, S₄ = 64 × (1 − 0,0625) / 0,5 = 120', note: '64 + 32 + 16 + 8.' },
        { text: 'S₅ com u₁ = 3, r = 2: 3 × 2⁵ = 96?', note: 'Erro comum: isso é u₆, não a soma.' },
      ],
    },
  ],
  points: [
    'Sₙ = u₁ (1 − rⁿ) / (1 − r).',
    '1 + 2 + … + 2ⁿ⁻¹ = 2ⁿ − 1.',
    'Conta os termos antes de somar.',
    'r = 1: n × u₁.',
  ],
  quiz: [
    { prompt: 'Quanto é 1 + 2 + 4 + 8 + 16?', options: ['31', '32', '30'], answer: 0 },
    {
      prompt: 'Qual é a fórmula da soma de n termos de uma PG (r ≠ 1)?',
      options: ['u₁ × rⁿ⁻¹', 'u₁ (1 − rⁿ)/(1 − r)', '(u₁ + uₙ) n/2'],
      answer: 1,
    },
    { prompt: 'Quanto é 2 + 6 + 18?', options: ['24', '54', '26'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [u1, r, n] = [c.int(1, 9), c.pick([2, 3, 4] as const), c.int(4, 8)]
      const sum = total(u1, r, n)
      return c.num(
        `Numa PG, u₁ = ${u1} e a razão é ${r}. Quanto é a soma dos ${n} primeiros termos?`,
        sum,
        `S${sub(n)} = ${u1} × (1 − ${r}${sup(n)}) / (1 − ${r}) = ${u1} × ${dec(1 - r ** n)} / ${dec(1 - r)} = ${thousands(sum)}.`,
      )
    },
    (c) => {
      const n = c.int(5, 20)
      return c.num(
        `Quanto é 1 + 2 + 4 + … + ${thousands(2 ** (n - 1))}?`,
        2 ** n - 1,
        `São ${n} termos (até 2${sup(n - 1)}): 2${sup(n)} − 1 = ${thousands(2 ** n - 1)}.`,
      )
    },
    (c) => {
      const [u1, r, n] = [c.int(1, 6), c.pick([-2, -3] as const), c.int(3, 7)]
      const sum = total(u1, r, n)
      return c.num(
        `Numa PG, u₁ = ${u1} e a razão é ${dec(r)}. Quanto é a soma dos ${n} primeiros termos?`,
        sum,
        `S${sub(n)} = ${u1} × (1 − ${wrap(r)}${sup(n)}) / (1 − ${wrap(r)}) = ${u1} × ${dec(1 - r ** n)} / ${1 - r} = ${dec(sum)}.`,
      )
    },
    (c) => {
      const [first, days] = [c.int(1, 5) * 100, c.int(5, 12)]
      const sum = first * (2 ** days - 1)
      return c.num(
        `Um jovem guarda ${first} Kz no 1.º dia e, em cada dia seguinte, o dobro do anterior. Quanto guardou ao fim de ${days} dias?`,
        sum,
        `PG com u₁ = ${first} e r = 2: ${first} × (2${sup(days)} − 1) = ${thousands(sum)} Kz.`,
      )
    },
    (c) => {
      const [a, n] = [c.int(1, 5), c.int(3, 7)]
      const u1 = a * 2 ** (n - 1)
      const sum = total(u1, 0.5, n)
      return c.num(
        `Numa PG, u₁ = ${u1} e a razão é 0,5. Quanto é a soma dos ${n} primeiros termos?`,
        sum,
        `S${sub(n)} = ${u1} × (1 − 0,5${sup(n)}) / 0,5 = ${dec(sum)}.`,
        0.001,
      )
    },
    (c) => {
      const [u1, r, n] = [c.int(1, 9), c.pick([2, 3] as const), c.int(3, 7)]
      const sum = total(u1, r, n)
      return c.num(
        `A soma dos ${n} primeiros termos de uma PG de razão ${r} é ${thousands(sum)}. Quanto é u₁?`,
        u1,
        `${thousands(sum)} = u₁ × (${r}${sup(n)} − 1) / (${r} − 1) = u₁ × ${(r ** n - 1) / (r - 1)}, logo u₁ = ${u1}.`,
      )
    },
    (c) => {
      const [u1, r, n] = [c.int(1, 5), c.pick([2, 3] as const), c.int(4, 8)]
      const last = u1 * r ** (n - 1)
      const sum = total(u1, r, n)
      return c.num(
        `Quanto é ${u1} + ${u1 * r} + ${u1 * r * r} + … + ${thousands(last)}, em que cada parcela é ${r === 2 ? 'o dobro' : 'o triplo'} da anterior?`,
        sum,
        `${thousands(last)} = ${u1} × ${r}ⁿ⁻¹ dá n = ${n} termos; S = ${u1} × (${r}${sup(n)} − 1) / ${r - 1} = ${thousands(sum)}.`,
      )
    },
    (c) => {
      const k = c.int(3, 9)
      return c.num(
        `Quantas parcelas tem a soma 1 + 3 + 9 + … + ${thousands(3 ** k)}?`,
        k + 1,
        `${thousands(3 ** k)} = 3${sup(k)}, e as parcelas vão de 3⁰ a 3${sup(k)}: ${k + 1} parcelas.`,
      )
    },
    (c) => {
      const [salary, rise, years] = [c.int(10, 40) * 10000, c.pick([5, 10, 20] as const), c.int(3, 6)]
      const r = 1 + rise / 100
      const sum = Math.round(total(salary, r, years))
      return c.num(
        `Um contrato paga ${thousands(salary)} Kz no 1.º ano, com um aumento de ${rise}% em cada ano. Quanto recebe no total em ${years} anos? (arredonda ao kwanza)`,
        sum,
        `PG com r = ${dec(r)}: ${thousands(salary)} × (${dec(r)}${sup(years)} − 1) / ${dec(r - 1)} ≈ ${thousands(sum)} Kz.`,
        1,
      )
    },
  ],
})
