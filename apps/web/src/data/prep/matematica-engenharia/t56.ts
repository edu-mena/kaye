import { dec, point, type MathCtx } from '../kit'
import { topic } from './topic'

// Topic 56: transformations in the plane (translations, reflections, rotations about the origin). Written from scratch
// by Kayé; the coordinate rules are standard.

type Move = { name: string; image: (x: number, y: number) => [number, number]; rule: string }

const MOVES: Move[] = [
  { name: 'Reflexão no eixo dos xx', image: (x, y) => [x, -y], rule: '(x, y) → (x, −y)' },
  { name: 'Reflexão no eixo dos yy', image: (x, y) => [-x, y], rule: '(x, y) → (−x, y)' },
  { name: 'Reflexão na reta y = x', image: (x, y) => [y, x], rule: '(x, y) → (y, x)' },
  { name: 'Rotação de 90° no sentido positivo', image: (x, y) => [-y, x], rule: '(x, y) → (−y, x)' },
  { name: 'Rotação de 90° no sentido negativo', image: (x, y) => [y, -x], rule: '(x, y) → (y, −x)' },
  { name: 'Rotação de 180°', image: (x, y) => [-x, -y], rule: '(x, y) → (−x, −y)' },
]

/** A point with nonzero coordinates of different sizes, so every image in MOVES is a different point. */
function spot(c: MathCtx): [number, number] {
  const small = c.int(1, 5)
  const pair: [number, number] = [small, small + c.int(1, 4)]
  const [x, y] = c.int(0, 1) === 1 ? pair : [pair[1], pair[0]]
  return [x * c.pick([1, -1] as const), y * c.pick([1, -1] as const)]
}

/** The image of P under one move, with the other moves' images as the wrong options. */
function imageOf(c: MathCtx, move: Move, [x, y]: [number, number], prompt: string) {
  return c.ask(
    prompt,
    point(...move.image(x, y)),
    MOVES.filter((other) => other !== move)
      .slice(0, 3)
      .map((other) => point(...other.image(x, y))),
    `${move.name}: ${move.rule}, logo ${point(x, y)} → ${point(...move.image(x, y))}.`,
  )
}

export default topic({
  id: 't56',
  intro: [
    'Uma transformação geométrica leva cada ponto P a um ponto P′, a imagem. A translação de vetor (u, v) desloca tudo da mesma maneira: (x, y) → (x + u, y + v). As reflexões funcionam como um espelho: no eixo dos xx, (x, y) → (x, −y); no eixo dos yy, (x, y) → (−x, y); na reta y = x, as coordenadas trocam: (x, y) → (y, x).',
    'As rotações em torno da origem: 90° no sentido positivo (contrário ao dos ponteiros do relógio) dá (x, y) → (−y, x); 90° no sentido negativo dá (x, y) → (y, −x); 180° dá (x, y) → (−x, −y), que é o mesmo que a simetria em relação à origem.',
    'Translações, reflexões e rotações são isometrias: conservam as distâncias, os ângulos e as áreas, só mudam a posição. Numa composição, aplica-se uma transformação de cada vez, pela ordem indicada. São a base dos gráficos por computador, da robótica e do desenho técnico.',
  ],
  rule: 'Translação (u, v): (x + u, y + v) · eixo dos xx: (x, −y) · eixo dos yy: (−x, y) · y = x: (y, x) · 90° positivo: (−y, x) · 90° negativo: (y, −x) · 180°: (−x, −y) · isometrias conservam distâncias.',
  extra: [
    {
      type: 'table',
      caption: 'Imagem do ponto (2, 5)',
      head: ['Transformação', 'Regra', 'Imagem'],
      rows: [
        ['Translação de vetor (3, −1)', '(x + 3, y − 1)', '(5, 4)'],
        ['Reflexão no eixo dos xx', '(x, −y)', '(2, −5)'],
        ['Reflexão no eixo dos yy', '(−x, y)', '(−2, 5)'],
        ['Reflexão na reta y = x', '(y, x)', '(5, 2)'],
        ['Rotação de 90° positiva', '(−y, x)', '(−5, 2)'],
        ['Rotação de 180°', '(−x, −y)', '(−2, −5)'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '(1, 3) com a translação (−4, 2): (−3, 5)', note: 'Somar o vetor.' },
        { text: '(4, −1) refletido no eixo dos xx: (4, 1)', note: 'Só o y muda de sinal.' },
        { text: '(3, 1) rodado 90° no sentido positivo: (−1, 3)', note: '(−y, x).' },
        {
          text: '(2, 1) refletido no eixo dos xx e depois translação (0, 3): (2, −1) → (2, 2)',
          note: 'Uma de cada vez.',
        },
        {
          text: '(2, 5) refletido no eixo dos xx: (−2, 5)?',
          note: 'Erro comum: no eixo dos xx é o y que troca de sinal.',
        },
      ],
    },
  ],
  points: [
    'Translação: somar o vetor.',
    'Reflexão no eixo dos xx: muda o sinal de y; no dos yy, o de x.',
    'Rotação 90° positiva: (−y, x); 180°: (−x, −y).',
    'Isometrias conservam distâncias e áreas.',
  ],
  quiz: [
    {
      prompt: 'Qual é a imagem de (2, 3) pela reflexão no eixo dos xx?',
      options: ['(2, −3)', '(−2, 3)', '(3, 2)'],
      answer: 0,
    },
    {
      prompt: 'Qual é a imagem de (1, 4) pela rotação de 180° em torno da origem?',
      options: ['(4, 1)', '(−1, −4)', '(−4, 1)'],
      answer: 1,
    },
    {
      prompt: 'Qual é a imagem de (1, 1) pela translação de vetor (2, 3)?',
      options: ['(2, 3)', '(−1, −2)', '(3, 4)'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [[x, y], u, v] = [
        spot(c),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(1, 6) * c.pick([1, -1] as const),
      ]
      return c.ask(
        `Qual é a imagem de ${point(x, y)} pela translação de vetor ${point(u, v)}?`,
        point(x + u, y + v),
        [point(x - u, y - v), point(u, v), point(x + v, y + u)],
        `Soma o vetor: (${dec(x)} + ${u < 0 ? `(${dec(u)})` : u}, ${dec(y)} + ${v < 0 ? `(${dec(v)})` : v}) = ${point(x + u, y + v)}.`,
      )
    },
    (c) => {
      const [move, p] = [MOVES[c.int(0, 1)], spot(c)]
      return imageOf(c, move, p, `Qual é a imagem de ${point(...p)} pela ${move.name.toLowerCase()}?`)
    },
    (c) => {
      const p = spot(c)
      return imageOf(c, MOVES[2], p, `Qual é a imagem de ${point(...p)} pela reflexão na reta y = x?`)
    },
    (c) => {
      const [move, p] = [MOVES[c.int(3, 4)], spot(c)]
      return imageOf(
        c,
        move,
        p,
        `Qual é a imagem de ${point(...p)} pela ${move.name.toLowerCase()}, em torno da origem?`,
      )
    },
    (c) => {
      const p = spot(c)
      return imageOf(
        c,
        MOVES[5],
        p,
        `Qual é a imagem de ${point(...p)} pela rotação de 180° em torno da origem?`,
      )
    },
    (c) => {
      const [move, [x, y], offset] = [c.pick(MOVES), spot(c), c.int(0, 4)]
      const others = MOVES.filter((other) => other !== move).map((other) => other.name)
      return c.ask(
        `Uma transformação leva ${point(x, y)} a ${point(...move.image(x, y))} e a origem fica no lugar. Qual é?`,
        move.name,
        [...others.slice(offset), ...others.slice(0, offset)].slice(0, 3),
        `${move.rule}: é a ${move.name.toLowerCase()}.`,
      )
    },
    (c) => {
      const [[x, y], u, v] = [
        spot(c),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(1, 6) * c.pick([1, -1] as const),
      ]
      return c.ask(
        `O ponto ${point(x, y)} é refletido no eixo dos xx e depois sofre a translação de vetor ${point(u, v)}. Onde fica?`,
        point(x + u, -y + v),
        [point(x + u, -(y + v)), point(-x + u, y + v), point(x + u, y + v)],
        `Primeiro ${point(x, y)} → ${point(x, -y)}; depois somar ${point(u, v)}: ${point(x + u, -y + v)}.`,
      )
    },
    (c) => {
      const [[dx, dy, d], [x, y], move] = [
        c.pick([
          [3, 4, 5],
          [6, 8, 10],
          [5, 12, 13],
          [8, 15, 17],
        ] as const),
        spot(c),
        c.pick(MOVES),
      ]
      return c.num(
        `A${point(x, y)} e B${point(x + dx, y + dy)} sofrem uma ${move.name.toLowerCase()}. Quanto mede A′B′?`,
        d,
        `É uma isometria: A′B′ = AB = √(${dx * dx} + ${dy * dy}) = ${d}.`,
      )
    },
    (c) => {
      const [[x, y], u, v] = [
        spot(c),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(1, 6) * c.pick([1, -1] as const),
      ]
      return c.ask(
        `Uma translação leva ${point(x, y)} a ${point(x + u, y + v)}. Qual é o vetor?`,
        point(u, v),
        [point(-u, -v), point(x + u, y + v), point(v, u)],
        `Vetor = P′ − P = (${dec(x + u)} − ${x < 0 ? `(${dec(x)})` : x}, ${dec(y + v)} − ${y < 0 ? `(${dec(y)})` : y}) = ${point(u, v)}.`,
      )
    },
  ],
})
