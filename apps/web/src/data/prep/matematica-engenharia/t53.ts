import { dec, point } from '../kit'
import { topic } from './topic'

// Topic 53: distance and midpoint. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 2.1; written from
// scratch.

/** Steps with a whole distance: (dx, dy, d). */
const STEPS = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [8, 15, 17],
  [9, 12, 15],
  [12, 5, 13],
  [4, 3, 5],
] as const

const two = (value: number) => Math.round(value * 100) / 100

export default topic({
  id: 't53',
  intro: [
    'No referencial cartesiano, a distância entre A(x₁, y₁) e B(x₂, y₂) é a hipotenusa de um triângulo retângulo cujos catetos são as diferenças das coordenadas: d(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²). É Pitágoras escrito com coordenadas.',
    'O ponto médio M do segmento [AB] é a média das coordenadas: M = ((x₁ + x₂)/2, (y₁ + y₂)/2). Ao contrário, se se conhece A e o ponto médio M, a outra extremidade é B = 2M − A, coordenada a coordenada.',
    'Quando os pontos têm a mesma abcissa ou a mesma ordenada, a distância é só a diferença (em valor absoluto) da outra coordenada. E a ordem não importa: (x₂ − x₁)² = (x₁ − x₂)².',
  ],
  rule: 'd(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²) · ponto médio: ((x₁ + x₂)/2, (y₁ + y₂)/2) · extremidade: B = 2M − A · mesma abcissa: d = |y₂ − y₁|.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'A(1, 2) e B(4, 6): d = √(9 + 16) = 5', note: 'Diferenças 3 e 4.' },
        { text: 'A(−2, 3) e B(4, −1): M = (1, 1)', note: '(−2 + 4)/2 e (3 − 1)/2.' },
        { text: 'A(1, 5) e M(3, 2): B = (5, −1)', note: '2 × 3 − 1 e 2 × 2 − 5.' },
        { text: 'P(3, −4): distância à origem √(9 + 16) = 5', note: 'O outro ponto é (0, 0).' },
        {
          text: 'd((1, 2), (4, 6)) = √(3² + 4²) = 3 + 4 = 7?',
          note: 'Erro comum: a raiz de uma soma não é a soma das raízes.',
        },
      ],
    },
  ],
  points: [
    'Distância: Pitágoras com as diferenças.',
    'Ponto médio: média das coordenadas.',
    'Extremidade: B = 2M − A.',
    'Mesma abcissa: só a diferença das ordenadas.',
  ],
  quiz: [
    { prompt: 'Qual é a distância entre (0, 0) e (3, 4)?', options: ['5', '7', '25'], answer: 0 },
    {
      prompt: 'Qual é o ponto médio de (2, 4) e (6, 8)?',
      options: ['(8, 12)', '(4, 6)', '(2, 2)'],
      answer: 1,
    },
    { prompt: 'Qual é a distância entre (1, 2) e (1, 7)?', options: ['√5', '6', '5'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [[dx, dy, d], x, y] = [c.pick(STEPS), c.int(-6, 6), c.int(-6, 6)]
      const [sx, sy] = [c.pick([1, -1] as const), c.pick([1, -1] as const)]
      return c.num(
        `Qual é a distância entre A${point(x, y)} e B${point(x + sx * dx, y + sy * dy)}?`,
        d,
        `√(${dx}² + ${dy}²) = √${d * d} = ${d}.`,
      )
    },
    (c) => {
      const [x1, y1] = [c.int(-6, 6), c.int(-6, 6)]
      const [dx, dy] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(1, 9) * c.pick([1, -1] as const)]
      const d = Math.sqrt(dx * dx + dy * dy)
      return c.num(
        `Qual é a distância entre A${point(x1, y1)} e B${point(x1 + dx, y1 + dy)}? (2 casas decimais)`,
        two(d),
        `√(${dx * dx} + ${dy * dy}) = √${dx * dx + dy * dy} ≈ ${dec(two(d))}.`,
        0.011,
      )
    },
    (c) => {
      // Positive abscissas, so the sum is never the midpoint.
      const [x1, y1, x2, y2] = [c.int(1, 9), c.int(-9, 9), c.int(1, 9), c.int(-9, 9)]
      const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2]
      return c.ask(
        `Qual é o ponto médio de A${point(x1, y1)} e B${point(x2, y2)}?`,
        point(mx, my),
        [point(x1 + x2, y1 + y2), point((x2 - x1) / 2, (y2 - y1) / 2), point(my, mx)],
        `((${dec(x1)} + ${dec(x2)})/2, (${dec(y1)} + ${dec(y2)})/2) = ${point(mx, my)}.`,
      )
    },
    (c) => {
      // A positive abscissa for A, so 2M + A is never the answer.
      const [x, y, mx, my] = [c.int(1, 6), c.int(-6, 6), c.int(-6, 6), c.int(-6, 6)]
      const [bx, by] = [2 * mx - x, 2 * my - y]
      return c.ask(
        `M${point(mx, my)} é o ponto médio de [AB], com A${point(x, y)}. Quais são as coordenadas de B?`,
        point(bx, by),
        [point(2 * mx + x, 2 * my + y), point((x + mx) / 2, (y + my) / 2), point(mx - x, my - y)],
        `B = 2M − A = (${dec(2 * mx)} − ${x}, ${dec(2 * my)} − ${y < 0 ? `(${dec(y)})` : y}) = ${point(bx, by)}.`,
      )
    },
    (c) => {
      const [[dx, dy, d], sx, sy] = [c.pick(STEPS), c.pick([1, -1] as const), c.pick([1, -1] as const)]
      return c.num(
        `A que distância da origem está o ponto P${point(sx * dx, sy * dy)}?`,
        d,
        `√(${dx * dx} + ${dy * dy}) = ${d}.`,
      )
    },
    (c) => {
      const [[a, b, h], x, y] = [c.pick(STEPS), c.int(-4, 4), c.int(-4, 4)]
      return c.num(
        `Um triângulo tem vértices A${point(x, y)}, B${point(x + a, y)} e C${point(x, y + b)}. Qual é o perímetro?`,
        a + b + h,
        `AB = ${a}, AC = ${b} e BC = √(${a * a} + ${b * b}) = ${h}: ${a} + ${b} + ${h} = ${a + b + h}.`,
      )
    },
    (c) => {
      const [[dx, dy, d], x, y] = [c.pick(STEPS), c.int(-5, 5), c.int(-5, 5)]
      return c.num(
        `Uma circunferência tem centro C${point(x, y)} e passa por P${point(x + dx, y - dy)}. Quanto mede o raio?`,
        d,
        `O raio é d(C, P) = √(${dx * dx} + ${dy * dy}) = ${d}.`,
      )
    },
    (c) => {
      const [x, y1, y2] = [c.int(-9, 9), c.int(-9, 9), c.int(-9, 9)]
      const top = y1 === y2 ? y2 + 3 : y2
      return c.num(
        `Qual é a distância entre A${point(x, y1)} e B${point(x, top)}?`,
        Math.abs(top - y1),
        `Mesma abcissa: |${dec(top)} − ${y1 < 0 ? `(${dec(y1)})` : y1}| = ${Math.abs(top - y1)}.`,
      )
    },
    (c) => {
      const [x, y, dx, dy, k, aligned] = [
        c.int(-4, 4),
        c.int(-4, 4),
        c.int(1, 3),
        c.int(-3, 3),
        c.int(2, 3),
        c.int(0, 1) === 1,
      ]
      const cy = y + k * dy + (aligned ? 0 : 1)
      return c.ask(
        `Os pontos A${point(x, y)}, B${point(x + dx, y + dy)} e C${point(x + k * dx, cy)} estão alinhados?`,
        aligned ? 'Sim' : 'Não',
        [aligned ? 'Não' : 'Sim'],
        `De A para B o declive é ${dec(dy)}/${dx}; de A para C é ${dec(cy - y)}/${k * dx}: ${aligned ? 'iguais, estão alinhados' : 'diferentes, não estão alinhados'}.`,
      )
    },
  ],
})
