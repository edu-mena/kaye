import { dec, factor, poly } from '../kit'
import { graphDiagram } from '../figures'
import { topic } from './topic'

// Topic 10: uniform motion in a straight line. Theme from OpenStax College Physics 2e (CC BY 4.0), sections 2.3 and
// 2.8; written from scratch.

const SHAPES = [
  { graph: 'x(t)', shape: 'uma reta inclinada', wrong: ['uma reta horizontal', 'uma parábola'] },
  { graph: 'v(t)', shape: 'uma reta horizontal', wrong: ['uma reta inclinada', 'uma parábola'] },
] as const

const nonzero = (value: number) => value || 1

export default topic({
  id: 't10',
  intro: [
    'No movimento retilíneo uniforme (MRU) a velocidade é constante: o corpo anda distâncias iguais em tempos iguais. A posição é dada pela lei x = x₀ + v t, com x₀ a posição no instante t = 0 e v a velocidade, que tem sinal (negativa se o corpo anda no sentido negativo do eixo).',
    'O gráfico x(t) é uma reta, e a sua inclinação é a velocidade: v = (x₂ − x₁)/(t₂ − t₁). O gráfico v(t) é uma reta horizontal, e a área por baixo dela, v × t, é o deslocamento.',
    'Para usar a lei, as unidades têm de bater: metros com segundos e m/s, ou quilómetros com horas e km/h. Um objeto comprido (um comboio a atravessar uma ponte) tem de andar o comprimento da ponte mais o seu próprio comprimento.',
  ],
  rule: 'MRU: v constante · x = x₀ + v t · v = Δx / Δt (inclinação de x(t)) · v(t) horizontal, área = Δx · comboio numa ponte: anda L + P.',
  extra: [
    graphDiagram(
      'Gráfico x(t) de um MRU: x = 2 + 3t',
      'Gráfico da posição em função do tempo: uma reta que parte de x = 2 m em t = 0 e chega a x = 14 m em t = 4 s. A inclinação, 3 m/s, é a velocidade.',
      ['t (s)', 'x (m)'],
      [
        {
          points: [
            [0, 2],
            [4, 14],
          ],
        },
      ],
      { t: [4], value: [2, 14] },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'x = 2 + 3t: em t = 4 s, x = 14 m', note: 'Substitui o t.' },
        { text: 'x = 40 − 5t: passa na origem em t = 8 s', note: '0 = 40 − 5t.' },
        { text: 'Em t = 2 s está em 10 m e em t = 6 s em 30 m: v = 5 m/s', note: 'A inclinação.' },
        { text: 'Comboio de 100 m numa ponte de 200 m a 10 m/s: 30 s', note: 'Anda 100 + 200 m.' },
        { text: 'x = 2 + 3t: a velocidade é 2 m/s?', note: 'Erro comum: 2 é a posição inicial, v = 3 m/s.' },
      ],
    },
  ],
  points: ['x = x₀ + v t.', 'v tem sinal.', 'Inclinação de x(t) = v.', 'Unidades coerentes.'],
  quiz: [
    { prompt: 'Em x = 5 − 2t (SI), qual é a velocidade?', options: ['−2 m/s', '5 m/s', '2 m/s'], answer: 0 },
    {
      prompt: 'No MRU, o gráfico v(t) é…',
      options: ['uma parábola', 'uma reta horizontal', 'uma reta inclinada'],
      answer: 1,
    },
    {
      prompt: 'Em x = 10 + 4t (SI), onde está o corpo em t = 5 s?',
      options: ['14 m', '50 m', '30 m'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [x0, v, t] = [c.int(-20, 20), nonzero(c.int(-8, 8)), c.int(1, 12)]
      return c.num(
        `Um corpo move-se segundo x = ${poly([v, x0], 't')} (SI). Qual é a posição em t = ${t} s? (m)`,
        x0 + v * t,
        `x = ${dec(x0)} + ${factor(v)} × ${t} = ${dec(x0 + v * t)} m.`,
      )
    },
    (c) => {
      const [x0, v, t] = [c.int(-20, 20), c.int(1, 8) * c.pick([1, -1] as const), c.int(1, 12)]
      const x = x0 + v * t
      return c.num(
        `Um corpo move-se segundo x = ${poly([v, x0], 't')} (SI). Em que instante passa na posição ${dec(x)} m? (s)`,
        t,
        `${dec(x)} = ${poly([v, x0], 't')} ⇔ t = (${dec(x)} − ${factor(x0)}) / ${factor(v)} = ${t} s.`,
      )
    },
    (c) => {
      const [x0, v] = [c.int(1, 20) * c.pick([1, -1] as const), c.int(1, 9) * c.pick([1, -1] as const)]
      return c.ask(
        `Um corpo parte de x₀ = ${dec(x0)} m com velocidade constante de ${dec(v)} m/s. Qual é a lei do movimento?`,
        `x = ${poly([v, x0], 't')}`,
        [`x = ${poly([x0, v], 't')}`, `x = ${poly([-v, x0], 't')}`, `x = ${poly([v, -x0], 't')}`],
        `x = x₀ + v t = ${poly([v, x0], 't')}.`,
      )
    },
    (c) => {
      const [speed, minutes] = [c.int(4, 10) * 12, c.pick([10, 15, 20, 25, 30, 40, 45] as const)]
      const distance = (speed * minutes) / 60
      return c.num(
        `Quantos minutos leva um carro a percorrer ${distance} km a ${speed} km/h constantes?`,
        minutes,
        `t = ${distance} ÷ ${speed} = ${dec(minutes / 60)} h = ${minutes} min.`,
      )
    },
    (c) => {
      const pick = c.pick(SHAPES)
      return c.ask(
        `No movimento retilíneo uniforme, o gráfico ${pick.graph} é…`,
        pick.shape,
        [...pick.wrong],
        pick.graph === 'x(t)'
          ? 'x = x₀ + v t é do 1.º grau em t: uma reta.'
          : 'A velocidade não muda: uma reta horizontal.',
      )
    },
    (c) => {
      const [t1, gap, x1, v] = [
        c.int(0, 5),
        c.int(1, 6),
        c.int(-20, 20),
        c.int(1, 8) * c.pick([1, -1] as const),
      ]
      const [t2, x2] = [t1 + gap, x1 + v * gap]
      return c.num(
        `Num MRU, em t = ${t1} s o corpo está em ${dec(x1)} m e em t = ${t2} s está em ${dec(x2)} m. Qual é a velocidade? (m/s)`,
        v,
        `v = (${dec(x2)} − ${factor(x1)}) / (${t2} − ${t1}) = ${dec(x2 - x1)} / ${gap} = ${dec(v)} m/s.`,
      )
    },
    (c) => {
      const [train, bridge, speed] = [c.int(5, 30) * 10, c.int(5, 60) * 10, c.pick([10, 20, 25] as const)]
      const time = (train + bridge) / speed
      return c.num(
        `Um comboio com ${train} m de comprimento atravessa uma ponte de ${bridge} m a ${speed} m/s. Quanto tempo leva, da entrada da frente à saída da traseira? (s)`,
        time,
        `Tem de andar ${bridge} + ${train} = ${train + bridge} m: t = ${train + bridge} ÷ ${speed} = ${dec(time)} s.`,
        1e-9,
      )
    },
    (c) => {
      const [v, t] = [c.int(1, 9), c.int(1, 12)]
      const x0 = -v * t
      return c.num(
        `Um corpo move-se segundo x = ${poly([v, x0], 't')} (SI). Em que instante passa na origem? (s)`,
        t,
        `0 = ${poly([v, x0], 't')} ⇔ t = ${dec(-x0)} / ${v} = ${t} s.`,
      )
    },
    (c) => {
      const [x0, v] = [c.int(-30, 30), c.int(1, 9) * c.pick([1, -1] as const)]
      return c.num(
        `Um corpo move-se segundo x = ${poly([v, x0], 't')} (SI). Qual é a velocidade? (m/s, com sinal)`,
        v,
        `Comparando com x = x₀ + v t: v = ${dec(v)} m/s (o ${dec(x0)} é a posição inicial).`,
      )
    },
  ],
})
