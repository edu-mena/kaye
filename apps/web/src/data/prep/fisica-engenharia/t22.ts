import { dec } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 22: uniform circular motion: period, frequency, angular and linear speed. Theme from OpenStax College Physics
// 2e (CC BY 4.0), sections 6.1 and 6.2; written from scratch.

const PERIODS = [0.1, 0.2, 0.25, 0.5, 2, 4, 5, 10] as const
const RADII = [0.1, 0.2, 0.25, 0.3, 0.5, 1.5, 2] as const
const WHEELS = [0.25, 0.3, 0.4, 0.5] as const

export default topic({
  id: 't22',
  intro: [
    'No movimento circular uniforme (MCU) o corpo anda numa circunferência com rapidez constante. O período T é o tempo de uma volta, em segundos; a frequência f = 1/T é o número de voltas por segundo, em hertz (Hz). Uma rotação por minuto (rpm) é 1/60 Hz.',
    'A velocidade angular ω é o ângulo varrido por segundo, em rad/s: ω = 2π/T = 2πf. A velocidade (linear) é tangente à circunferência e tem módulo v = 2πr/T = ω r: numa roda que gira, todos os pontos têm o mesmo ω, mas os mais afastados do centro andam mais depressa.',
    'Embora a rapidez seja constante, a direção da velocidade muda sempre, por isso o MCU é um movimento acelerado. Erro comum: pôr rpm diretamente na fórmula de ω; primeiro passa-se para Hz (÷ 60).',
  ],
  rule: 'T = tempo de uma volta · f = 1/T (Hz) · rpm ÷ 60 = Hz · ω = 2π/T = 2πf (rad/s) · v = 2πr/T = ω r · a velocidade é tangente.',
  extra: [
    {
      type: 'diagram',
      caption: 'Movimento circular uniforme',
      alt: 'Uma circunferência de raio r. Em dois pontos, à direita e no cimo, a velocidade v é desenhada tangente à circunferência, no sentido da rotação (contrário ao dos ponteiros do relógio). No centro, ω.',
      width: 240,
      height: 210,
      shapes: [
        { kind: 'circle', at: [110, 110], r: 70, tone: 'faint' },
        { kind: 'circle', at: [110, 110], r: 3, filled: true },
        { kind: 'line', from: [110, 110], to: [180, 110], tone: 'ink' },
        { kind: 'text', at: [145, 124], text: 'r' },
        { kind: 'text', at: [96, 104], text: 'ω', tone: 'faint' },
        { kind: 'circle', at: [180, 110], r: 5, filled: true },
        { kind: 'line', from: [180, 110], to: [180, 50], arrow: true, tone: 'accent' },
        { kind: 'text', at: [196, 60], text: 'v', tone: 'accent' },
        { kind: 'circle', at: [110, 40], r: 5, filled: true },
        { kind: 'line', from: [110, 40], to: [50, 40], arrow: true, tone: 'accent' },
        { kind: 'text', at: [56, 26], text: 'v', tone: 'accent' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'T = 0,5 s: f = 1 ÷ 0,5 = 2 Hz', note: 'f = 1/T.' },
        { text: '1200 rpm = 20 Hz: ω = 2π × 20 ≈ 125,7 rad/s', note: 'Primeiro ÷ 60.' },
        { text: 'r = 0,3 m e ω = 10 rad/s: v = 3 m/s', note: 'v = ω r.' },
        { text: 'Ponteiro dos segundos: T = 60 s, ω = 2π/60 ≈ 0,105 rad/s', note: 'ω = 2π/T.' },
        {
          text: 'A rapidez é constante, logo não há aceleração?',
          note: 'Erro comum: a direção muda, por isso há aceleração.',
        },
      ],
    },
  ],
  points: ['f = 1/T.', 'ω = 2π/T = 2πf.', 'v = ω r.', 'rpm ÷ 60 = Hz.'],
  quiz: [
    {
      prompt: 'Uma roda dá 5 voltas por segundo. Qual é o período?',
      options: ['0,2 s', '5 s', '2 s'],
      answer: 0,
    },
    {
      prompt: 'Num disco que gira, um ponto na borda e outro a meio do raio têm…',
      options: [
        'a mesma velocidade linear',
        'a mesma velocidade angular',
        'o mesmo período e velocidades iguais',
      ],
      answer: 1,
    },
    { prompt: '600 rpm são quantos hertz?', options: ['600 Hz', '60 Hz', '10 Hz'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const period = c.pick(PERIODS)
      return c.num(
        `Uma ventoinha dá uma volta em ${dec(period)} s. Qual é a frequência? (Hz)`,
        1 / period,
        `f = 1/T = 1 ÷ ${dec(period)} = ${dec(1 / period)} Hz.`,
        1e-9,
      )
    },
    (c) => {
      const hz = c.int(1, 60)
      return c.num(
        `O motor de uma máquina gira a ${60 * hz} rpm. Qual é a frequência? (Hz)`,
        hz,
        `${60 * hz} voltas por minuto ÷ 60 = ${hz} voltas por segundo = ${hz} Hz.`,
      )
    },
    (c) => {
      const f = c.int(1, 12)
      const answer = tenth(2 * Math.PI * f)
      return c.num(
        `Um disco gira a ${f} Hz. Qual é a velocidade angular? (rad/s, arredonda às décimas)`,
        answer,
        `ω = 2πf = 2π × ${f} ≈ ${dec(answer)} rad/s.`,
        0.051,
      )
    },
    (c) => {
      const [omega, r] = [c.int(2, 20), c.pick(RADII)]
      return c.num(
        `Um ponto está a ${dec(r)} m do eixo de uma roda que gira a ${omega} rad/s. Qual é a sua velocidade? (m/s)`,
        omega * r,
        `v = ω r = ${omega} × ${dec(r)} = ${dec(omega * r)} m/s.`,
        1e-9,
      )
    },
    (c) => {
      const [r, period] = [c.int(1, 20), c.pick([2, 4, 5, 10, 20] as const)]
      const answer = tenth((2 * Math.PI * r) / period)
      return c.num(
        `Uma criança num carrossel está a ${r} m do centro, e o carrossel dá uma volta em ${period} s. Qual é a velocidade da criança? (m/s, arredonda às décimas)`,
        answer,
        `v = 2πr/T = 2π × ${r} ÷ ${period} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [inner, k] = [c.int(2, 10), c.pick([2, 3, 4] as const)]
      return c.ask(
        `Num disco que gira, o ponto A está a ${inner} cm do centro e o ponto B a ${inner * k} cm. Comparada com a de A, a velocidade linear de B é…`,
        `${k} vezes maior`,
        ['igual', `${k * k} vezes maior`, `${k} vezes menor`],
        `Os dois têm o mesmo ω, e v = ω r: B está ${k} vezes mais longe, anda ${k} vezes mais depressa.`,
      )
    },
    (c) => {
      const [f, t] = [c.int(2, 30), c.int(2, 20)]
      return c.num(
        `Uma roda gira a ${f} Hz. Quantas voltas dá em ${t} s?`,
        f * t,
        `${f} voltas por segundo × ${t} s = ${f * t} voltas.`,
      )
    },
    (c) => {
      const [omega, r] = [c.int(10, 80), c.pick(WHEELS)]
      return c.num(
        `Um carro anda a ${dec(omega * r)} m/s e as rodas têm ${dec(r)} m de raio (sem escorregar). Qual é a velocidade angular das rodas? (rad/s)`,
        omega,
        `O ponto de contacto não escorrega: v = ω r ⇔ ω = ${dec(omega * r)} ÷ ${dec(r)} = ${omega} rad/s.`,
        1e-9,
      )
    },
    (c) => {
      const thing = c.pick([
        'um satélite em órbita circular',
        'uma pedra presa a um fio, a rodar',
        'um carro numa rotunda',
      ])
      return c.ask(
        `Se ${thing} tem rapidez constante, porque é que tem aceleração?`,
        'a direção da velocidade muda sempre',
        ['a rapidez aumenta em cada volta', 'o raio muda', 'não tem aceleração'],
        'Aceleração é variação da velocidade, um vetor; no MCU o módulo fica, mas a direção muda a cada instante.',
      )
    },
  ],
})
