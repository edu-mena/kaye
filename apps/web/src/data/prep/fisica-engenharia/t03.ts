import { dec, sup, thousands, type MathCtx } from '../kit'
import { topic } from './topic'

// Topic 3: significant figures and order of magnitude. Theme from OpenStax College Physics 2e (CC BY 4.0),
// section 1.3; written from scratch.

/** A measurement with `n` significant figures and none of them a trailing zero: "4,27" for n = 3. */
function measure(c: MathCtx, n: number): string {
  const digits = [c.int(1, 9), ...Array.from({ length: n - 2 }, () => c.int(0, 9)), c.int(1, 9)]
  return `${digits[0]},${digits.slice(1).join('')}`
}

/** The power of ten closest to `value` (a mantissa of √10 or more goes up). */
function magnitude(value: number): number {
  const power = Math.floor(Math.log10(value))
  return value / 10 ** power >= Math.sqrt(10) ? power + 1 : power
}

const MANTISSAS = [1.2, 1.8, 2.5, 3, 4, 5.5, 6.5, 8.1] as const

export default topic({
  id: 't03',
  intro: [
    'Uma medida diz até onde se mediu: 2,5 m e 2,50 m não são a mesma coisa, porque a segunda foi medida ao centímetro. Os algarismos significativos são os que se mediram. Contam todos os algarismos diferentes de zero, os zeros entre eles e os zeros à direita depois da vírgula. Não contam os zeros à esquerda: 0,0045 tem só dois (o 4 e o 5).',
    'Nas contas, o resultado não pode ser mais preciso do que os dados. Ao multiplicar ou dividir, fica com o número de algarismos significativos do dado que tem menos. Ao somar ou subtrair, fica com o número de casas decimais do dado que tem menos.',
    'A ordem de grandeza é a potência de 10 mais próxima de um valor: escreve-se em notação científica, a × 10ⁿ, e se a for menor do que √10 ≈ 3,16 a ordem é 10ⁿ; se for maior ou igual, é 10ⁿ⁺¹. Serve para estimar e para detetar contas absurdas.',
  ],
  rule: 'Contam: os não nulos, os zeros entre eles e à direita depois da vírgula · não contam: os zeros à esquerda · × e ÷: menos algarismos significativos · + e −: menos casas decimais · ordem de grandeza: a < 3,16 → 10ⁿ, senão 10ⁿ⁺¹.',
  extra: [
    {
      type: 'table',
      caption: 'Quantos algarismos significativos?',
      head: ['Medida', 'Algarismos significativos', 'Porquê'],
      rows: [
        ['4,07', '3', 'O zero está entre não nulos'],
        ['0,0052', '2', 'Os zeros à esquerda não contam'],
        ['2,50', '3', 'O zero à direita depois da vírgula conta'],
        ['3,0 × 10⁵', '2', 'Conta-se só a mantissa'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '2,5 × 3,14 = 7,85 ≈ 7,9', note: 'Fica com 2 algarismos, os de 2,5.' },
        { text: '12,1 + 0,25 = 12,35 ≈ 12,4', note: 'Fica com 1 casa decimal, a de 12,1.' },
        { text: '0,004 567 com 2 algarismos: 0,0046', note: 'Arredonda no segundo algarismo que conta.' },
        { text: '6,5 × 10⁴: ordem de grandeza 10⁵', note: '6,5 é maior do que 3,16.' },
        {
          text: '0,0045 tem 4 algarismos significativos?',
          note: 'Erro comum: tem 2, os zeros à esquerda não contam.',
        },
      ],
    },
  ],
  points: [
    'Zeros à esquerda não contam.',
    '× e ÷: o menor número de algarismos.',
    '+ e −: o menor número de casas decimais.',
    'Ordem de grandeza: compara com 3,16.',
  ],
  quiz: [
    { prompt: 'Quantos algarismos significativos tem 0,0045?', options: ['2', '4', '5'], answer: 0 },
    { prompt: 'Qual é a ordem de grandeza de 5 × 10³?', options: ['10³', '10⁴', '10²'], answer: 1 },
    {
      prompt: 'Ao multiplicar 2,5 por 3,142, o resultado fica com…',
      options: ['4 algarismos', '3 algarismos', '2 algarismos'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const n = c.int(2, 4)
      const digits = [c.int(1, 9), ...Array.from({ length: n - 2 }, () => c.int(0, 9)), c.int(1, 9)].join('')
      const trailing = c.int(0, 1) === 1
      const text = trailing ? `${digits[0]},${digits.slice(1)}0` : `0,${'0'.repeat(c.int(1, 3))}${digits}`
      const answer = trailing ? n + 1 : n
      return c.num(
        `Quantos algarismos significativos tem ${text}?`,
        answer,
        trailing
          ? `Contam os ${n} algarismos não nulos e o zero à direita depois da vírgula: ${answer}.`
          : `Os zeros à esquerda não contam; ficam ${digits}: ${answer}.`,
      )
    },
    (c) => {
      const [mantissa, power] = [c.pick(MANTISSAS), c.int(2, 8)]
      const order = mantissa >= Math.sqrt(10) ? power + 1 : power
      return c.ask(
        `Qual é a ordem de grandeza de ${dec(mantissa)} × 10${sup(power)}?`,
        `10${sup(order)}`,
        [`10${sup(power)}`, `10${sup(power + 1)}`, `10${sup(power - 1)}`],
        `${dec(mantissa)} é ${order > power ? 'maior ou igual a' : 'menor do que'} √10 ≈ 3,16: a ordem é 10${sup(order)}.`,
      )
    },
    (c) => {
      const [p, q] = [c.int(2, 4), c.int(2, 4)]
      return c.num(
        `Com quantos algarismos significativos se escreve o resultado de ${measure(c, p)} × ${measure(c, q)}?`,
        Math.min(p, q),
        `Os dados têm ${p} e ${q} algarismos significativos; num produto fica o menor: ${Math.min(p, q)}.`,
      )
    },
    (c) => {
      const tenths = c.int(10, 99) * 10 + c.int(1, 9)
      const hundredths = c.int(1, 9) * 10 + c.int(1, 9)
      const thousandths = c.int(1, 9) * 100 + c.int(0, 9) * 10 + c.int(1, 9)
      const total = tenths * 100 + hundredths * 10 + thousandths
      const answer = Math.round(total / 100) / 10
      return c.num(
        `Soma e escreve com a precisão certa: ${dec(tenths / 10)} + ${dec(hundredths / 100)} + ${dec(thousandths / 1000)}.`,
        answer,
        `A soma dá ${dec(total / 1000)}; o dado menos preciso tem 1 casa decimal, logo ${dec(answer)}.`,
        1e-9,
      )
    },
    (c) => {
      const [whole, places, n] = [c.int(10000, 99999), c.int(1, 6), c.int(2, 3)]
      const step = 10 ** (5 - n)
      const answer = (Math.round(whole / step) * step) / 10 ** places
      return c.num(
        `Arredonda ${dec(whole / 10 ** places)} a ${n} algarismos significativos.`,
        answer,
        `Guardam-se os ${n} primeiros algarismos e arredonda-se pelo seguinte: ${dec(answer)}.`,
        1e-12,
      )
    },
    (c) => {
      // Two digits, the second not zero, so the mantissa always has one decimal.
      const [digits, power] = [c.int(1, 9) * 10 + c.int(1, 9), c.pick([-5, -4, -3, -2, 3, 4, 5, 6] as const)]
      const value = power < 0 ? digits / 10 ** (1 - power) : digits * 10 ** (power - 1)
      const right = `${dec(digits / 10)} × 10${sup(power)}`
      return c.ask(
        `Como se escreve ${power < 0 ? dec(value) : thousands(value)} m em notação científica?`,
        right,
        [
          `${dec(digits / 10)} × 10${sup(power + 1)}`,
          `${dec(digits / 10)} × 10${sup(power - 1)}`,
          `${digits} × 10${sup(power)}`,
        ],
        `A vírgula fica depois do primeiro algarismo não nulo: ${right}.`,
      )
    },
    (c) => {
      const years = c.int(2, 90)
      const seconds = years * 365 * 24 * 3600
      const order = magnitude(seconds)
      return c.ask(
        `Qual é a ordem de grandeza do número de segundos em ${years} anos?`,
        `10${sup(order)}`,
        [`10${sup(order + 1)}`, `10${sup(order - 1)}`, `10${sup(order + 2)}`],
        `${years} × 365 × 24 × 3 600 = ${thousands(seconds)} s, cuja potência de 10 mais próxima é 10${sup(order)}.`,
      )
    },
    (c) => {
      const [first, zeros, power] = [c.int(1, 9), c.int(0, 2), c.int(2, 8)]
      const text = zeros === 0 ? `${first},${c.int(1, 9)}` : `${first},${'0'.repeat(zeros)}`
      const answer = zeros === 0 ? 2 : 1 + zeros
      return c.num(
        `Quantos algarismos significativos tem ${text} × 10${sup(power)}?`,
        answer,
        `Contam-se só os algarismos de ${text} (os zeros depois da vírgula contam): ${answer}.`,
      )
    },
    (c) => {
      const distance = c.int(10, 99) * 10 + c.int(1, 9)
      const time = c.int(1, 9) * 10 + c.int(1, 9)
      const speed = Number((distance / (time / 10)).toPrecision(2))
      return c.num(
        `Um carro percorre ${distance} m em ${dec(time / 10)} s. Qual é a velocidade média, com os algarismos significativos certos? (m/s)`,
        speed,
        `${distance} ÷ ${dec(time / 10)} = ${dec(Math.round((distance * 10000) / time) / 1000)}; o tempo tem 2 algarismos significativos, logo ${dec(speed)} m/s.`,
        1e-9,
      )
    },
  ],
})
