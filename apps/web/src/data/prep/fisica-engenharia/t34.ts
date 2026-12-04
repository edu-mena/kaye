import { dec, thousands } from '../kit'
import { topic } from './topic'

// Topic 34: kinetic energy and the work-energy theorem. Theme from OpenStax College Physics 2e (CC BY 4.0), section
// 7.2; written from scratch.

const CAR_SPEEDS = [10, 15, 20, 25, 30] as const
const STOPS = [20, 25, 40, 50, 80, 100] as const

export default topic({
  id: 't34',
  intro: [
    'A energia cinética é a energia de um corpo por estar em movimento: E_c = ½ m v², em joules. Depende do quadrado da velocidade: com o dobro da velocidade, a energia fica 4 vezes maior; com o dobro da massa, só 2 vezes.',
    'Teorema do trabalho-energia: o trabalho total das forças sobre um corpo é igual à variação da sua energia cinética, W_total = ΔE_c = ½ m v² − ½ m v₀². Trabalho total positivo acelera; negativo trava.',
    'Daqui sai a distância de travagem: uma força de travagem F constante para um carro em d = ½ m v² / F, que cresce com o quadrado da velocidade; a 100 km/h, o carro precisa de cerca do dobro da distância que a 70 km/h. Erro comum: pôr v em km/h na fórmula; tem de estar em m/s.',
  ],
  rule: 'E_c = ½ m v² (J) · v × 2 ⇒ E_c × 4 · W_total = ΔE_c = ½ m v² − ½ m v₀² · travagem: F d = ½ m v² · v sempre em m/s.',
  extra: [
    {
      type: 'table',
      caption: 'Um carro de 1000 kg',
      head: ['v (km/h)', '36', '72', '108'],
      rows: [
        ['v (m/s)', '10', '20', '30'],
        ['E_c (kJ)', '50', '200', '450'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'm = 2 kg e v = 3 m/s: E_c = ½ × 2 × 9 = 9 J', note: '½ m v².' },
        { text: 'Carro de 1000 kg a 20 m/s: E_c = 200 000 J = 200 kJ', note: 'v ao quadrado.' },
        { text: 'Acelerá-lo de 10 para 20 m/s: W = 200 − 50 = 150 kJ', note: 'ΔE_c.' },
        { text: 'Parar os 200 kJ com uma força de 5000 N: d = 40 m', note: 'F d = E_c.' },
        { text: 'O dobro da velocidade, o dobro da energia?', note: 'Erro comum: é o quádruplo.' },
      ],
    },
  ],
  points: ['E_c = ½ m v².', 'v × 2 ⇒ E_c × 4.', 'W_total = ΔE_c.', 'v em m/s.'],
  quiz: [
    { prompt: 'Qual é a energia cinética de 4 kg a 5 m/s?', options: ['50 J', '100 J', '10 J'], answer: 0 },
    {
      prompt: 'Se a velocidade de um carro triplicar, a energia cinética fica…',
      options: ['3 vezes maior', '9 vezes maior', '6 vezes maior'],
      answer: 1,
    },
    {
      prompt: 'O trabalho total das forças sobre um corpo é igual…',
      options: ['à sua energia potencial', 'à sua massa', 'à variação da sua energia cinética'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m, v] = [c.int(1, 20), c.int(1, 20)]
      return c.num(
        `Qual é a energia cinética de uma bola de ${m} kg a ${v} m/s? (J)`,
        (m * v * v) / 2,
        `E_c = ½ × ${m} × ${v}² = ½ × ${m} × ${v * v} = ${dec((m * v * v) / 2)} J.`,
        1e-9,
      )
    },
    (c) => {
      const [m, v] = [c.int(8, 15) * 100, c.pick(CAR_SPEEDS)]
      const kj = (m * v * v) / 2000
      return c.num(
        `Qual é a energia cinética de um carro de ${m} kg a ${v} m/s? (kJ)`,
        kj,
        `E_c = ½ × ${m} × ${v * v} = ${thousands((m * v * v) / 2)} J = ${dec(kj)} kJ.`,
        1e-9,
      )
    },
    (c) => {
      const [m, v] = [c.int(1, 20), c.int(1, 20)]
      const energy = (m * v * v) / 2
      return c.num(
        `Um corpo de ${m} kg tem ${dec(energy)} J de energia cinética. A que velocidade anda? (m/s)`,
        v,
        `v² = 2 E_c / m = 2 × ${dec(energy)} ÷ ${m} = ${v * v} ⇔ v = ${v} m/s.`,
      )
    },
    (c) => {
      const [m, v0, gain] = [c.int(1, 20), c.int(0, 10), c.int(1, 10)]
      const v = v0 + gain
      const work = (m * (v * v - v0 * v0)) / 2
      return c.num(
        `Que trabalho total é preciso para levar um corpo de ${m} kg de ${v0} m/s a ${v} m/s? (J)`,
        work,
        `W = ½ × ${m} × (${v * v} − ${v0 * v0}) = ${dec(work)} J.`,
        1e-9,
      )
    },
    (c) => {
      const [m, v, d] = [c.int(8, 15) * 100, c.pick(CAR_SPEEDS), c.pick(STOPS)]
      const force = (m * v * v) / (2 * d)
      return c.num(
        `Um carro de ${m} kg a ${v} m/s trava com uma força constante de ${dec(force)} N. Que distância percorre até parar? (m)`,
        d,
        `F d = ½ m v² ⇔ d = ${thousands((m * v * v) / 2)} ÷ ${dec(force)} = ${d} m.`,
        1e-9,
      )
    },
    (c) => {
      const [k, speed] = [c.pick([2, 3] as const), c.int(0, 1) === 1]
      const right = speed ? `${k * k} vezes maior` : `${k} vezes maior`
      return c.ask(
        speed
          ? `Se a velocidade de um corpo ficar ${k} vezes maior, a energia cinética fica…`
          : `Se a massa de um corpo for ${k} vezes maior, à mesma velocidade, a energia cinética fica…`,
        right,
        [`${k} vezes maior`, `${k * k} vezes maior`, `${2 * k} vezes maior`, 'igual'],
        speed ? `E_c = ½ m v²: v ao quadrado, ${k}² = ${k * k}.` : `E_c = ½ m v²: proporcional à massa.`,
      )
    },
    (c) => {
      const [m, n] = [c.int(50, 120), c.int(2, 8)]
      const v = 5 * n
      return c.num(
        `Um motociclista e a mota têm, juntos, ${m * 2} kg e andam a ${18 * n} km/h. Qual é a energia cinética? (J)`,
        m * v * v,
        `${18 * n} km/h = ${v} m/s; E_c = ½ × ${m * 2} × ${v * v} = ${thousands(m * v * v)} J.`,
      )
    },
    (c) => {
      const [m, v, d] = [c.int(2, 20), c.int(2, 12), c.pick([2, 4, 5, 8, 10] as const)]
      const force = (m * v * v) / (2 * d)
      return c.num(
        `Um carrinho de ${m} kg, parado, é empurrado ${d} m com uma resultante constante de ${dec(force)} N. Com que velocidade fica? (m/s)`,
        v,
        `W = ${dec(force)} × ${d} = ${dec(force * d)} J = ½ × ${m} × v² ⇔ v² = ${v * v} ⇔ v = ${v} m/s.`,
        1e-9,
      )
    },
    (c) => {
      const [grams, v1, v2] = [c.pick([10, 20, 50] as const), c.int(3, 6) * 100, c.int(1, 2) * 100]
      const work = ((grams / 1000) * (v2 * v2 - v1 * v1)) / 2
      return c.num(
        `Uma bala de ${grams} g entra numa tábua a ${v1} m/s e sai a ${v2} m/s. Qual é o trabalho da tábua sobre a bala? (J, com sinal)`,
        work,
        `W = ΔE_c = ½ × ${dec(grams / 1000)} × (${v2 * v2} − ${v1 * v1}) = ${dec(work)} J.`,
        1e-9,
      )
    },
  ],
})
