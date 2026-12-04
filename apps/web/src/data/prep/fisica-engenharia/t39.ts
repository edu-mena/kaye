import { dec, thousands } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 39: power (P = W / t and P = F v). Theme from OpenStax College Physics 2e (CC BY 4.0), section 7.7; written
// from scratch.

const MOTORS = [500, 1000, 2000] as const

export default topic({
  id: 't39',
  intro: [
    'A potência mede a rapidez com que se realiza trabalho, ou se transfere energia: P = W / t, em watts (1 W = 1 J/s). Subir a mesma escada a correr ou a andar exige o mesmo trabalho, mas a correr é precisa mais potência.',
    'Para uma força que empurra um corpo a velocidade constante, P = F v. Por isso, um carro a velocidade constante numa estrada usa a potência do motor só para vencer o atrito e o ar: P = F_resistência × v.',
    'Unidades: 1 kW = 1000 W; o cavalo-vapor, 1 cv ≈ 735 W, ainda aparece nos carros. Erro comum: confundir potência (W) com energia (J); uma lâmpada de 60 W gasta 60 J em cada segundo.',
  ],
  rule: 'P = W / t = ΔE / t (1 W = 1 J/s) · a velocidade constante: P = F v · 1 kW = 1000 W · 1 cv ≈ 735 W.',
  extra: [
    {
      type: 'table',
      caption: 'Potências típicas',
      head: ['Aparelho', 'Potência'],
      rows: [
        ['Lâmpada LED', '10 W'],
        ['Ventoinha', '50 W'],
        ['Pessoa a subir escadas', 'cerca de 300 W'],
        ['Ferro de engomar', '1000 W'],
        ['Carro pequeno', 'cerca de 50 kW'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '600 J em 2 s: P = 300 W', note: 'W / t.' },
        { text: 'Pessoa de 60 kg sobe 10 m em 20 s: P = 6000 ÷ 20 = 300 W', note: 'm g h / t.' },
        { text: 'Motor que puxa 500 N a 20 m/s: P = 10 000 W = 10 kW', note: 'P = F v.' },
        { text: '100 cv ≈ 100 × 735 = 73 500 W ≈ 73,5 kW', note: 'Cavalos para watts.' },
        { text: 'Uma lâmpada de 60 W gasta 60 J?', note: 'Erro comum: 60 J em cada segundo.' },
      ],
    },
  ],
  points: ['P = W / t.', 'P = F v.', '1 kW = 1000 W.', 'Potência não é energia.'],
  quiz: [
    {
      prompt: 'Um motor realiza 1200 J de trabalho em 4 s. Qual é a potência?',
      options: ['300 W', '4800 W', '0,003 W'],
      answer: 0,
    },
    {
      prompt: 'Um carro anda a 30 m/s com o motor a fazer 1000 N. Qual é a potência?',
      options: ['33 W', '30 kW', '1030 W'],
      answer: 1,
    },
    {
      prompt: 'Uma lâmpada de 10 W, ligada durante 1 minuto, gasta…',
      options: ['10 J', '60 J', '600 J'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [power, t] = [c.int(1, 40) * 25, c.int(2, 30)]
      return c.num(
        `Um motor realiza ${thousands(power * t)} J de trabalho em ${t} s. Qual é a potência? (W)`,
        power,
        `P = W / t = ${thousands(power * t)} ÷ ${t} = ${power} W.`,
      )
    },
    (c) => {
      const [m, h, t] = [c.int(40, 90), c.int(3, 20), c.int(5, 40)]
      const answer = tenth((10 * m * h) / t)
      return c.num(
        `Uma pessoa de ${m} kg sobe ${h} m de escadas em ${t} s. Que potência desenvolve, no mínimo? (g = 10 m/s², W, arredonda às décimas)`,
        answer,
        `W = m g h = ${10 * m * h} J; P = ${10 * m * h} ÷ ${t} ≈ ${dec(answer)} W.`,
        0.051,
      )
    },
    (c) => {
      const [force, v] = [c.int(2, 30) * 100, c.int(5, 35)]
      return c.num(
        `Um camião segue a ${v} m/s constantes com o motor a fazer ${force} N. Qual é a potência do motor? (kW)`,
        (force * v) / 1000,
        `P = F v = ${force} × ${v} = ${thousands(force * v)} W = ${dec((force * v) / 1000)} kW.`,
        1e-9,
      )
    },
    (c) => {
      const [power, minutes] = [c.pick([5, 9, 10, 40, 60, 100] as const), c.int(1, 30)]
      return c.num(
        `Uma lâmpada de ${power} W fica ligada ${minutes} min. Quanta energia gasta? (J)`,
        power * minutes * 60,
        `E = P t = ${power} × ${minutes * 60} = ${thousands(power * minutes * 60)} J.`,
      )
    },
    (c) => {
      const [power, m, h] = [c.pick(MOTORS), c.int(1, 20) * 10, c.int(2, 20)]
      const answer = tenth((10 * m * h) / power)
      return c.num(
        `Um guincho de ${power} W levanta ${m} kg a ${h} m de altura, a velocidade constante. Quanto tempo demora? (g = 10 m/s², s, arredonda às décimas)`,
        answer,
        `W = ${m} × 10 × ${h} = ${10 * m * h} J; t = W / P = ${10 * m * h} ÷ ${power} ≈ ${dec(answer)} s.`,
        0.051,
      )
    },
    (c) => {
      const cv = c.int(5, 30) * 10
      return c.num(
        `O motor de um carro tem ${cv} cv. Quantos kW são? (1 cv = 735 W)`,
        (cv * 735) / 1000,
        `${cv} × 735 = ${thousands(cv * 735)} W = ${dec((cv * 735) / 1000)} kW.`,
        1e-9,
      )
    },
    (c) => {
      const [force, v] = [c.int(3, 20) * 100, c.int(10, 35)]
      return c.num(
        `Numa autoestrada, um carro segue a ${v} m/s constantes com o motor a dar ${dec((force * v) / 1000)} kW. Quanto valem juntos o atrito e a resistência do ar? (N)`,
        force,
        `Velocidade constante: o motor equilibra as resistências, F = P / v = ${thousands(force * v)} ÷ ${v} = ${force} N.`,
        1e-9,
      )
    },
    (c) => {
      const [fast, slow, m] = [c.int(5, 15), c.int(20, 40), c.int(40, 90)]
      return c.ask(
        `Duas pessoas, ambas com ${m} kg, sobem a mesma escada: uma em ${fast} s e a outra em ${slow} s. Como comparam o trabalho e a potência?`,
        `o mesmo trabalho; mais potência a de ${fast} s`,
        [
          `mais trabalho e mais potência a de ${fast} s`,
          `o mesmo trabalho; mais potência a de ${slow} s`,
          'o mesmo trabalho e a mesma potência',
        ],
        `W = m g h é o mesmo; P = W / t é maior para quem demora menos, ${fast} s.`,
      )
    },
    (c) => {
      const [litres, h] = [c.int(1, 12) * 30, c.int(2, 20)]
      return c.num(
        `Uma bomba eleva ${litres} L de água (${litres} kg) por minuto até um depósito ${h} m acima. Que potência útil tem? (g = 10 m/s², W)`,
        (10 * litres * h) / 60,
        `Por minuto, W = ${litres} × 10 × ${h} = ${thousands(10 * litres * h)} J; P = ${thousands(10 * litres * h)} ÷ 60 = ${dec((10 * litres * h) / 60)} W.`,
        1e-9,
      )
    },
  ],
})
