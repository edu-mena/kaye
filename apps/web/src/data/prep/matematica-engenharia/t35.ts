import { dec, raise, thousands } from '../kit'
import { topic } from './topic'

// Topic 35: exponential growth and decay. Theme from College Algebra 2e (CC BY 4.0), section 6.7; written from scratch.

const kz = (value: number) => `${thousands(Math.round(value))} Kz`

export default topic({
  id: 't35',
  intro: [
    'Quando uma grandeza aumenta a uma percentagem fixa por período, o modelo é exponencial: Q(t) = Q₀ × (1 + r)ᵗ, com Q₀ o valor inicial e r a taxa em decimal. Nos juros compostos, cada ano rende juros sobre o capital e sobre os juros já ganhos: C(t) = C₀ × (1 + i)ᵗ.',
    'Quando diminui a uma percentagem fixa, o fator é menor que 1: Q(t) = Q₀ × (1 − r)ᵗ (a desvalorização de um carro, por exemplo). Se a grandeza duplica a cada d anos, Q(t) = Q₀ × 2^(t/d); se cai para metade a cada T anos (a meia-vida), Q(t) = Q₀ × (1/2)^(t/T).',
    'Repara na diferença para o crescimento linear: somar sempre o mesmo valor é linear; multiplicar sempre pelo mesmo fator é exponencial, e ao fim de muitos períodos fica muito maior.',
  ],
  rule: 'Crescimento: Q₀ × (1 + r)ᵗ · decaimento: Q₀ × (1 − r)ᵗ · duplica a cada d: Q₀ × 2^(t/d) · meia-vida T: Q₀ × (1/2)^(t/T) · r em decimal (8% = 0,08).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '100 000 Kz a 10% ao ano, 2 anos: 100 000 × 1,1² = 121 000 Kz', note: 'Juros compostos.' },
        {
          text: 'Juros simples: 100 000 + 2 × 10 000 = 120 000 Kz',
          note: 'A diferença são os juros dos juros.',
        },
        {
          text: 'Um carro de 8 000 000 Kz perde 20% ao ano: ao fim de 2 anos, 8 000 000 × 0,8² = 5 120 000 Kz',
          note: 'Fator 0,8.',
        },
        {
          text: 'Meia-vida 5 anos, 80 g: ao fim de 15 anos, 80 × (1/2)³ = 10 g',
          note: '15/5 = 3 meias-vidas.',
        },
        { text: 'Sobe 10% e 10%: 20%?', note: 'Erro comum: são 21% (1,1² = 1,21).' },
      ],
    },
  ],
  points: [
    'Percentagem fixa por período: modelo exponencial.',
    'Fator 1 + r para crescer, 1 − r para diminuir.',
    'Duplicação e meia-vida: 2 e 1/2 elevados a t/período.',
    'Os juros compostos rendem juros sobre juros.',
  ],
  quiz: [
    { prompt: 'Crescer 8% por ano é multiplicar, cada ano, por…', options: ['1,08', '0,08', '8'], answer: 0 },
    {
      prompt: 'Uma substância tem meia-vida de 10 anos. Ao fim de 20 anos, resta…',
      options: ['metade', 'um quarto', 'nada'],
      answer: 1,
    },
    {
      prompt: '1000 Kz a 10% de juros compostos, ao fim de 2 anos, dão…',
      options: ['1200 Kz', '1100 Kz', '1210 Kz'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [capital, rate, years] = [100_000 * c.int(1, 20), c.pick([5, 10, 20] as const), c.int(1, 3)]
      const final = capital * (1 + rate / 100) ** years
      return c.num(
        `Depositas ${kz(capital)} a ${rate}% de juros compostos ao ano. Quanto tens ao fim de ${years} ano${years > 1 ? 's' : ''}, em Kz?`,
        final,
        `${kz(capital)} × ${dec(1 + rate / 100)}${raise(String(years))} = ${kz(final)}.`,
        1,
      )
    },
    (c) => {
      const [start, d, k] = [100 * c.int(1, 50), c.int(2, 10), c.int(1, 4)]
      return c.num(
        `Uma cidade tem ${thousands(start * 1000)} habitantes e duplica a cada ${d} anos. Quantos terá daqui a ${d * k} anos?`,
        start * 1000 * 2 ** k,
        `${d * k}/${d} = ${k} duplicações: ${thousands(start * 1000)} × 2${raise(String(k))} = ${thousands(start * 1000 * 2 ** k)}.`,
      )
    },
    (c) => {
      const [k, half, n] = [c.int(1, 9), c.int(2, 30), c.int(1, 4)]
      const mass = k * 2 ** n
      return c.num(
        `Um material radioativo tem meia-vida de ${half} anos. De ${mass * 10} g, quantos gramas restam ao fim de ${half * n} anos?`,
        k * 10,
        `${n} meias-vidas: ${mass * 10} × (1/2)${raise(String(n))} = ${k * 10} g.`,
      )
    },
    (c) => {
      const [value, rate, years] = [1_000_000 * c.int(2, 20), c.pick([10, 15, 20, 25] as const), c.int(1, 3)]
      const final = value * (1 - rate / 100) ** years
      return c.num(
        `Um carro de ${kz(value)} desvaloriza ${rate}% ao ano. Quanto vale ao fim de ${years} ano${years > 1 ? 's' : ''}, em Kz?`,
        final,
        `Fator ${dec(1 - rate / 100)}: ${kz(value)} × ${dec(1 - rate / 100)}${raise(String(years))} = ${kz(final)}.`,
        1,
      )
    },
    (c) => {
      const rate = c.int(1, 30)
      const grows = c.int(0, 1) === 1
      return c.num(
        `Uma grandeza ${grows ? 'cresce' : 'diminui'} ${rate}% por ano. Por que número se multiplica, cada ano?`,
        grows ? 1 + rate / 100 : 1 - rate / 100,
        `${grows ? `1 + ${dec(rate / 100)}` : `1 − ${dec(rate / 100)}`} = ${dec(grows ? 1 + rate / 100 : 1 - rate / 100)}.`,
        0.0001,
      )
    },
    (c) => {
      const [start, factor] = [c.int(2, 900), c.pick([2, 3, 4, 5] as const)]
      const words = { 2: 'duplica', 3: 'triplica', 4: 'quadruplica', 5: 'quintuplica' }[factor]
      return c.ask(
        `Uma colónia começa com ${start} bactérias e ${words} a cada hora. Que expressão dá o número ao fim de t horas?`,
        `${start} × ${factor}ᵗ`,
        [`${start} + ${factor}t`, `${start * factor}ᵗ`, `${start} × t${raise(String(factor))}`],
        `Cada hora multiplica por ${factor}: ${start} × ${factor} × ${factor} × … = ${start} × ${factor}ᵗ.`,
      )
    },
    (c) => {
      const [start, n] = [c.int(1, 50) * 10, c.int(2, 10)]
      return c.num(
        `N(t) = ${start} × 2ᵗ (t em horas). Ao fim de quantas horas há ${thousands(start * 2 ** n)} bactérias?`,
        n,
        `2ᵗ = ${thousands(start * 2 ** n)}/${start} = ${2 ** n} = 2${raise(String(n))}, logo t = ${n}.`,
      )
    },
    (c) => {
      const capital = 10_000 * c.int(1, 50)
      const final = capital * 1.21
      return c.num(
        `Que capital, a 10% de juros compostos, dá ${kz(final)} ao fim de 2 anos?`,
        capital,
        `C × 1,1² = C × 1,21 = ${kz(final)}, logo C = ${kz(final)} ÷ 1,21 = ${kz(capital)}.`,
        1,
      )
    },
    (c) => {
      const capital = 100_000 * c.int(1, 30)
      return c.num(
        `${kz(capital)} a 10% ao ano, durante 2 anos: quanto rendem os juros compostos a mais do que os simples, em Kz?`,
        capital * 0.01,
        `Compostos: ${kz(capital * 1.21)}; simples: ${kz(capital * 1.2)}. A diferença, ${kz(capital * 0.01)}, são os juros dos juros.`,
        1,
      )
    },
  ],
})
