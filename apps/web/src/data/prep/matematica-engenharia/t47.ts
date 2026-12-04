import { dec } from '../kit'
import { topic } from './topic'

// Topic 47: the laws of sines and cosines. Theme from OpenStax Algebra and Trigonometry 2e (CC BY 4.0), sections 10.1
// and 10.2; written from scratch.

const two = (value: number) => Math.round(value * 100) / 100
const sine = (degrees: number) => Math.sin((degrees * Math.PI) / 180)

/** Triangles with a 120° angle opposite c: c² = a² + b² + ab. */
const WIDE = [
  [3, 5, 7],
  [5, 3, 7],
  [7, 8, 13],
  [5, 16, 19],
  [6, 10, 14],
] as const

/** Triangles with a notable angle opposite the third side: [a, b, c, angle]. */
const ANGLE = [
  [3, 5, 7, 120],
  [5, 8, 7, 60],
  [3, 8, 7, 60],
  [7, 8, 13, 120],
  [5, 5, 5, 60],
  [6, 8, 10, 90],
] as const

const CASES = [
  ['dois lados e o ângulo entre eles', 'Lei dos cossenos'],
  ['os três lados', 'Lei dos cossenos'],
  ['dois ângulos e um lado', 'Lei dos senos'],
  ['dois lados e o ângulo em frente a um deles', 'Lei dos senos'],
] as const

export default topic({
  id: 't47',
  intro: [
    'Para triângulos que não são retângulos, há duas leis. A lei dos senos diz que cada lado a dividir pelo seno do ângulo oposto dá sempre o mesmo: a/sen A = b/sen B = c/sen C. Usa-se quando se conhecem dois ângulos e um lado, ou dois lados e o ângulo em frente a um deles.',
    'A lei dos cossenos generaliza Pitágoras: c² = a² + b² − 2ab cos C. Usa-se com dois lados e o ângulo entre eles (para achar o terceiro lado) ou com os três lados (para achar um ângulo: cos C = (a² + b² − c²)/(2ab)). Se C = 90°, cos C = 0 e fica o teorema de Pitágoras.',
    'Duas ferramentas completam o kit: os ângulos de um triângulo somam 180°, e a área é A = ½ × a × b × sen C (dois lados e o ângulo entre eles). São estas contas que a topografia e a engenharia civil fazem para medir distâncias que não se podem percorrer.',
  ],
  rule: 'a/sen A = b/sen B = c/sen C · c² = a² + b² − 2ab cos C · cos C = (a² + b² − c²)/(2ab) · A + B + C = 180° · área = ½ab sen C.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'a = 3, b = 5, C = 120°: c² = 9 + 25 − 30 × (−1/2) = 49, c = 7', note: 'Lei dos cossenos.' },
        { text: 'Lados 5, 8 e 7: cos C = (25 + 64 − 49)/80 = 1/2, C = 60°', note: 'Três lados: o ângulo.' },
        { text: 'A = 30°, B = 45°, a = 10: b = 10 × sen 45°/sen 30° ≈ 14,14', note: 'Lei dos senos.' },
        { text: 'a = 4, b = 6, C = 30°: área = ½ × 4 × 6 × ½ = 6', note: 'Área com o seno.' },
        {
          text: 'c² = a² + b² − 2ab cos C com o ângulo errado',
          note: 'Erro comum: C tem de ser o ângulo em frente ao lado c.',
        },
      ],
    },
  ],
  points: [
    'Lei dos senos: lado / seno do ângulo oposto é constante.',
    'Lei dos cossenos: c² = a² + b² − 2ab cos C.',
    'Os ângulos somam 180°.',
    'Área = ½ab sen C.',
  ],
  quiz: [
    {
      prompt: 'Na lei dos cossenos, c² é igual a…',
      options: ['a² + b² − 2ab cos C', 'a² + b² + 2ab cos C', 'a² − b² − 2ab cos C'],
      answer: 0,
    },
    {
      prompt: 'Um triângulo tem ângulos de 50° e 60°. Quanto mede o terceiro?',
      options: ['80°', '70°', '90°'],
      answer: 1,
    },
    {
      prompt: 'Qual é a área de um triângulo com a = 4, b = 6 e C = 30°?',
      options: ['12', '24', '6'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, b] = [c.int(3, 15), c.int(3, 15)]
      const side = Math.sqrt(a * a + b * b - a * b)
      return c.num(
        `Num triângulo, a = ${a}, b = ${b} e o ângulo entre eles é C = 60°. Quanto mede c? (2 casas decimais)`,
        two(side),
        `c² = ${a * a} + ${b * b} − 2 × ${a} × ${b} × 1/2 = ${a * a + b * b - a * b}; c ≈ ${dec(two(side))}.`,
        0.011,
      )
    },
    (c) => {
      const [[a, b, side], k] = [
        c.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
        ] as const),
        c.int(1, 3),
      ]
      return c.num(
        `Num triângulo, a = ${a * k}, b = ${b * k} e C = 90°. Quanto mede c?`,
        side * k,
        `cos 90° = 0, fica Pitágoras: c² = ${(a * k) ** 2} + ${(b * k) ** 2} = ${(side * k) ** 2}, c = ${side * k}.`,
      )
    },
    (c) => {
      const [a, b, side] = c.pick(WIDE)
      return c.num(
        `Num triângulo, a = ${a}, b = ${b} e o ângulo entre eles é C = 120°. Quanto mede c?`,
        side,
        `cos 120° = −1/2: c² = ${a * a} + ${b * b} + ${a * b} = ${side * side}, c = ${side}.`,
      )
    },
    (c) => {
      const [a, b, side, angle] = c.pick(ANGLE)
      return c.num(
        `Um triângulo tem lados ${a}, ${b} e ${side}. Quanto mede, em graus, o ângulo em frente ao lado ${side}?`,
        angle,
        `cos C = (${a * a} + ${b * b} − ${side * side})/(2 × ${a} × ${b}) = ${dec(Math.round(((a * a + b * b - side * side) / (2 * a * b)) * 100) / 100)}, logo C = ${angle}°.`,
      )
    },
    (c) => {
      const [first, second, a] = [c.int(25, 70), c.int(25, 70), c.int(5, 30)]
      const b = (a * sine(second)) / sine(first)
      return c.num(
        `Num triângulo, A = ${first}°, B = ${second}° e a = ${a}. Quanto mede b? (2 casas decimais)`,
        two(b),
        `b = a × sen B / sen A = ${a} × sen ${second}° / sen ${first}° ≈ ${dec(two(b))}.`,
        0.011,
      )
    },
    (c) => {
      const [first, second] = [c.int(20, 90), c.int(20, 60)]
      return c.num(
        `Um triângulo tem ângulos de ${first}° e ${second}°. Quanto mede o terceiro?`,
        180 - first - second,
        `180° − ${first}° − ${second}° = ${180 - first - second}°.`,
      )
    },
    (c) => {
      const [a, b, angle] = [c.int(2, 20), c.int(2, 20), c.pick([30, 90, 150] as const)]
      const area = 0.5 * a * b * (angle === 90 ? 1 : 0.5)
      return c.num(
        `Qual é a área de um triângulo com lados ${a} e ${b} e ângulo de ${angle}° entre eles?`,
        area,
        `½ × ${a} × ${b} × sen ${angle}° = ½ × ${a * b} × ${angle === 90 ? '1' : '1/2'} = ${dec(area)}.`,
      )
    },
    (c) => {
      const [given, law] = c.pick(CASES)
      return c.ask(
        `Num triângulo conheces ${given}. Que lei usas para o resolver?`,
        law,
        [law === 'Lei dos senos' ? 'Lei dos cossenos' : 'Lei dos senos', 'Teorema de Pitágoras'],
        law === 'Lei dos senos'
          ? 'Há um par lado–ângulo oposto conhecido: lei dos senos.'
          : 'Não há nenhum par lado–ângulo oposto conhecido: lei dos cossenos.',
      )
    },
    (c) => {
      const [d, first, second] = [10 * c.int(5, 50), c.int(30, 75), c.int(30, 75)]
      const distance = (d * sine(second)) / sine(180 - first - second)
      return c.num(
        `Dois postos de observação estão a ${d} m um do outro. Uma torre vê-se a ${first}° do primeiro e a ${second}° do segundo (medidos a partir da linha entre os postos). A que distância está a torre do primeiro posto? (2 casas decimais)`,
        two(distance),
        `O ângulo na torre é ${180 - first - second}°. Lei dos senos: ${d} × sen ${second}° / sen ${180 - first - second}° ≈ ${dec(two(distance))} m.`,
        0.011,
      )
    },
  ],
})
