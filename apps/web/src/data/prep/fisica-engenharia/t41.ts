import { dec, thousands } from '../kit'
import { topic } from './topic'

// Topic 41: linear momentum (p = m v). Theme from OpenStax College Physics 2e (CC BY 4.0), section 8.1; written from
// scratch.

const CAR_SPEEDS = [10, 15, 20, 25, 30] as const

export default topic({
  id: 't41',
  intro: [
    'A quantidade de movimento (ou momento linear) de um corpo é p = m v, em kg·m/s. É um vetor, com a direção e o sentido da velocidade: num eixo, tem o sinal da velocidade. Junta numa só grandeza "quanto pesa" e "quão depressa vai": é tanto mais difícil parar um corpo quanto maior o seu p.',
    'Um camião lento pode ter mais quantidade de movimento do que um carro rápido: 10 000 kg a 5 m/s dão 50 000 kg·m/s, um carro de 1000 kg a 30 m/s dá 30 000 kg·m/s. A quantidade de movimento de um sistema é a soma (vetorial) das de cada corpo.',
    'A 2.ª lei de Newton pode escrever-se com p: a resultante é a rapidez com que p muda, F = Δp / Δt. Erro comum: somar os módulos das quantidades de movimento de corpos que andam em sentidos opostos; com sinal, podem até dar zero.',
  ],
  rule: 'p = m v (kg·m/s), vetor com o sentido de v · sistema: p_total = p₁ + p₂ + … (com sinal) · F = Δp / Δt.',
  extra: [
    {
      type: 'table',
      caption: 'Quantidades de movimento típicas',
      head: ['Corpo', 'm (kg)', 'v (m/s)', 'p (kg·m/s)'],
      rows: [
        ['Bola de futebol chutada', '0,45', '30', '13,5'],
        ['Corredor', '70', '8', '560'],
        ['Carro na cidade', '1000', '15', '15 000'],
        ['Camião lento', '10 000', '5', '50 000'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'm = 70 kg a 8 m/s: p = 560 kg·m/s', note: 'p = m v.' },
        { text: 'A 4 m/s para a esquerda (negativo): p = −280 kg·m/s', note: 'O sinal da velocidade.' },
        { text: '2 kg a +3 m/s e 1 kg a −6 m/s: p_total = 6 − 6 = 0', note: 'Soma com sinal.' },
        { text: 'De 10 para 20 m/s com 1000 kg: Δp = 10 000 kg·m/s', note: 'm Δv.' },
        { text: 'Sentidos opostos: 6 + 6 = 12?', note: 'Erro comum: com sinal, 6 − 6 = 0.' },
      ],
    },
  ],
  points: ['p = m v.', 'É um vetor: tem sinal.', 'O sistema: soma com sinal.', 'F = Δp / Δt.'],
  quiz: [
    {
      prompt: 'Qual é a quantidade de movimento de 5 kg a 4 m/s?',
      options: ['20 kg·m/s', '1,25 kg·m/s', '9 kg·m/s'],
      answer: 0,
    },
    {
      prompt:
        'Dois corpos iguais andam à mesma rapidez em sentidos opostos. A quantidade de movimento total é…',
      options: ['o dobro da de um', 'nula', 'igual à de um'],
      answer: 1,
    },
    {
      prompt: 'A quantidade de movimento tem a direção e o sentido…',
      options: ['da força', 'do peso', 'da velocidade'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m, v] = [c.int(1, 100), c.int(1, 30)]
      return c.num(
        `Qual é a quantidade de movimento de um corpo de ${m} kg a ${v} m/s? (kg·m/s)`,
        m * v,
        `p = m v = ${m} × ${v} = ${m * v} kg·m/s.`,
      )
    },
    (c) => {
      const [m, v] = [c.int(8, 15) * 100, c.pick(CAR_SPEEDS)]
      return c.num(
        `Um carro de ${m} kg anda a ${v} m/s. Qual é a sua quantidade de movimento? (kg·m/s)`,
        m * v,
        `p = ${m} × ${v} = ${thousands(m * v)} kg·m/s.`,
      )
    },
    (c) => {
      const [m, v] = [c.int(1, 50), c.int(1, 20)]
      return c.num(
        `Um corpo com ${m * v} kg·m/s de quantidade de movimento anda a ${v} m/s. Qual é a massa? (kg)`,
        m,
        `m = p / v = ${m * v} ÷ ${v} = ${m} kg.`,
      )
    },
    (c) => {
      const [m1, v1, m2, v2] = [c.int(1, 10), c.int(1, 10), c.int(1, 10), c.int(1, 10)]
      const total = m1 * v1 - m2 * v2
      return c.num(
        `Um carrinho de ${m1} kg anda a ${v1} m/s para a direita e outro de ${m2} kg a ${v2} m/s para a esquerda. Qual é a quantidade de movimento total? (kg·m/s, positiva para a direita)`,
        total,
        `p = ${m1} × ${v1} + ${m2} × (−${v2}) = ${m1 * v1} − ${m2 * v2} = ${dec(total)} kg·m/s.`,
      )
    },
    (c) => {
      const [truck, slow, car] = [c.int(5, 20) * 1000, c.int(2, 6), c.int(8, 15) * 100]
      const fast = c.int(20, 35)
      const [heavy, quick] = [truck * slow, car * fast]
      const right = heavy > quick ? 'o camião' : heavy < quick ? 'o carro' : 'têm a mesma'
      return c.ask(
        `Qual tem mais quantidade de movimento: um camião de ${thousands(truck)} kg a ${slow} m/s ou um carro de ${car} kg a ${fast} m/s?`,
        right,
        ['o camião', 'o carro', 'têm a mesma'],
        `Camião: ${thousands(truck * slow)} kg·m/s; carro: ${thousands(car * fast)} kg·m/s.`,
      )
    },
    (c) => {
      const [m, v0, gain] = [c.int(1, 20), c.int(0, 10), c.int(1, 10)]
      return c.num(
        `Um corpo de ${m} kg passa de ${v0} m/s para ${v0 + gain} m/s, no mesmo sentido. Quanto varia a quantidade de movimento? (kg·m/s)`,
        m * gain,
        `Δp = m Δv = ${m} × ${gain} = ${m * gain} kg·m/s.`,
      )
    },
    (c) => {
      const [grams, v] = [c.pick([45, 57, 150, 450] as const), c.int(5, 40)]
      const p = (grams * v) / 1000
      return c.num(
        `Uma bola de ${grams} g anda a ${v} m/s. Qual é a sua quantidade de movimento? (kg·m/s)`,
        p,
        `m = ${dec(grams / 1000)} kg; p = ${dec(grams / 1000)} × ${v} = ${dec(p)} kg·m/s.`,
        1e-9,
      )
    },
    (c) => {
      const [m, n] = [c.int(50, 100), c.int(2, 8)]
      return c.num(
        `Um ciclista e a bicicleta têm, juntos, ${m} kg e andam a ${18 * n} km/h. Qual é a quantidade de movimento? (kg·m/s)`,
        m * 5 * n,
        `${18 * n} km/h = ${5 * n} m/s; p = ${m} × ${5 * n} = ${m * 5 * n} kg·m/s.`,
      )
    },
    (c) => {
      const [m, v] = [c.int(1, 20), c.int(1, 15)]
      return c.ask(
        `Uma bola de ${m} kg vai a ${v} m/s contra uma parede e volta para trás com a mesma rapidez. Qual é o módulo da variação da quantidade de movimento?`,
        `${2 * m * v} kg·m/s`,
        ['0 kg·m/s', `${m * v} kg·m/s`, `${m * v * v} kg·m/s`],
        `Com sinal: Δp = ${m} × (−${v}) − ${m} × ${v} = −${2 * m * v}; o módulo é ${2 * m * v} kg·m/s, não zero.`,
      )
    },
  ],
})
