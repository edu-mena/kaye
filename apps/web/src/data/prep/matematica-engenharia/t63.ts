import { dec, sup, thousands } from '../kit'
import { topic } from './topic'

// Topic 63: interest and growth (simple interest as an arithmetic progression, compound as a geometric one). Theme
// from OpenStax College Algebra 2e (CC BY 4.0), sections 6.1 and 9.3; written from scratch.

/** Kwanzas rounded to the unit, with a space between thousands. */
const kz = (value: number) => `${thousands(Math.round(value))} Kz`

export default topic({
  id: 't63',
  intro: [
    'Com juro simples, o juro de cada ano é sempre o mesmo, i × C, calculado sobre o capital inicial C: os montantes formam uma PA e, ao fim de n anos, M = C × (1 + i × n). A taxa i escreve-se em decimal: 8% = 0,08.',
    'Com juro composto, o juro de cada ano junta-se ao capital e passa também a render: os montantes formam uma PG de razão 1 + i e M = C × (1 + i)ⁿ. O mesmo modelo serve para uma população que cresce p% ao ano, para a inflação ou, com 1 − d, para um bem que desvaloriza d% ao ano.',
    'Para saber quando um valor duplica, resolve-se (1 + i)ⁿ = 2 com logaritmos: n = log 2 / log(1 + i), arredondando para cima. Depósitos iguais todos os anos somam-se como uma PG, com a fórmula Sₙ.',
  ],
  rule: 'Juro simples: M = C (1 + i n) · juro composto: M = C (1 + i)ⁿ · desvalorização: V (1 − d)ⁿ · duplicar: n = log 2 / log(1 + i).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '100 000 Kz a 10% de juro simples, 3 anos: 130 000 Kz', note: '100 000 × (1 + 0,3).' },
        { text: '100 000 Kz a 10% de juro composto, 3 anos: 133 100 Kz', note: '100 000 × 1,1³.' },
        {
          text: 'Carro de 5 000 000 Kz que perde 20% ao ano: 3 200 000 Kz em 2 anos',
          note: '5 000 000 × 0,8².',
        },
        { text: 'A 8% ao ano, duplica em log 2 / log 1,08 ≈ 9,01: 10 anos', note: 'Arredondar para cima.' },
        { text: '10% composto em 3 anos = 30%?', note: 'Erro comum: são 33,1%, porque o juro também rende.' },
      ],
    },
  ],
  points: [
    'Simples: PA, M = C(1 + in).',
    'Composto: PG, M = C(1 + i)ⁿ.',
    'Perde d% ao ano: × (1 − d).',
    'Taxa em decimal: 8% = 0,08.',
  ],
  quiz: [
    {
      prompt: '200 000 Kz a 5% de juro simples durante 2 anos dão…',
      options: ['220 000 Kz', '210 000 Kz', '200 500 Kz'],
      answer: 0,
    },
    {
      prompt: 'Em juro composto, os montantes ano a ano formam…',
      options: ['uma PA', 'uma PG', 'uma sucessão constante'],
      answer: 1,
    },
    {
      prompt: 'Uma perda de 10% ao ano multiplica o valor, em cada ano, por…',
      options: ['1,1', '0,1', '0,9'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [capital, rate, years] = [c.int(5, 50) * 10000, c.int(2, 15), c.int(2, 8)]
      const amount = capital * (1 + (rate * years) / 100)
      return c.num(
        `Depositam-se ${kz(capital)} a ${rate}% ao ano, em juro simples. Quanto há ao fim de ${years} anos? (Kz)`,
        Math.round(amount),
        `${thousands(capital)} × (1 + ${dec(rate / 100)} × ${years}) = ${kz(amount)}.`,
        1,
      )
    },
    (c) => {
      const [capital, rate, years] = [c.int(5, 50) * 10000, c.int(2, 15), c.int(2, 8)]
      const amount = capital * (1 + rate / 100) ** years
      return c.num(
        `Depositam-se ${kz(capital)} a ${rate}% ao ano, em juro composto. Quanto há ao fim de ${years} anos? (arredonda ao kwanza)`,
        Math.round(amount),
        `${thousands(capital)} × ${dec(1 + rate / 100)}${sup(years)} ≈ ${kz(amount)}.`,
        1,
      )
    },
    (c) => {
      const [price, loss, years] = [c.int(2, 30) * 500000, c.pick([10, 15, 20, 25] as const), c.int(2, 6)]
      const value = price * (1 - loss / 100) ** years
      return c.num(
        `Uma máquina custou ${kz(price)} e desvaloriza ${loss}% ao ano. Quanto vale ao fim de ${years} anos? (arredonda ao kwanza)`,
        Math.round(value),
        `${thousands(price)} × ${dec(1 - loss / 100)}${sup(years)} ≈ ${kz(value)}.`,
        1,
      )
    },
    (c) => {
      const [capital, rate, years] = [c.int(5, 50) * 10000, c.int(2, 15), c.int(2, 8)]
      const amount = capital * (1 + (rate * years) / 100)
      return c.num(
        `Em juro simples, ${kz(capital)} passaram a ${kz(amount)} em ${years} anos. Qual é a taxa anual, em %?`,
        rate,
        `Juro total ${thousands(Math.round(amount - capital))} = ${thousands(capital)} × i × ${years}, logo i = ${dec(rate / 100)} = ${rate}%.`,
      )
    },
    (c) => {
      const [capital, rate, years] = [c.int(5, 50) * 10000, c.int(5, 15), c.int(3, 10)]
      const simple = capital * (1 + (rate * years) / 100)
      const compound = capital * (1 + rate / 100) ** years
      return c.num(
        `${kz(capital)} a ${rate}% ao ano durante ${years} anos: quanto rende a mais o juro composto do que o simples? (arredonda ao kwanza)`,
        Math.round(compound - simple),
        `Composto ≈ ${kz(compound)}, simples ${kz(simple)}: diferença ≈ ${kz(compound - simple)}.`,
        1.5,
      )
    },
    (c) => {
      const [people, growth, years] = [c.int(10, 90) * 10000, c.pick([2, 3, 4, 5] as const), c.int(5, 20)]
      const later = people * (1 + growth / 100) ** years
      return c.num(
        `Uma cidade tem ${thousands(people)} habitantes e cresce ${growth}% ao ano. Quantos terá daqui a ${years} anos? (arredonda à unidade)`,
        Math.round(later),
        `${thousands(people)} × ${dec(1 + growth / 100)}${sup(years)} ≈ ${thousands(Math.round(later))}.`,
        1,
      )
    },
    (c) => {
      const rate = c.pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20] as const)
      const exact = Math.log(2) / Math.log(1 + rate / 100)
      return c.num(
        `A ${rate}% ao ano, em juro composto, ao fim de quantos anos completos um capital fica pelo menos duplicado?`,
        Math.ceil(exact),
        `(1 + ${dec(rate / 100)})ⁿ ≥ 2 ⇔ n ≥ log 2 / log ${dec(1 + rate / 100)} ≈ ${dec(Math.round(exact * 100) / 100)}: ${Math.ceil(exact)} anos.`,
      )
    },
    (c) => {
      const [price, inflation, years] = [c.int(2, 20) * 1000, c.pick([10, 15, 20, 25] as const), c.int(2, 5)]
      const later = price * (1 + inflation / 100) ** years
      return c.num(
        `Um produto custa ${kz(price)}. Com uma inflação de ${inflation}% ao ano, quanto custará daqui a ${years} anos? (arredonda ao kwanza)`,
        Math.round(later),
        `${thousands(price)} × ${dec(1 + inflation / 100)}${sup(years)} ≈ ${kz(later)}.`,
        1,
      )
    },
    (c) => {
      const [deposit, rate, years] = [c.int(1, 10) * 50000, c.pick([5, 8, 10] as const), c.int(3, 8)]
      const r = 1 + rate / 100
      const total = (deposit * r * (r ** years - 1)) / (r - 1)
      return c.num(
        `Uma família deposita ${kz(deposit)} no início de cada ano, a ${rate}% de juro composto. Quanto tem ao fim de ${years} anos? (arredonda ao kwanza)`,
        Math.round(total),
        `O 1.º depósito rende ${years} anos, o último 1: ${thousands(deposit)} × (${dec(r)} + ${dec(r)}² + … + ${dec(r)}${sup(years)}) = ${thousands(deposit)} × ${dec(r)} × (${dec(r)}${sup(years)} − 1) / ${dec(r - 1)} ≈ ${kz(total)}.`,
        1,
      )
    },
  ],
})
