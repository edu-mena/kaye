import { dec, factor } from '../kit'
import { topic } from './topic'

// Topic 11: acceleration and the velocity law of uniformly accelerated motion. Theme from OpenStax College Physics 2e
// (CC BY 4.0), sections 2.4 and 2.5; written from scratch.

export default topic({
  id: 't11',
  intro: [
    'A aceleração mede a rapidez com que a velocidade muda: a = Δv / Δt, em m/s². Uma aceleração de 3 m/s² quer dizer que a velocidade muda 3 m/s em cada segundo (não que o corpo anda 3 m por segundo).',
    'No movimento retilíneo uniformemente variado (MRUV) a aceleração é constante, e a velocidade segue v = v₀ + a t. Como a velocidade, a aceleração tem sinal. O movimento é acelerado quando v e a têm o mesmo sinal (o módulo da velocidade cresce) e retardado quando têm sinais opostos (trava).',
    'Para travar até parar, v = 0: t = v₀ / |a|. Cuidado com as unidades: uma velocidade em km/h tem de passar para m/s (÷ 3,6) antes de entrar numa conta com m/s².',
  ],
  rule: 'a = Δv / Δt (m/s²) · v = v₀ + a t · acelerado: v e a com o mesmo sinal · retardado: sinais opostos · parar: t = v₀ / |a|.',
  extra: [
    {
      type: 'table',
      caption: 'Um carro que parte do repouso com a = 2 m/s²',
      head: ['t (s)', '0', '1', '2', '3', '4'],
      rows: [['v (m/s)', '0', '2', '4', '6', '8']],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'De 5 m/s a 17 m/s em 4 s: a = 12/4 = 3 m/s²', note: 'Δv / Δt.' },
        { text: 'v₀ = 4 m/s, a = 2 m/s², t = 5 s: v = 14 m/s', note: 'v = v₀ + a t.' },
        { text: 'v₀ = 20 m/s, a = −4 m/s²: para em 5 s', note: '0 = 20 − 4t.' },
        { text: '0 a 72 km/h em 10 s: 20 m/s / 10 s = 2 m/s²', note: 'Primeiro em m/s.' },
        {
          text: 'a < 0 quer dizer que está a travar?',
          note: 'Erro comum: só se v for positiva; trava quando v e a têm sinais opostos.',
        },
      ],
    },
  ],
  points: [
    'a = Δv / Δt.',
    'v = v₀ + a t.',
    'Trava quando v e a têm sinais opostos.',
    'km/h para m/s antes de contar.',
  ],
  quiz: [
    {
      prompt: 'Uma aceleração de 3 m/s² quer dizer que…',
      options: [
        'a velocidade muda 3 m/s em cada segundo',
        'o corpo anda 3 m em cada segundo',
        'a velocidade é 3 m/s',
      ],
      answer: 0,
    },
    {
      prompt: 'v₀ = 2 m/s e a = 3 m/s². Quanto é v em t = 4 s?',
      options: ['12 m/s', '14 m/s', '9 m/s'],
      answer: 1,
    },
    {
      prompt: 'v = −5 m/s e a = −2 m/s². O movimento é…',
      options: ['retardado', 'uniforme', 'acelerado'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [v0, a, t] = [c.int(0, 20), c.int(1, 6) * c.pick([1, -1] as const), c.int(1, 8)]
      const v = v0 + a * t
      return c.num(
        `A velocidade de um corpo passa de ${dec(v0)} m/s para ${dec(v)} m/s em ${t} s. Qual é a aceleração? (m/s², com sinal)`,
        a,
        `a = (${dec(v)} − ${factor(v0)}) / ${t} = ${dec(v - v0)} / ${t} = ${dec(a)} m/s².`,
      )
    },
    (c) => {
      const [v0, a, t] = [c.int(0, 25), c.int(1, 6) * c.pick([1, -1] as const), c.int(1, 10)]
      return c.num(
        `Um corpo tem v₀ = ${dec(v0)} m/s e aceleração constante de ${dec(a)} m/s². Qual é a velocidade em t = ${t} s? (m/s)`,
        v0 + a * t,
        `v = ${dec(v0)} + ${factor(a)} × ${t} = ${dec(v0 + a * t)} m/s.`,
      )
    },
    (c) => {
      const [a, t] = [c.int(1, 8), c.int(2, 10)]
      return c.num(
        `Um carro a ${a * t} m/s trava com aceleração de módulo ${a} m/s². Quanto tempo leva a parar? (s)`,
        t,
        `0 = ${a * t} − ${a}t ⇔ t = ${a * t} ÷ ${a} = ${t} s.`,
      )
    },
    (c) => {
      const [n, t] = [c.int(2, 8), c.pick([4, 5, 8, 10] as const)]
      const answer = (5 * n) / t
      return c.num(
        `Uma mota passa de 0 a ${18 * n} km/h em ${t} s. Qual é a aceleração média? (m/s², decimal)`,
        answer,
        `${18 * n} km/h = ${18 * n} ÷ 3,6 = ${5 * n} m/s; a = ${5 * n} ÷ ${t} = ${dec(answer)} m/s².`,
        1e-9,
      )
    },
    (c) => {
      const [v, a] = [c.int(1, 20) * c.pick([1, -1] as const), c.int(1, 5) * c.pick([1, -1] as const)]
      const speeding = v * a > 0
      return c.ask(
        `Num instante, v = ${dec(v)} m/s e a = ${dec(a)} m/s². O movimento é…`,
        speeding ? 'acelerado' : 'retardado',
        [speeding ? 'retardado' : 'acelerado', 'uniforme'],
        speeding
          ? 'v e a têm o mesmo sinal: o módulo da velocidade aumenta.'
          : 'v e a têm sinais opostos: o módulo da velocidade diminui.',
      )
    },
    (c) => {
      const [v0, drop, t] = [c.int(10, 30), c.int(1, 4), c.int(2, 5)]
      const v = v0 - drop * t
      return c.num(
        `Um autocarro trava de ${v0} m/s para ${dec(v)} m/s em ${t} s. Qual é a aceleração? (m/s², com sinal)`,
        -drop,
        `a = (${dec(v)} − ${v0}) / ${t} = ${dec(v - v0)} / ${t} = ${dec(-drop)} m/s².`,
      )
    },
    (c) => {
      const [v, a, t] = [c.int(10, 40), c.int(1, 5), c.int(1, 6)]
      return c.num(
        `Depois de acelerar ${t} s a ${a} m/s², um carro vai a ${v + a * t} m/s. Qual era a velocidade inicial? (m/s)`,
        v,
        `v₀ = v − a t = ${v + a * t} − ${a} × ${t} = ${v} m/s.`,
      )
    },
    (c) => {
      const [a, n] = [c.int(2, 9), c.int(2, 6)]
      return c.ask(
        `Uma pedra tem aceleração constante de ${a} m/s². O que acontece em cada segundo?`,
        `a velocidade aumenta ${a} m/s`,
        [`a pedra anda ${a} m`, `a velocidade passa a ${a} m/s`, `a pedra anda ${a * n} m`],
        `a = Δv/Δt: em cada segundo a velocidade muda ${a} m/s.`,
      )
    },
    (c) => {
      const [v0, a, t] = [c.int(5, 30), c.int(1, 5), c.int(1, 10)]
      const v = v0 + a * t
      return c.num(
        `Um corpo acelera a ${a} m/s². Quanto tempo leva a passar de ${v0} m/s para ${v} m/s? (s)`,
        t,
        `t = (v − v₀)/a = (${v} − ${v0}) ÷ ${a} = ${t} s.`,
      )
    },
  ],
})
