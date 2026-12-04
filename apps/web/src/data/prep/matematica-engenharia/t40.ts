import { dec, logOf, sup, thousands } from '../kit'
import { topic } from './topic'

// Topic 40: logarithms at work. Theme from College Algebra 2e (CC BY 4.0), sections 6.7 and 6.8; written from scratch.

const two = (value: number) => Math.round(value * 100) / 100

export default topic({
  id: 't40',
  intro: [
    'Os logaritmos aparecem sempre que se pergunta "quanto tempo até…" num crescimento exponencial, e nas escalas que comprimem números enormes. Para saber quando um capital duplica a i% ao ano, resolve-se (1 + i)ᵗ = 2: t = ln 2 / ln(1 + i).',
    'As escalas logarítmicas contam potências de 10. O pH de uma solução é pH = −log[H⁺]: cada unidade a menos é uma solução 10 vezes mais ácida. O nível sonoro em decibéis é L = 10 log(I/I₀): multiplicar a intensidade por 10 soma 10 dB. Na escala de Richter, cada grau a mais é uma amplitude 10 vezes maior.',
    'Com a calculadora, qualquer logaritmo se faz pela mudança de base: log₃ 20 = ln 20 / ln 3 ≈ 2,73. Nos exames, dá a resposta com as casas decimais pedidas e com as unidades.',
  ],
  rule: 'aᵗ = b ⇔ t = ln b / ln a · duplicar a i%: t = ln 2 / ln(1 + i) · pH = −log[H⁺] · L = 10 log(I/I₀) · Richter: +1 grau = ×10.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'A 7% ao ano: t = ln 2 / ln 1,07 ≈ 10,24 anos para duplicar', note: 'Tempo de duplicação.' },
        { text: '[H⁺] = 10⁻⁴ mol/L: pH = 4', note: 'Ácido (abaixo de 7).' },
        { text: 'Intensidade 100 vezes maior: +20 dB', note: '10 log 100 = 20.' },
        {
          text: 'Sismo de 7 contra sismo de 5: amplitude 10² = 100 vezes maior',
          note: 'Dois graus de diferença.',
        },
        { text: 'pH 3 é "o dobro" de ácido de pH 6?', note: 'Erro comum: são 1000 vezes (10³).' },
      ],
    },
  ],
  points: [
    '"Quanto tempo até…" num modelo exponencial: logaritmo.',
    'pH, decibéis e Richter contam potências de 10.',
    'Mudança de base para a calculadora: ln b / ln a.',
    'Respeita as casas decimais e as unidades.',
  ],
  quiz: [
    { prompt: 'Uma solução com [H⁺] = 10⁻³ tem pH…', options: ['3', '−3', '1000'], answer: 0 },
    {
      prompt: 'Um som 10 vezes mais intenso tem mais quantos decibéis?',
      options: ['10 vezes mais', '10 dB', '1 dB'],
      answer: 1,
    },
    {
      prompt: 'Um sismo de grau 6 tem uma amplitude quantas vezes maior que um de grau 4?',
      options: ['2', '20', '100'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const rate = c.int(2, 15)
      const t = Math.log(2) / Math.log(1 + rate / 100)
      return c.num(
        `A ${rate}% de juros compostos ao ano, em quantos anos duplica um capital? (2 casas decimais)`,
        two(t),
        `(1 + ${dec(rate / 100)})ᵗ = 2 ⇔ t = ln 2 / ln ${dec(1 + rate / 100)} ≈ ${dec(two(t))} anos.`,
        0.011,
      )
    },
    (c) => {
      const n = c.int(1, 13)
      return c.num(
        `Uma solução tem [H⁺] = 10${sup(-n)} mol/L. Qual é o pH?`,
        n,
        `pH = −log 10${sup(-n)} = −(${dec(-n)}) = ${n}.`,
      )
    },
    (c) => {
      const [k, n] = [c.int(2, 9), c.int(2, 6)]
      const ph = n - Math.log10(k)
      return c.num(
        `Uma solução tem [H⁺] = ${k} × 10${sup(-n)} mol/L. Qual é o pH? (2 casas decimais)`,
        two(ph),
        `pH = −(log ${k} + log 10${sup(-n)}) = ${n} − log ${k} ≈ ${dec(two(ph))}.`,
        0.011,
      )
    },
    (c) => {
      const n = c.int(1, 6)
      return c.num(
        `A intensidade de um som passa a ser ${thousands(10 ** n)} vezes maior. Quantos decibéis sobe o nível?`,
        10 * n,
        `10 log ${thousands(10 ** n)} = 10 × ${n} = ${10 * n} dB.`,
      )
    },
    (c) => {
      const [b, v] = [c.pick([3, 5, 7] as const), c.int(10, 200)]
      const answer = Math.log(v) / Math.log(b)
      return c.num(
        `Usa a mudança de base: quanto é ${logOf(b)} ${v}? (2 casas decimais)`,
        two(answer),
        `ln ${v} / ln ${b} ≈ ${dec(two(answer))}.`,
        0.011,
      )
    },
    (c) => {
      const [half, k] = [c.int(2, 30), c.int(2, 5)]
      return c.num(
        `Uma substância tem meia-vida de ${half} anos. Ao fim de quantos anos resta 1/${2 ** k} da quantidade inicial?`,
        half * k,
        `(1/2)^(t/${half}) = 1/${2 ** k} = (1/2)${sup(k)}, logo t/${half} = ${k} e t = ${half * k} anos.`,
      )
    },
    (c) => {
      const [m1, d] = [c.int(3, 6), c.int(1, 3)]
      return c.num(
        `Um sismo de grau ${m1 + d} tem uma amplitude quantas vezes maior do que um de grau ${m1}?`,
        10 ** d,
        `${d} grau${d > 1 ? 's' : ''} de diferença: 10${sup(d)} = ${thousands(10 ** d)} vezes.`,
      )
    },
    (c) => {
      const [rate, ratio] = [c.int(5, 12), c.pick([1.5, 2, 3] as const)]
      const exact = Math.log(ratio) / Math.log(1 + rate / 100)
      return c.num(
        `A ${rate}% de juros compostos ao ano, ao fim de quantos anos completos o capital passa a ${dec(ratio)} vezes o inicial?`,
        Math.ceil(exact),
        `t = ln ${dec(ratio)} / ln ${dec(1 + rate / 100)} ≈ ${dec(two(exact))}: só ao fim de ${Math.ceil(exact)} anos completos.`,
      )
    },
    (c) => {
      const n = c.int(10, 50)
      const digits = String(2 ** n).length
      return c.num(
        `Quantos algarismos tem 2${sup(n)}? (Usa log 2 ≈ 0,30103.)`,
        digits,
        `log 2${sup(n)} = ${n} × 0,30103 ≈ ${dec(Math.round(n * 0.30103 * 1000) / 1000)}; a parte inteira mais 1 dá ${digits} algarismos.`,
      )
    },
  ],
})
