import { dec, radians } from '../kit'
import { topic } from './topic'

// Topic 43: radians, arc length and sector area. Theme from OpenStax Algebra and Trigonometry 2e (CC BY 4.0), section
// 7.1; written from scratch.

const DEGREES = [30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360] as const
const QUADRANTS = ['1.º quadrante', '2.º quadrante', '3.º quadrante', '4.º quadrante'] as const

const two = (value: number) => Math.round(value * 100) / 100

export default topic({
  id: 't43',
  intro: [
    'Além dos graus, os ângulos medem-se em radianos: um radiano é o ângulo que, num círculo, corta um arco do mesmo comprimento que o raio. Uma volta completa (360°) tem 2π radianos, por isso 180° = π rad. É a unidade que a Física e o cálculo usam.',
    'Para converter, usa a proporção 180° ↔ π: de graus para radianos multiplica-se por π/180 (60° = π/3); de radianos para graus, por 180/π (3π/4 = 135°). Um radiano tem cerca de 57,3°.',
    'Em radianos, as fórmulas do círculo ficam simples: o comprimento de um arco é s = r × θ e a área de um setor é A = θ × r² / 2, com θ em radianos. Se o ângulo vier em graus, converte primeiro.',
  ],
  rule: '180° = π rad · graus → rad: × π/180 · rad → graus: × 180/π · arco s = rθ · setor A = θr²/2 (θ em radianos).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '45° = 45 × π/180 = π/4 rad', note: 'Simplificar a fração.' },
        { text: '5π/6 rad = 5 × 180/6 = 150°', note: 'Trocar π por 180°.' },
        { text: 'r = 6 cm, θ = π/3: s = 6 × π/3 = 2π ≈ 6,28 cm', note: 'Arco.' },
        { text: 'r = 4 m, θ = π/2: A = (π/2) × 16 / 2 = 4π ≈ 12,57 m²', note: 'Setor.' },
        { text: 's = r × 60 com θ = 60°?', note: 'Erro comum: usar graus na fórmula. θ = π/3.' },
      ],
    },
  ],
  points: [
    '180° = π rad; 360° = 2π rad.',
    'Graus → rad: × π/180. Rad → graus: × 180/π.',
    'Arco: s = rθ. Setor: A = θr²/2.',
    'Nas fórmulas, θ em radianos.',
  ],
  quiz: [
    { prompt: 'Quanto é 180° em radianos?', options: ['π', '2π', 'π/2'], answer: 0 },
    { prompt: 'Quanto é π/2 rad em graus?', options: ['45°', '90°', '180°'], answer: 1 },
    { prompt: 'Uma volta completa tem…', options: ['π rad', '360 rad', '2π rad'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const degrees = c.pick(DEGREES)
      return c.ask(
        `Quanto é ${degrees}° em radianos?`,
        radians(degrees),
        [radians(c.pick(DEGREES)), radians(c.pick(DEGREES)), radians(c.pick(DEGREES)), radians(2 * degrees)],
        `${degrees} × π/180 = ${radians(degrees)}.`,
      )
    },
    (c) => {
      const degrees = c.pick(DEGREES)
      return c.num(
        `Quanto é ${radians(degrees)} rad em graus?`,
        degrees,
        `Troca π por 180°: ${radians(degrees)} = ${degrees}°.`,
      )
    },
    (c) => {
      const [r, degrees] = [c.int(2, 20), c.pick([30, 45, 60, 90, 120, 180] as const)]
      const s = (r * degrees * Math.PI) / 180
      return c.num(
        `Um arco de um círculo de raio ${r} cm tem ângulo ${radians(degrees)} rad. Quanto mede o arco, em cm? (2 casas decimais)`,
        two(s),
        `s = rθ = ${r} × ${radians(degrees)} ≈ ${dec(two(s))} cm.`,
        0.011,
      )
    },
    (c) => {
      const [r, degrees] = [c.int(2, 30), c.int(10, 300)]
      const s = (2 * Math.PI * r * degrees) / 360
      return c.num(
        `Num círculo de raio ${r} m, qual é o comprimento do arco de ${degrees}°? (2 casas decimais)`,
        two(s),
        `θ = ${degrees} × π/180 rad; s = ${r} × θ ≈ ${dec(two(s))} m.`,
        0.011,
      )
    },
    (c) => {
      const [r, degrees] = [c.int(2, 15), c.pick([30, 45, 60, 90, 120, 180] as const)]
      const area = ((degrees * Math.PI) / 180) * r * r * 0.5
      return c.num(
        `Qual é a área de um setor de raio ${r} m e ângulo ${radians(degrees)} rad? (2 casas decimais)`,
        two(area),
        `A = θr²/2 = ${radians(degrees)} × ${r * r} / 2 ≈ ${dec(two(area))} m².`,
        0.011,
      )
    },
    (c) => {
      const [base, turns] = [c.int(1, 359), c.int(1, 3) * c.pick([1, -1] as const)]
      return c.num(
        `Que ângulo entre 0° e 360° tem o mesmo lado final que ${dec(base + 360 * turns)}°?`,
        base,
        `Soma ou tira voltas de 360°: ${dec(base + 360 * turns)}° ${turns > 0 ? '−' : '+'} ${Math.abs(turns) * 360}° = ${base}°.`,
      )
    },
    (c) => {
      const quadrant = c.int(0, 3)
      const degrees = 90 * quadrant + c.int(1, 89)
      const answer = QUADRANTS[quadrant] ?? QUADRANTS[0]
      return c.ask(
        `Em que quadrante está um ângulo de ${degrees}°?`,
        answer,
        QUADRANTS.filter((name) => name !== answer),
        `Os quadrantes vão de 0° a 90°, 90° a 180°, 180° a 270° e 270° a 360°.`,
      )
    },
    (c) => {
      const [r, turns] = [c.int(20, 45), c.int(10, 500)]
      const meters = (2 * Math.PI * r * turns) / 100
      return c.num(
        `Uma roda de raio ${r} cm dá ${turns} voltas. Quantos metros anda? (2 casas decimais)`,
        two(meters),
        `Cada volta são 2π × ${r} cm; ${turns} voltas ≈ ${dec(two(meters * 100))} cm = ${dec(two(meters))} m.`,
        0.011,
      )
    },
    (c) => {
      const halves = c.int(1, 8)
      const degrees = ((halves / 2) * 180) / Math.PI
      return c.num(
        `Quanto é ${dec(halves / 2)} rad em graus? (2 casas decimais)`,
        two(degrees),
        `${dec(halves / 2)} × 180/π ≈ ${dec(two(degrees))}°.`,
        0.011,
      )
    },
  ],
})
