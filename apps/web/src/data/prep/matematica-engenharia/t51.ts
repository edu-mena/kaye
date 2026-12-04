import { dec } from '../kit'
import { topic } from './topic'

// Topic 51: areas and perimeters. Theme from OpenStax Prealgebra 2e (CC BY 4.0), sections 9.4 and 9.5; written from
// scratch.

const two = (value: number) => Math.round(value * 100) / 100

export default topic({
  id: 't51',
  intro: [
    'O perímetro é o comprimento da fronteira (em m, cm); a área é a quantidade de superfície (em m², cm²). Retângulo: área base × altura, perímetro 2(b + h). Triângulo: base × altura / 2, com a altura perpendicular à base. Trapézio: (B + b) × h / 2. Losango: D × d / 2 (as diagonais).',
    'No círculo de raio r, o perímetro é 2πr e a área πr². Usa o π da calculadora e arredonda só no fim. Um hexágono regular de lado s são 6 triângulos equiláteros: área 3√3/2 × s².',
    'Para figuras compostas, decompõe em peças conhecidas e soma (ou tira os buracos). Atenção às unidades: 1 m² = 10 000 cm². E ao ampliar: se o lado duplica, a área quadruplica.',
  ],
  rule: 'Retângulo: bh · triângulo: bh/2 · trapézio: (B + b)h/2 · losango: Dd/2 · círculo: área πr², perímetro 2πr · figuras compostas: somar e tirar peças.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Retângulo 8 × 5: área 40, perímetro 26', note: '2 × (8 + 5).' },
        { text: 'Trapézio de bases 10 e 6 e altura 4: área 32', note: '(10 + 6) × 4 / 2.' },
        { text: 'Círculo de raio 3: área 9π ≈ 28,27; perímetro 6π ≈ 18,85', note: 'Arredondar no fim.' },
        { text: 'Placa 10 × 10 com furo de raio 2: 100 − 4π ≈ 87,43', note: 'Tirar o buraco.' },
        { text: 'Área do triângulo de base 6 e altura 4 = 24?', note: 'Erro comum: esquecer o ÷ 2.' },
      ],
    },
  ],
  points: [
    'Perímetro em m; área em m².',
    'Triângulo e losango: dividir por 2.',
    'Círculo: πr² e 2πr.',
    'Compostas: decompõe em peças.',
  ],
  quiz: [
    { prompt: 'Qual é a área de um quadrado de lado 5?', options: ['25', '20', '10'], answer: 0 },
    { prompt: 'O perímetro de um círculo de raio r é…', options: ['πr²', '2πr', 'πd²'], answer: 1 },
    { prompt: 'Qual é a área de um triângulo de base 6 e altura 4?', options: ['24', '10', '12'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [b, h, area] = [c.int(2, 40), c.int(2, 40), c.int(0, 1) === 1]
      return c.num(
        `Um terreno retangular mede ${b} m por ${h} m. Qual é ${area ? 'a área, em m²' : 'o perímetro, em m'}?`,
        area ? b * h : 2 * (b + h),
        area ? `${b} × ${h} = ${b * h} m².` : `2 × (${b} + ${h}) = ${2 * (b + h)} m.`,
      )
    },
    (c) => {
      const [b, h] = [c.int(2, 30), c.int(2, 30)]
      return c.num(
        `Qual é a área de um triângulo de base ${b} cm e altura ${h} cm?`,
        (b * h) / 2,
        `${b} × ${h} / 2 = ${dec((b * h) / 2)} cm².`,
        0.001,
      )
    },
    (c) => {
      const big = c.int(6, 30)
      const [small, h] = [c.int(2, big - 1), c.int(2, 20)]
      return c.num(
        `Um trapézio tem bases ${big} m e ${small} m e altura ${h} m. Qual é a área?`,
        ((big + small) * h) / 2,
        `(${big} + ${small}) × ${h} / 2 = ${dec(((big + small) * h) / 2)} m².`,
        0.001,
      )
    },
    (c) => {
      const r = c.int(1, 25)
      return c.num(
        `Qual é a área de um círculo de raio ${r} cm? (2 casas decimais)`,
        two(Math.PI * r * r),
        `π × ${r}² = ${r * r}π ≈ ${dec(two(Math.PI * r * r))} cm².`,
        0.011,
      )
    },
    (c) => {
      const d = c.int(2, 60)
      return c.num(
        `Uma roda tem ${d} cm de diâmetro. Quanto mede o perímetro? (2 casas decimais)`,
        two(Math.PI * d),
        `Raio ${dec(d / 2)}: 2π × ${dec(d / 2)} = ${d}π ≈ ${dec(two(Math.PI * d))} cm.`,
        0.011,
      )
    },
    (c) => {
      const [side, r] = [c.int(6, 20), c.int(1, 2)]
      const area = side * side - Math.PI * r * r
      return c.num(
        `Uma chapa quadrada de ${side} cm de lado tem um furo circular de raio ${r} cm. Que área de chapa fica? (2 casas decimais)`,
        two(area),
        `${side * side} − π × ${r * r} ≈ ${dec(two(area))} cm².`,
        0.011,
      )
    },
    (c) => {
      const [big, small] = [2 * c.int(3, 15), 2 * c.int(1, 8)]
      return c.num(
        `Um losango tem diagonais de ${big} cm e ${small} cm. Qual é a área?`,
        (big * small) / 2,
        `${big} × ${small} / 2 = ${(big * small) / 2} cm².`,
      )
    },
    (c) => {
      const s = c.int(1, 12)
      const area = ((3 * Math.sqrt(3)) / 2) * s * s
      return c.num(
        `Um hexágono regular tem ${s} cm de lado. Qual é a área? (2 casas decimais)`,
        two(area),
        `6 triângulos equiláteros: 3√3/2 × ${s * s} ≈ ${dec(two(area))} cm².`,
        0.011,
      )
    },
    (c) => {
      const [area, k] = [c.int(2, 60), c.int(2, 4)]
      return c.num(
        `Um quadrado tem ${area} m² de área. Se o lado ficar ${k} vezes maior, que área terá?`,
        area * k * k,
        `A área multiplica por ${k}² = ${k * k}: ${area * k * k} m².`,
      )
    },
  ],
})
