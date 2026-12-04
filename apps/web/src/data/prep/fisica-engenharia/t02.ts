import { dec, thousands } from '../kit'
import { topic } from './topic'

// Topic 2: converting units. Theme from OpenStax College Physics 2e (CC BY 4.0), section 1.2; written from scratch.

export default topic({
  id: 't02',
  intro: [
    'Converter uma unidade é multiplicar por uma fração que vale 1: como 1 km = 1 000 m, a fração (1 000 m / 1 km) vale 1, e 3 km × (1 000 m / 1 km) = 3 000 m. As unidades cortam-se como números, e o que sobra diz se a conta está certa.',
    'A conversão mais usada em Física: 1 km/h = 1 000 m / 3 600 s = 1/3,6 m/s. Para passar de km/h para m/s divide-se por 3,6; de m/s para km/h multiplica-se por 3,6. Assim 72 km/h = 20 m/s e 10 m/s = 36 km/h.',
    'Nas áreas e volumes o fator vai ao quadrado e ao cubo: 1 m = 100 cm, logo 1 m² = 100² cm² = 10⁴ cm² e 1 m³ = 10⁶ cm³. E 1 L = 1 dm³ = 1 000 cm³, logo 1 m³ = 1 000 L. O erro mais comum é pensar que 1 m² = 100 cm².',
  ],
  rule: 'Multiplicar por frações iguais a 1 · km/h ÷ 3,6 = m/s · m/s × 3,6 = km/h · 1 h = 3 600 s · 1 m² = 10⁴ cm² · 1 m³ = 10⁶ cm³ = 1 000 L · 1 L = 1 dm³.',
  extra: [
    {
      type: 'table',
      caption: 'Fatores de conversão',
      head: ['De', 'Para', 'Faz-se'],
      rows: [
        ['km/h', 'm/s', '÷ 3,6'],
        ['m/s', 'km/h', '× 3,6'],
        ['h', 's', '× 3 600'],
        ['m²', 'cm²', '× 10 000'],
        ['m³', 'L', '× 1 000'],
        ['cm³', 'L', '÷ 1 000'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '90 km/h = 90 ÷ 3,6 = 25 m/s', note: 'Divide por 3,6.' },
        { text: '15 m/s = 15 × 3,6 = 54 km/h', note: 'Multiplica por 3,6.' },
        { text: '2 h 30 min = 7 200 + 1 800 = 9 000 s', note: 'Horas e minutos separados.' },
        { text: '5 000 cm² = 5 000 ÷ 10 000 = 0,5 m²', note: 'O fator é 100².' },
        { text: '3 m² = 300 cm²?', note: 'Erro comum: são 30 000 cm², o fator vai ao quadrado.' },
      ],
    },
  ],
  points: [
    'km/h ÷ 3,6 = m/s.',
    '1 h = 3 600 s.',
    'Área: fator ao quadrado; volume: ao cubo.',
    '1 m³ = 1 000 L.',
  ],
  quiz: [
    { prompt: 'Quanto é 36 km/h em m/s?', options: ['10 m/s', '100 m/s', '3,6 m/s'], answer: 0 },
    { prompt: 'Quantos cm² tem 1 m²?', options: ['100', '10 000', '1 000'], answer: 1 },
    { prompt: 'Quantos litros cabem em 1 m³?', options: ['10', '100', '1 000'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const n = c.int(1, 8)
      return c.num(
        `Um carro segue a ${18 * n} km/h. Quanto é em m/s?`,
        5 * n,
        `${18 * n} ÷ 3,6 = ${5 * n} m/s.`,
      )
    },
    (c) => {
      const speed = c.int(2, 45)
      return c.num(
        `Um atleta corre a ${speed} m/s. Quanto é em km/h? (decimal)`,
        speed * 3.6,
        `${speed} × 3,6 = ${dec(speed * 3.6)} km/h.`,
        1e-9,
      )
    },
    (c) => {
      const [hours, minutes] = [c.int(1, 5), c.int(1, 11) * 5]
      const answer = hours * 3600 + minutes * 60
      return c.num(
        `Quantos segundos tem ${hours} h ${minutes} min?`,
        answer,
        `${hours} × 3 600 + ${minutes} × 60 = ${thousands(hours * 3600)} + ${thousands(minutes * 60)} = ${thousands(answer)} s.`,
      )
    },
    (c) => {
      const area = c.int(5, 400) * 100
      return c.num(
        `Uma placa tem ${thousands(area)} cm². Quanto é em m²? (decimal)`,
        area / 10000,
        `1 m² = 10 000 cm²: ${thousands(area)} ÷ 10 000 = ${dec(area / 10000)} m².`,
        1e-9,
      )
    },
    (c) => {
      const volume = c.int(3, 900) * 10
      return c.num(
        `Uma garrafa leva ${thousands(volume)} cm³. Quantos litros são? (decimal)`,
        volume / 1000,
        `1 L = 1 000 cm³: ${thousands(volume)} ÷ 1 000 = ${dec(volume / 1000)} L.`,
        1e-9,
      )
    },
    (c) => {
      const litres = c.int(5, 900) * 100
      return c.num(
        `Um tanque de água tem ${thousands(litres)} L. Quanto é em m³? (decimal)`,
        litres / 1000,
        `1 m³ = 1 000 L: ${thousands(litres)} ÷ 1 000 = ${dec(litres / 1000)} m³.`,
        1e-9,
      )
    },
    (c) => {
      const flow = c.int(5, 60)
      return c.num(
        `Uma torneira deita ${flow} L por minuto. Quantos m³ deita numa hora? (decimal)`,
        (flow * 60) / 1000,
        `Numa hora: ${flow} × 60 = ${thousands(flow * 60)} L = ${dec((flow * 60) / 1000)} m³.`,
        1e-9,
      )
    },
    (c) => {
      const toSI = c.int(0, 1) === 1
      return c.ask(
        toSI ? 'Para passar de km/h para m/s…' : 'Para passar de m/s para km/h…',
        toSI ? 'divide-se por 3,6' : 'multiplica-se por 3,6',
        [toSI ? 'multiplica-se por 3,6' : 'divide-se por 3,6', 'divide-se por 1 000', 'multiplica-se por 60'],
        '1 km/h = 1 000 m / 3 600 s = 1/3,6 m/s.',
      )
    },
    (c) => {
      const [metres, drawn] = [c.int(5, 40), c.int(18, 144)]
      const car = (metres * 36) / 10
      // Never the same speed, so exactly one of the two is faster.
      const kmh = drawn === car ? drawn + 1 : drawn
      const faster = car > kmh
      return c.ask(
        `Quem é mais rápido: uma mota a ${kmh} km/h ou um carro a ${metres} m/s?`,
        faster ? 'o carro' : 'a mota',
        [faster ? 'a mota' : 'o carro', 'vão à mesma velocidade'],
        `${metres} m/s × 3,6 = ${dec(car)} km/h, ${faster ? 'mais' : 'menos'} do que ${kmh} km/h.`,
      )
    },
  ],
})
