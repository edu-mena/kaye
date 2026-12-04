import { dec } from '../kit'
import { topic } from './topic'

// Topic 35: gravitational potential energy. Theme from OpenStax College Physics 2e (CC BY 4.0), section 7.3; written
// from scratch.

const TANKS = [500, 1000, 2000, 5000] as const

export default topic({
  id: 't35',
  intro: [
    'A energia potencial gravítica é a energia que um corpo tem pela sua altura: E_p = m g h, com h medido a partir de um nível de referência que se escolhe (o chão, a mesa…). Só as variações têm significado físico: ΔE_p = m g Δh.',
    'Subir um corpo de massa m de uma altura Δh, a velocidade constante, exige um trabalho m g Δh, que fica guardado como energia potencial; ao descer, essa energia pode passar a energia cinética. O trabalho do peso é W_P = −ΔE_p.',
    'O caminho não conta: levar uma caixa ao 3.º andar pela escada ou pelo elevador dá a mesma ΔE_p. Abaixo da referência, E_p é negativa. Erro comum: esquecer que h é a altura na vertical; numa rampa de comprimento L e ângulo θ, h = L sen θ.',
  ],
  rule: 'E_p = m g h (h acima da referência) · ΔE_p = m g Δh · W_P = −ΔE_p · o caminho não conta, só a altura vertical · rampa: h = L sen θ.',
  extra: [
    {
      type: 'table',
      caption: 'Uma pessoa de 60 kg (g = 10 m/s², andares de 3 m)',
      head: ['Sítio', 'h (m)', 'E_p (J)'],
      rows: [
        ['Rés-do-chão', '0', '0'],
        ['1.º andar', '3', '1800'],
        ['5.º andar', '15', '9000'],
        ['20.º andar', '60', '36 000'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'm = 2 kg a 5 m do chão: E_p = 2 × 10 × 5 = 100 J', note: 'm g h.' },
        { text: '60 kg do 1.º ao 5.º andar: ΔE_p = 60 × 10 × 12 = 7200 J', note: 'Só Δh.' },
        { text: 'Rampa de 10 m a 30°: h = 10 × 0,5 = 5 m', note: 'L sen θ.' },
        {
          text: 'Referência na mesa (0,8 m): um livro de 1 kg no chão tem E_p = −8 J',
          note: 'Pode ser negativa.',
        },
        { text: 'Pela escada a E_p muda mais?', note: 'Erro comum: a mesma Δh, a mesma ΔE_p.' },
      ],
    },
  ],
  points: ['E_p = m g h.', 'Só conta Δh.', 'W_P = −ΔE_p.', 'Rampa: h = L sen θ.'],
  quiz: [
    {
      prompt: 'Qual é a energia potencial de 3 kg a 10 m do chão? (g = 10 m/s²)',
      options: ['300 J', '30 J', '3000 J'],
      answer: 0,
    },
    {
      prompt:
        'Levar uma caixa ao 4.º andar pela escada, comparado com o elevador, dá uma variação de energia potencial…',
      options: ['maior', 'igual', 'menor'],
      answer: 1,
    },
    {
      prompt: 'Em E_p = m g h, h é…',
      options: ['o caminho percorrido', 'o comprimento da rampa', 'a altura acima da referência'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m, h] = [c.int(1, 50), c.int(1, 40)]
      return c.num(
        `Um vaso de ${m} kg está numa varanda a ${h} m do chão. Qual é a sua energia potencial em relação ao chão? (g = 10 m/s², J)`,
        10 * m * h,
        `E_p = m g h = ${m} × 10 × ${h} = ${10 * m * h} J.`,
      )
    },
    (c) => {
      const [m, from, rise] = [c.int(40, 90), c.int(0, 5), c.int(1, 8)]
      const to = from + rise
      return c.num(
        `Uma pessoa de ${m} kg sobe do ${from === 0 ? 'rés-do-chão' : `${from}.º andar`} ao ${to}.º andar (3 m por andar). Quanto aumenta a sua energia potencial? (g = 10 m/s², J)`,
        30 * m * rise,
        `Δh = ${rise} × 3 = ${3 * rise} m; ΔE_p = ${m} × 10 × ${3 * rise} = ${30 * m * rise} J.`,
      )
    },
    (c) => {
      const [m, h] = [c.int(1, 50), c.int(1, 40)]
      return c.num(
        `Um corpo de ${m} kg tem ${10 * m * h} J de energia potencial em relação ao chão. A que altura está? (g = 10 m/s², m)`,
        h,
        `h = E_p / (m g) = ${10 * m * h} ÷ ${10 * m} = ${h} m.`,
      )
    },
    (c) => {
      const [m, length] = [c.int(1, 40), c.int(2, 30)]
      return c.num(
        `Um carrinho de ${m} kg sobe ${length} m ao longo de uma rampa de 30°. Quanto aumenta a sua energia potencial? (g = 10 m/s², J)`,
        5 * m * length,
        `h = ${length} × sen 30° = ${dec(length / 2)} m; ΔE_p = ${m} × 10 × ${dec(length / 2)} = ${5 * m * length} J.`,
      )
    },
    (c) => {
      const [litres, h] = [c.pick(TANKS), c.int(5, 30)]
      return c.num(
        `Um depósito de água com ${litres} L (${litres} kg) está ${h} m acima da torneira. Quanta energia potencial tem a água em relação à torneira? (g = 10 m/s², kJ)`,
        (10 * litres * h) / 1000,
        `E_p = ${litres} × 10 × ${h} = ${10 * litres * h} J = ${dec((10 * litres * h) / 1000)} kJ.`,
        1e-9,
      )
    },
    (c) => {
      const floor = c.int(2, 9)
      return c.ask(
        `Uma caixa é levada ao ${floor}.º andar, uma vez pela escada e outra no elevador. Como são as variações de energia potencial?`,
        'iguais',
        ['maior pela escada', 'maior no elevador', 'depende do tempo que demora'],
        'ΔE_p = m g Δh: só depende da subida na vertical, não do caminho nem do tempo.',
      )
    },
    (c) => {
      const [m, depth] = [c.int(1, 20), c.int(1, 30)]
      return c.num(
        `Tomando o chão como referência, qual é a energia potencial de um balde de ${m} kg no fundo de um poço, ${depth} m abaixo do chão? (g = 10 m/s², J, com sinal)`,
        -10 * m * depth,
        `Abaixo da referência, h = −${depth} m: E_p = ${m} × 10 × (−${depth}) = ${dec(-10 * m * depth)} J.`,
      )
    },
    (c) => {
      const [m, h] = [c.int(1, 6) * 500, c.int(2, 40)]
      return c.num(
        `Uma grua levanta ${m} kg de ferro a ${h} m de altura. Quanto aumenta a energia potencial? (g = 10 m/s², kJ)`,
        (10 * m * h) / 1000,
        `ΔE_p = ${m} × 10 × ${h} = ${10 * m * h} J = ${dec((10 * m * h) / 1000)} kJ.`,
        1e-9,
      )
    },
    (c) => {
      const k = c.pick([2, 3, 4] as const)
      return c.ask(
        `Um corpo é levado a uma altura ${k} vezes maior (a mesma referência). A sua energia potencial fica…`,
        `${k} vezes maior`,
        [`${k * k} vezes maior`, 'igual', `${k} vezes menor`],
        `E_p = m g h é proporcional a h: fica ${k} vezes maior.`,
      )
    },
  ],
})
