import { dec } from '../kit'
import { graphDiagram } from '../figures'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 49: rotational kinematics: radians, angular acceleration and the equations of uniformly accelerated
// rotation. Theme from OpenStax College Physics 2e (CC BY 4.0), sections 10.1 and 10.2; written from scratch.

const RADII = [0.1, 0.2, 0.25, 0.3, 0.5, 2] as const
const FANS = [600, 900, 1200, 1500, 1800] as const

const BODIES = [
  'um disco de vinil',
  'a roda de uma bicicleta',
  'a mó de um moinho',
  'o tambor de uma máquina de lavar',
]

export default topic({
  id: 't49',
  intro: [
    'Na rotação medem-se ângulos em radianos: um ângulo θ = s / r, o arco a dividir pelo raio. Uma volta inteira são 2π rad (360°). A velocidade angular ω (rad/s) é o ângulo por segundo; a aceleração angular α = Δω / Δt, em rad/s², diz quanto ω muda em cada segundo.',
    'Com α constante, as fórmulas são as do movimento retilíneo com outras letras: ω = ω₀ + α t; θ = ω₀ t + ½ α t²; ω² = ω₀² + 2 α θ. O número de voltas é θ / (2π). No gráfico ω(t), o ângulo rodado é a área sob a linha.',
    'Um ponto a uma distância r do eixo percorre s = θ r, tem velocidade v = ω r e aceleração tangencial a_t = α r. Todos os pontos de um corpo rígido têm o mesmo θ, ω e α, mas não a mesma v. Erro comum: pôr voltas ou graus nas fórmulas; usam-se radianos e só no fim se divide por 2π.',
  ],
  rule: 'θ = s / r (rad) · 1 volta = 2π rad · α = Δω / Δt · ω = ω₀ + α t · θ = ω₀ t + ½ α t² · ω² = ω₀² + 2 α θ · v = ω r · a_t = α r.',
  extra: [
    graphDiagram(
      'Uma roda acelera de 2 rad/s a 10 rad/s em 4 s',
      'Gráfico da velocidade angular em função do tempo: uma reta que sobe de 2 rad/s, em t = 0, até 10 rad/s, em t = 4 s. A área do trapézio por baixo, (2 + 10) ÷ 2 × 4 = 24 rad, é o ângulo rodado.',
      ['t (s)', 'ω (rad/s)'],
      [
        {
          points: [
            [0, 2],
            [4, 10],
          ],
        },
      ],
      { t: [4], value: [2, 10] },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'De 2 a 10 rad/s em 4 s: α = 8 ÷ 4 = 2 rad/s²', note: 'Δω / Δt.' },
        { text: 'Ângulo nesses 4 s: θ = 2 × 4 + ½ × 2 × 16 = 24 rad', note: 'A área do gráfico.' },
        { text: '24 rad ÷ 2π ≈ 3,8 voltas', note: 'Voltas só no fim.' },
        { text: 'Na borda, com r = 0,5 m: a_t = 2 × 0,5 = 1 m/s²', note: 'α r.' },
        { text: '3,8 voltas na fórmula de ω?', note: 'Erro comum: as fórmulas pedem radianos.' },
      ],
    },
  ],
  points: ['1 volta = 2π rad.', 'α = Δω / Δt.', 'Fórmulas do MRUV com θ, ω, α.', 'v = ω r, a_t = α r.'],
  quiz: [
    {
      prompt: 'Uma roda passa de 0 a 12 rad/s em 3 s. Qual é a aceleração angular?',
      options: ['4 rad/s²', '36 rad/s²', '15 rad/s²'],
      answer: 0,
    },
    {
      prompt: 'Quantos radianos tem uma volta completa?',
      options: ['360 rad', '2π rad', 'π rad'],
      answer: 1,
    },
    {
      prompt: 'Num disco que acelera, todos os pontos têm a mesma…',
      options: ['velocidade linear', 'aceleração tangencial', 'aceleração angular'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [w0, a, t] = [c.int(0, 10), c.int(1, 6), c.int(2, 10)]
      return c.num(
        `Uma roda passa de ${w0} rad/s a ${w0 + a * t} rad/s em ${t} s, com aceleração constante. Qual é a aceleração angular? (rad/s²)`,
        a,
        `α = Δω / Δt = (${w0 + a * t} − ${w0}) ÷ ${t} = ${a} rad/s².`,
      )
    },
    (c) => {
      const [w0, a, t] = [c.int(0, 20), c.int(1, 8), c.int(2, 10)]
      return c.num(
        `Um motor gira a ${w0} rad/s e acelera ${a} rad/s² durante ${t} s. Com que velocidade angular fica? (rad/s)`,
        w0 + a * t,
        `ω = ω₀ + α t = ${w0} + ${a} × ${t} = ${w0 + a * t} rad/s.`,
      )
    },
    (c) => {
      const [w0, a, t] = [c.int(0, 10), c.int(1, 5), c.int(2, 8)]
      const angle = w0 * t + (a * t * t) / 2
      return c.num(
        `Uma roda tem ω₀ = ${w0} rad/s e acelera ${a} rad/s² durante ${t} s. Que ângulo roda nesse tempo? (rad)`,
        angle,
        `θ = ω₀ t + ½ α t² = ${w0} × ${t} + ½ × ${a} × ${t * t} = ${dec(angle)} rad.`,
        1e-9,
      )
    },
    (c) => {
      const [a, t, body] = [c.int(1, 6), c.int(3, 12), c.pick(BODIES)]
      const angle = (a * t * t) / 2
      const turns = tenth(angle / (2 * Math.PI))
      return c.num(
        `Partindo do repouso, ${body} acelera com α = ${a} rad/s² durante ${t} s. Quantas voltas dá? (arredonda às décimas)`,
        turns,
        `θ = ½ × ${a} × ${t * t} = ${dec(angle)} rad; voltas = ${dec(angle)} ÷ 2π ≈ ${dec(turns)}.`,
        0.051,
      )
    },
    (c) => {
      const [a, r] = [c.int(1, 12), c.pick(RADII)]
      return c.num(
        `Um disco de raio ${dec(r)} m acelera com α = ${a} rad/s². Qual é a aceleração tangencial de um ponto da borda? (m/s²)`,
        a * r,
        `a_t = α r = ${a} × ${dec(r)} = ${dec(a * r)} m/s².`,
        1e-9,
      )
    },
    (c) => {
      const [w0, a] = [c.int(4, 20), c.int(1, 5)]
      const angle = tenth((w0 * w0) / (2 * a))
      return c.num(
        `Uma roda a ${w0} rad/s trava com α = −${a} rad/s² até parar. Que ângulo roda a travar? (rad, arredonda às décimas)`,
        angle,
        `0 = ω₀² + 2 α θ ⇔ θ = ${w0 * w0} ÷ (2 × ${a}) ≈ ${dec(angle)} rad.`,
        0.051,
      )
    },
    (c) => {
      const [rpm, t] = [c.pick(FANS), c.int(5, 30)]
      const w0 = (2 * Math.PI * rpm) / 60
      const a = Math.round((w0 / t) * 100) / 100
      return c.num(
        `Uma ventoinha a ${rpm} rpm é desligada e para, com travagem uniforme, em ${t} s. Qual é o módulo da aceleração angular? (rad/s², arredonda às centésimas)`,
        a,
        `ω₀ = 2π × ${rpm} ÷ 60 ≈ ${dec(tenth(w0))} rad/s; |α| = ω₀ ÷ ${t} ≈ ${dec(a)} rad/s².`,
        0.0051,
      )
    },
    (c) => {
      const body = c.pick(BODIES)
      return c.ask(
        `Enquanto ${body} acelera, o que é igual para todos os seus pontos?`,
        'a velocidade angular e a aceleração angular',
        ['a velocidade linear', 'a aceleração tangencial', 'a distância percorrida'],
        'Num corpo rígido todos os pontos rodam o mesmo ângulo no mesmo tempo: θ, ω e α são comuns; v = ω r e a_t = α r crescem com r.',
      )
    },
    (c) => {
      const [w0, w1, t] = [c.int(0, 10), c.int(11, 30), c.int(2, 10)]
      const angle = ((w0 + w1) / 2) * t
      return c.num(
        `No gráfico ω(t) de uma roda, ω sobe em linha reta de ${w0} rad/s a ${w1} rad/s em ${t} s. Que ângulo roda? (rad)`,
        angle,
        `Área do trapézio: (${w0} + ${w1}) ÷ 2 × ${t} = ${dec(angle)} rad.`,
        1e-9,
      )
    },
  ],
})
