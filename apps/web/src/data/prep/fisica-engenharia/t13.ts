import { dec, factor } from '../kit'
import { graphDiagram } from '../figures'
import { topic } from './topic'

// Topic 13: reading x(t) and v(t) graphs (slope and area). Theme from OpenStax College Physics 2e (CC BY 4.0),
// sections 2.8 and 2.9; written from scratch.

const MEANINGS = [
  { shape: 'No gráfico x(t), um troço horizontal', meaning: 'o corpo está parado' },
  { shape: 'No gráfico v(t), um troço horizontal', meaning: 'a velocidade é constante' },
  { shape: 'No gráfico v(t), uma reta a subir', meaning: 'a aceleração é constante e positiva' },
  { shape: 'No gráfico v(t), um troço sobre o eixo dos t', meaning: 'o corpo está parado' },
] as const

const OPTIONS = [
  'o corpo está parado',
  'a velocidade é constante',
  'a aceleração é constante e positiva',
  'o corpo anda para trás',
]

export default topic({
  id: 't13',
  intro: [
    'Os gráficos do movimento leem-se com duas ideias. A inclinação (o declive) de um gráfico é a rapidez com que a grandeza muda: no gráfico x(t), a inclinação é a velocidade; no gráfico v(t), é a aceleração.',
    'A área entre o gráfico v(t) e o eixo dos tempos é o deslocamento. Num troço horizontal é um retângulo (v × t); numa reta a subir a partir do zero é um triângulo (½ v t); entre duas velocidades, um trapézio ((v₁ + v₂)/2 × t). Área abaixo do eixo conta como deslocamento negativo.',
    'Formas típicas: x(t) horizontal, parado; x(t) reta inclinada, MRU; x(t) parábola, MRUV. v(t) horizontal, MRU; v(t) reta inclinada, MRUV. Erro comum: ler a altura do gráfico x(t) como velocidade; a altura é a posição, a velocidade é a inclinação.',
  ],
  rule: 'Inclinação de x(t) = v · inclinação de v(t) = a · área sob v(t) = Δx · retângulo v t, triângulo ½ v t, trapézio (v₁ + v₂)/2 × t.',
  extra: [
    graphDiagram(
      'Gráfico v(t): acelera 4 s e depois segue a velocidade constante',
      'Gráfico da velocidade em função do tempo: uma reta que sobe de 0 a 8 m/s entre 0 e 4 s e depois fica horizontal em 8 m/s até 10 s. A área por baixo é o deslocamento: 16 m no triângulo mais 48 m no retângulo, 64 m.',
      ['t (s)', 'v (m/s)'],
      [
        {
          points: [
            [0, 0],
            [4, 8],
            [10, 8],
          ],
        },
      ],
      { t: [4, 10], value: [8] },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'v(t) de 0 a 8 m/s em 4 s: a = 2 m/s²', note: 'A inclinação.' },
        { text: 'Área do triângulo: ½ × 4 × 8 = 16 m', note: 'O que andou a acelerar.' },
        { text: 'Área do retângulo: 6 × 8 = 48 m; total 64 m', note: 'O desenho acima.' },
        { text: 'x(t) de 10 m a 30 m em 5 s: v = 4 m/s', note: 'Inclinação de x(t).' },
        {
          text: 'x(t) está alto, logo vai depressa?',
          note: 'Erro comum: a altura é a posição, a velocidade é a inclinação.',
        },
      ],
    },
  ],
  points: [
    'Inclinação de x(t): v.',
    'Inclinação de v(t): a.',
    'Área sob v(t): Δx.',
    'Altura de x(t): só a posição.',
  ],
  quiz: [
    {
      prompt: 'A inclinação do gráfico v(t) é…',
      options: ['a aceleração', 'a posição', 'o deslocamento'],
      answer: 0,
    },
    {
      prompt: 'A área sob o gráfico v(t) é…',
      options: ['a aceleração', 'o deslocamento', 'o tempo'],
      answer: 1,
    },
    {
      prompt: 'Um gráfico x(t) horizontal quer dizer que o corpo…',
      options: ['acelera', 'anda depressa', 'está parado'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [t1, gap, x1, v] = [
        c.int(0, 4),
        c.int(1, 5),
        c.int(0, 30),
        c.int(1, 9) * c.pick([1, -1] as const),
      ]
      const [t2, x2] = [t1 + gap, x1 + v * gap]
      return c.num(
        `Num gráfico x(t), a reta passa por (${t1} s, ${dec(x1)} m) e (${t2} s, ${dec(x2)} m). Qual é a velocidade? (m/s)`,
        v,
        `Inclinação: (${dec(x2)} − ${factor(x1)}) / (${t2} − ${t1}) = ${dec(v)} m/s.`,
      )
    },
    (c) => {
      const [v, t] = [c.int(2, 25), c.int(2, 15)]
      return c.num(
        `Um gráfico v(t) é uma reta horizontal em ${v} m/s, de t = 0 a t = ${t} s. Qual é o deslocamento? (m)`,
        v * t,
        `Área do retângulo: ${v} × ${t} = ${v * t} m.`,
      )
    },
    (c) => {
      const [v1, v2, t] = [c.int(0, 15), c.int(5, 30), c.int(2, 10)]
      const area = ((v1 + v2) / 2) * t
      return c.num(
        `Num gráfico v(t), a velocidade passa em linha reta de ${v1} m/s para ${v2} m/s em ${t} s. Qual é o deslocamento? (m)`,
        area,
        `Área do trapézio: (${v1} + ${v2}) / 2 × ${t} = ${dec(area)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [v, t] = [c.int(2, 30), c.int(2, 12)]
      return c.num(
        `Um gráfico v(t) sobe em linha reta de 0 a ${v} m/s em ${t} s. Quanto andou o corpo? (m)`,
        (v * t) / 2,
        `Área do triângulo: ½ × ${t} × ${v} = ${dec((v * t) / 2)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [t1, gap, v1, a] = [
        c.int(0, 4),
        c.int(1, 5),
        c.int(0, 20),
        c.int(1, 5) * c.pick([1, -1] as const),
      ]
      const v2 = v1 + a * gap
      return c.num(
        `Num gráfico v(t), a reta passa por (${t1} s, ${dec(v1)} m/s) e (${t1 + gap} s, ${dec(v2)} m/s). Qual é a aceleração? (m/s²)`,
        a,
        `Inclinação: (${dec(v2)} − ${dec(v1)}) / ${gap} = ${dec(a)} m/s².`,
      )
    },
    (c) => {
      const pick = c.pick(MEANINGS)
      return c.ask(`${pick.shape} quer dizer que…`, pick.meaning, OPTIONS, `${pick.shape}: ${pick.meaning}.`)
    },
    (c) => {
      const [v, t1, t2] = [c.int(2, 20) * 2, c.int(2, 8), c.int(2, 10)]
      const total = (v * t1) / 2 + v * t2
      return c.num(
        `Um carro parte do repouso e chega a ${v} m/s em ${t1} s (em linha reta no gráfico v(t)); depois segue ${t2} s a essa velocidade. Quanto andou ao todo? (m)`,
        total,
        `Triângulo ½ × ${t1} × ${v} = ${(v * t1) / 2} m mais retângulo ${t2} × ${v} = ${v * t2} m: ${total} m.`,
      )
    },
    (c) => {
      const [v1, v2] = [c.int(0, 20), c.int(0, 20)]
      const sign = v2 > v1 ? 'positiva' : v2 < v1 ? 'negativa' : 'nula'
      return c.ask(
        `Um gráfico v(t) é uma reta que vai de ${v1} m/s para ${v2} m/s. Como é a aceleração?`,
        sign,
        ['positiva', 'negativa', 'nula'],
        `A inclinação é ${dec(v2 - v1)} dividido pelo tempo: ${sign}.`,
      )
    },
    (c) => {
      const [x0, x1, x2, t1, t2] = [c.int(0, 20), c.int(20, 60), c.int(-20, 40), c.int(1, 5), c.int(1, 5)]
      const total = t1 + t2
      const answer = Math.round(((x2 - x0) / total) * 10) / 10
      return c.num(
        `Um gráfico x(t) vai em linha reta de ${x0} m (t = 0) a ${x1} m (t = ${t1} s) e daí a ${dec(x2)} m (t = ${total} s). Qual é a velocidade média de 0 a ${total} s? (m/s, arredonda às décimas)`,
        answer,
        `vₘ = (${dec(x2)} − ${x0}) / ${total} = ${dec(x2 - x0)} / ${total} ≈ ${dec(answer)} m/s; o ponto do meio não conta.`,
        0.051,
      )
    },
  ],
})
