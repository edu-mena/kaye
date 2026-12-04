import { dec, thousands } from '../kit'
import { topic } from './topic'

// Topic 40: efficiency and the electric energy paid in kilowatt-hours. Theme from OpenStax College Physics 2e
// (CC BY 4.0), sections 7.6 and 20.4; written from scratch.

const EFFICIENCIES = [20, 25, 40, 50, 60, 75, 80, 90] as const
const DEVICES = [
  { name: 'um frigorífico', watts: 150 },
  { name: 'um ar condicionado', watts: 1500 },
  { name: 'uma televisão', watts: 100 },
  { name: 'um ferro de engomar', watts: 1000 },
  { name: 'uma ventoinha', watts: 50 },
] as const

const LOSSES = [
  'em energia térmica (aquecimento)',
  'em energia potencial gravítica',
  'em massa',
  'desaparece sem deixar nada',
]

export default topic({
  id: 't40',
  intro: [
    'Nenhuma máquina aproveita toda a energia que recebe: parte perde-se, quase sempre como energia térmica. O rendimento é η = E_útil / E_fornecida = P_útil / P_fornecida, um número entre 0 e 1 (ou em %). Um motor elétrico chega a 90%; um motor de carro a gasolina fica pelos 25 a 30%.',
    'A energia elétrica paga-se em quilowatts-hora: 1 kWh é a energia que um aparelho de 1 kW gasta numa hora, 1 kWh = 1000 W × 3600 s = 3,6 × 10⁶ J = 3,6 MJ. Energia = potência × tempo: E (kWh) = P (kW) × t (h).',
    'O custo é a energia em kWh vezes o preço de cada kWh. Um ar condicionado de 1,5 kW ligado 8 h por dia gasta 12 kWh por dia. Erro comum: multiplicar watts por horas e chamar-lhe kWh; primeiro passam-se os watts a kW (÷ 1000).',
  ],
  rule: 'η = E_útil / E_fornecida = P_útil / P_fornecida (sempre < 1) · perdida = fornecida − útil · E (kWh) = P (kW) × t (h) · 1 kWh = 3,6 MJ · custo = kWh × preço.',
  extra: [
    {
      type: 'table',
      caption: 'O consumo de uma casa num dia',
      head: ['Aparelho', 'Potência', 'Horas', 'kWh'],
      rows: [
        ['Frigorífico', '150 W', '24', '3,6'],
        ['Ar condicionado', '1500 W', '8', '12'],
        ['Televisão', '100 W', '5', '0,5'],
        ['5 lâmpadas LED', '50 W', '6', '0,3'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Um motor recebe 1000 J e dá 800 J úteis: η = 0,8 = 80%', note: 'Útil ÷ fornecida.' },
        { text: 'Perderam-se 200 J, sobretudo como energia térmica', note: 'O motor aquece.' },
        { text: 'Um ferro de 1000 W durante 2 h: 1 kW × 2 h = 2 kWh', note: 'kW × h.' },
        { text: '2 kWh = 2 × 3,6 = 7,2 MJ', note: '1 kWh = 3,6 MJ.' },
        { text: '1500 W × 8 h = 12 000 kWh?', note: 'Erro comum: 1,5 kW × 8 h = 12 kWh.' },
      ],
    },
  ],
  points: ['η = útil / fornecida.', 'η < 1 sempre.', 'E (kWh) = P (kW) × t (h).', '1 kWh = 3,6 MJ.'],
  quiz: [
    {
      prompt: 'Um motor recebe 500 W e dá 400 W úteis. Qual é o rendimento?',
      options: ['80%', '125%', '20%'],
      answer: 0,
    },
    { prompt: 'Um aparelho de 2 kW ligado 3 h gasta…', options: ['5 kWh', '6 kWh', '0,67 kWh'], answer: 1 },
    {
      prompt: 'Um rendimento de 100% numa máquina real…',
      options: ['é comum', 'é o dos motores elétricos', 'não é possível'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [eta, supplied] = [c.pick(EFFICIENCIES), c.int(1, 20) * 100]
      const useful = (eta * supplied) / 100
      return c.num(
        `Um motor recebe ${thousands(supplied)} J e fornece ${thousands(useful)} J de trabalho útil. Qual é o rendimento? (%)`,
        eta,
        `η = ${thousands(useful)} ÷ ${thousands(supplied)} = ${dec(eta / 100)} = ${eta}%.`,
      )
    },
    (c) => {
      const [eta, supplied] = [c.pick(EFFICIENCIES), c.int(1, 30) * 100]
      return c.num(
        `Um motor elétrico com rendimento de ${eta}% recebe ${thousands(supplied)} W. Que potência útil fornece? (W)`,
        (eta * supplied) / 100,
        `P_útil = ${dec(eta / 100)} × ${thousands(supplied)} = ${thousands((eta * supplied) / 100)} W.`,
      )
    },
    (c) => {
      const [eta, supplied] = [c.pick(EFFICIENCIES), c.int(1, 30) * 100]
      return c.num(
        `Um motor com rendimento de ${eta}% recebe ${thousands(supplied)} J. Quanta energia se perde? (J)`,
        ((100 - eta) * supplied) / 100,
        `Útil: ${thousands((eta * supplied) / 100)} J; perdida: ${thousands(supplied)} − ${thousands((eta * supplied) / 100)} = ${thousands(((100 - eta) * supplied) / 100)} J.`,
      )
    },
    (c) => {
      const [device, hours] = [c.pick(DEVICES), c.int(1, 24)]
      const kwh = (device.watts * hours) / 1000
      return c.num(
        `Quantos kWh gasta ${device.name} de ${device.watts} W em ${hours} h de funcionamento?`,
        kwh,
        `${device.watts} W = ${dec(device.watts / 1000)} kW; E = ${dec(device.watts / 1000)} × ${hours} = ${dec(kwh)} kWh.`,
        1e-9,
      )
    },
    (c) => {
      const kwh = c.int(1, 40)
      return c.num(
        `Quantos megajoules (MJ) são ${kwh} kWh?`,
        kwh * 3.6,
        `1 kWh = 3,6 MJ: ${kwh} × 3,6 = ${dec(kwh * 3.6)} MJ.`,
        1e-9,
      )
    },
    (c) => {
      const [device, hours, days, price] = [
        c.pick(DEVICES),
        c.int(1, 10),
        c.pick([7, 30] as const),
        c.int(2, 15) * 5,
      ]
      const kwh = (device.watts * hours * days) / 1000
      return c.num(
        `Liga-se ${device.name} de ${device.watts} W durante ${hours} h por dia, ${days} dias seguidos, e o kWh custa ${price} Kz. Quanto custa essa energia? (Kz)`,
        kwh * price,
        `E = ${dec(device.watts / 1000)} kW × ${hours * days} h = ${dec(kwh)} kWh; custo = ${dec(kwh)} × ${price} = ${dec(kwh * price)} Kz.`,
        1e-9,
      )
    },
    (c) => {
      const [m, h, eta] = [c.int(1, 20) * 10, c.int(2, 20), c.pick([50, 80] as const)]
      const useful = 10 * m * h
      return c.num(
        `Um motor com rendimento de ${eta}% levanta ${m} kg a ${h} m de altura. Quanta energia elétrica recebe? (g = 10 m/s², J)`,
        (useful * 100) / eta,
        `Útil: m g h = ${thousands(useful)} J; fornecida = ${thousands(useful)} ÷ ${dec(eta / 100)} = ${thousands((useful * 100) / eta)} J.`,
      )
    },
    (c) => {
      const machine = c.pick([
        'um motor de carro',
        'uma lâmpada antiga, de incandescência',
        'um motor elétrico',
      ])
      return c.ask(
        `Para onde vai, sobretudo, a energia que ${machine} recebe e não aproveita?`,
        LOSSES[0],
        LOSSES.slice(1),
        'A energia não desaparece: a parte não aproveitada passa quase toda a energia térmica, e a máquina aquece.',
      )
    },
    (c) => {
      const [hours, bulbs] = [c.int(2, 10), c.int(1, 8)]
      const saved = ((60 - 9) * bulbs * hours * 30) / 1000
      return c.num(
        `Uma casa troca ${bulbs} lâmpada(s) de 60 W por LED de 9 W, ligadas ${hours} h por dia. Quantos kWh poupa em 30 dias?`,
        saved,
        `Poupa ${51 * bulbs} W = ${dec((51 * bulbs) / 1000)} kW durante ${hours * 30} h: ${dec(saved)} kWh.`,
        1e-9,
      )
    },
  ],
})
