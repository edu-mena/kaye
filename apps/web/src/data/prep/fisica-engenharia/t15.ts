import { dec } from '../kit'
import { topic } from './topic'

// Topic 15: throwing straight up and straight down (g = 10 m/s²). Theme from OpenStax College Physics 2e
// (CC BY 4.0), section 2.7; written from scratch.

export default topic({
  id: 't15',
  intro: [
    'Uma bola lançada para cima com velocidade v₀ faz um MRUV com a aceleração da gravidade sempre para baixo. Com o eixo para cima: v = v₀ − g t e y = v₀ t − ½ g t² = v₀ t − 5t². A velocidade diminui 10 m/s em cada segundo, anula-se no ponto mais alto e depois fica negativa (a bola desce).',
    'No ponto mais alto v = 0 mas a aceleração continua a ser g, para baixo. A subida demora t = v₀/g e a altura máxima é h = v₀² / (2g). A descida demora o mesmo que a subida, por isso o voo todo dura 2v₀/g, e a bola volta ao ponto de partida com a mesma rapidez, v₀, para baixo.',
    'Lançada para baixo com v₀, é como a queda livre com velocidade inicial: v = v₀ + g t e h = v₀ t + 5t², agora com o eixo para baixo. Erro comum: dizer que no ponto mais alto a aceleração é zero; se fosse, a bola ficava lá parada.',
  ],
  rule: 'Para cima: v = v₀ − g t · y = v₀ t − 5t² · subida: t = v₀/g · h máx = v₀²/(2g) · voo: 2v₀/g · no topo: v = 0, a = g para baixo · para baixo: v = v₀ + g t, h = v₀ t + 5t².',
  extra: [
    {
      type: 'table',
      caption: 'Bola lançada para cima a 20 m/s (g = 10 m/s²)',
      head: ['t (s)', '0', '1', '2', '3', '4'],
      rows: [
        ['v (m/s)', '20', '10', '0', '−10', '−20'],
        ['y (m)', '0', '15', '20', '15', '0'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'v₀ = 20 m/s: sobe 2 s e chega a 400/20 = 20 m', note: 't = v₀/g, h = v₀²/2g.' },
        { text: 'v₀ = 20 m/s: volta à mão ao fim de 4 s', note: 'Voo = 2v₀/g.' },
        { text: 'v₀ = 15 m/s, t = 2 s: v = 15 − 20 = −5 m/s', note: 'Negativa: já desce.' },
        { text: 'Para baixo a 5 m/s durante 2 s: h = 10 + 20 = 30 m', note: 'v₀ t + 5t².' },
        { text: 'No topo, a = 0?', note: 'Erro comum: a = g para baixo; só a velocidade é zero.' },
      ],
    },
  ],
  points: ['v = v₀ − 10t.', 'Topo: t = v₀/10, h = v₀²/20.', 'Voo: 2v₀/10.', 'No topo a = g.'],
  quiz: [
    {
      prompt: 'No ponto mais alto de um lançamento vertical…',
      options: ['v = 0 e a = g, para baixo', 'v = 0 e a = 0', 'v = g e a = 0'],
      answer: 0,
    },
    { prompt: 'Lançada a 30 m/s, quanto tempo sobe a bola?', options: ['30 s', '3 s', '6 s'], answer: 1 },
    { prompt: 'Lançada a 10 m/s, que altura máxima atinge?', options: ['10 m', '1 m', '5 m'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const v0 = c.int(2, 12) * 5
      return c.num(
        `Uma bola é lançada para cima a ${v0} m/s. Quanto tempo leva a chegar ao ponto mais alto? (g = 10 m/s², s)`,
        v0 / 10,
        `0 = ${v0} − 10t ⇔ t = ${dec(v0 / 10)} s.`,
        1e-9,
      )
    },
    (c) => {
      const v0 = c.int(2, 12) * 5
      return c.num(
        `Uma bola é lançada para cima a ${v0} m/s. Que altura máxima atinge? (g = 10 m/s², m)`,
        (v0 * v0) / 20,
        `h = ${v0}² / (2 × 10) = ${v0 * v0} / 20 = ${dec((v0 * v0) / 20)} m.`,
        1e-9,
      )
    },
    (c) => {
      const v0 = c.int(2, 12) * 5
      return c.num(
        `Uma pedra é lançada para cima a ${v0} m/s. Ao fim de quanto tempo volta ao ponto de lançamento? (g = 10 m/s², s)`,
        v0 / 5,
        `Sobe ${dec(v0 / 10)} s e desce outro tanto: 2 × ${v0} / 10 = ${dec(v0 / 5)} s.`,
        1e-9,
      )
    },
    (c) => {
      const v0 = c.int(1, 6) * 10
      const h = (v0 * v0) / 20
      return c.num(
        `Com que velocidade se deve lançar uma bola para cima para que suba ${h} m? (g = 10 m/s², m/s)`,
        v0,
        `${h} = v₀² / 20 ⇔ v₀² = ${v0 * v0} ⇔ v₀ = ${v0} m/s.`,
      )
    },
    (c) => {
      const [v0, t] = [c.int(5, 40), c.int(1, 6)]
      const v = v0 - 10 * t
      return c.num(
        `Uma bola é lançada para cima a ${v0} m/s. Qual é a velocidade em t = ${t} s? (m/s, positiva a subir)`,
        v,
        `v = ${v0} − 10 × ${t} = ${dec(v)} m/s${v < 0 ? ', negativa porque já desce' : v === 0 ? ', o ponto mais alto' : ''}.`,
      )
    },
    (c) => {
      const v0 = c.int(2, 8) * 5
      const t = c.int(1, Math.floor(v0 / 5))
      const y = v0 * t - 5 * t * t
      return c.num(
        `Uma bola é lançada para cima a ${v0} m/s. A que altura está em t = ${t} s? (g = 10 m/s², m)`,
        y,
        `y = ${v0} × ${t} − 5 × ${t}² = ${v0 * t} − ${5 * t * t} = ${y} m.`,
      )
    },
    (c) => {
      const v0 = c.int(5, 40)
      return c.ask(
        `Uma pedra é lançada para cima a ${v0} m/s. Como são a velocidade e a aceleração no ponto mais alto?`,
        'v = 0 e a = 10 m/s², para baixo',
        ['v = 0 e a = 0', `v = ${v0} m/s e a = 0`, 'v = 0 e a = 10 m/s², para cima'],
        'A velocidade anula-se no topo, mas a gravidade continua a puxar para baixo.',
      )
    },
    (c) => {
      const [v0, t] = [c.int(1, 15), c.int(1, 5)]
      const h = v0 * t + 5 * t * t
      return c.num(
        `Do alto de um prédio, atira-se uma chave para baixo a ${v0} m/s. Que distância cai em ${t} s? (g = 10 m/s², m)`,
        h,
        `h = ${v0} × ${t} + 5 × ${t}² = ${v0 * t} + ${5 * t * t} = ${h} m.`,
      )
    },
    (c) => {
      const [v0, t] = [c.int(1, 15), c.int(1, 6)]
      return c.num(
        `Uma pedra é atirada para baixo a ${v0} m/s. Com que velocidade vai ao fim de ${t} s? (g = 10 m/s², m/s)`,
        v0 + 10 * t,
        `v = ${v0} + 10 × ${t} = ${v0 + 10 * t} m/s.`,
      )
    },
  ],
})
