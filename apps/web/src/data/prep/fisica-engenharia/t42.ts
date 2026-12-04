import { dec, thousands } from '../kit'
import { graphDiagram } from '../figures'
import { topic } from './topic'

// Topic 42: impulse, the impulse-momentum theorem and the average force of an impact. Theme from OpenStax College
// Physics 2e (CC BY 4.0), section 8.2; written from scratch.

const DURATIONS = [0.1, 0.2, 0.5, 1, 2, 3] as const
const BALLS = [45, 57, 150, 450] as const
const CONTACTS = [5, 8, 10, 20] as const

const SOFTENERS = [
  'dobrar os joelhos ao cair de um salto',
  'usar um capacete com espuma',
  'o airbag de um carro',
  'os ténis almofadados de quem corre',
] as const

export default topic({
  id: 't42',
  intro: [
    'O impulso de uma força constante é I = F Δt, em N·s (o mesmo que kg·m/s). Uma força pequena durante muito tempo pode dar o mesmo impulso que uma força grande durante pouco tempo.',
    'Teorema do impulso: o impulso da resultante é igual à variação da quantidade de movimento, I = Δp = m v − m v₀. Se a força varia, o impulso é a área sob o gráfico F(t), e a força média é F_m = Δp / Δt.',
    'Num choque, Δp está fixado (o corpo tem de parar); a força média só depende do tempo do choque. Por isso o airbag, o capacete, os ténis almofadados e dobrar os joelhos ao saltar alongam Δt e diminuem a força. Erro comum: esquecer o sinal quando o corpo volta para trás; uma bola que ressalta sofre |Δp| = m(v + v₀), mais do que se parasse.',
  ],
  rule: 'I = F Δt (N·s) · I = Δp = m v − m v₀ · força variável: I = área sob F(t) · força média: F_m = Δp / Δt · mais tempo de choque ⇒ menos força · ressalto: |Δp| = m(v + v₀).',
  extra: [
    graphDiagram(
      'A força de um pontapé numa bola, ao longo de 10 ms',
      'Gráfico da força em função do tempo: a força sobe em linha reta de 0 a 800 N em 5 milissegundos e volta a 0 aos 10 milissegundos. A área do triângulo, ½ × 0,01 s × 800 N = 4 N·s, é o impulso.',
      ['t (ms)', 'F (N)'],
      [
        {
          points: [
            [0, 0],
            [5, 800],
            [10, 0],
          ],
        },
      ],
      { t: [5, 10], value: [800] },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'F = 20 N durante 3 s: I = 60 N·s', note: 'F Δt.' },
        { text: 'Bola de 0,5 kg, parada, chutada a 20 m/s: I = Δp = 10 N·s', note: 'm v − 0.' },
        { text: 'Se o pé lhe toca 0,01 s: F_m = 10 ÷ 0,01 = 1000 N', note: 'Δp / Δt.' },
        {
          text: 'Passageiro de 70 kg de 15 m/s a 0: com airbag (0,1 s) 10 500 N; sem (0,01 s) 105 000 N',
          note: '10 vezes o tempo, 10 vezes menos força.',
        },
        {
          text: 'Uma bola de 0,2 kg bate a 10 m/s e volta a 10 m/s: Δp = 0?',
          note: 'Erro comum: |Δp| = 4 kg·m/s.',
        },
      ],
    },
  ],
  points: ['I = F Δt.', 'I = Δp.', 'F_m = Δp / Δt.', 'Mais tempo, menos força.'],
  quiz: [
    {
      prompt: 'Uma força de 50 N atua durante 0,2 s. Qual é o impulso?',
      options: ['10 N·s', '250 N·s', '50,2 N·s'],
      answer: 0,
    },
    {
      prompt: 'O airbag reduz a força sobre o passageiro porque…',
      options: [
        'diminui a variação da quantidade de movimento',
        'aumenta o tempo do choque',
        'aumenta a massa',
      ],
      answer: 1,
    },
    {
      prompt: 'O impulso da resultante é igual…',
      options: ['à energia cinética', 'à força média', 'à variação da quantidade de movimento'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [force, t] = [c.int(5, 200), c.pick(DURATIONS)]
      return c.num(
        `Uma força constante de ${force} N atua durante ${dec(t)} s. Qual é o impulso? (N·s)`,
        force * t,
        `I = F Δt = ${force} × ${dec(t)} = ${dec(force * t)} N·s.`,
        1e-9,
      )
    },
    (c) => {
      const [m, v, t] = [c.int(1, 20), c.int(1, 20), c.int(1, 10)]
      const force = (m * v) / t
      return c.num(
        `Um carrinho de ${m} kg, parado, é empurrado com uma resultante de ${dec(force)} N durante ${t} s. Com que velocidade fica? (m/s)`,
        v,
        `I = ${dec(force)} × ${t} = ${m * v} N·s = Δp = ${m} v ⇔ v = ${v} m/s.`,
        1e-9,
      )
    },
    (c) => {
      const [grams, v, ms] = [c.pick(BALLS), c.int(10, 40), c.pick(CONTACTS)]
      const force = ((grams / 1000) * v) / (ms / 1000)
      return c.num(
        `Uma bola de ${grams} g, parada, sai a ${v} m/s depois de um pontapé que dura ${ms} ms. Qual é a força média do pé? (N)`,
        force,
        `Δp = ${dec(grams / 1000)} × ${v} = ${dec((grams * v) / 1000)} kg·m/s; F = ${dec((grams * v) / 1000)} ÷ ${dec(ms / 1000)} = ${dec(force)} N.`,
        1e-9,
      )
    },
    (c) => {
      const [m, v, t] = [c.int(50, 90), c.pick([10, 15, 20] as const), c.pick([0.05, 0.1, 0.2] as const)]
      const force = (m * v) / t
      return c.num(
        `Num choque, um passageiro de ${m} kg passa de ${v} m/s a 0 em ${dec(t)} s, segurado pelo cinto e pelo airbag. Qual é a força média sobre ele? (N)`,
        force,
        `F = Δp / Δt = ${m} × ${v} ÷ ${dec(t)} = ${thousands(Math.round(force))} N.`,
        1e-6,
      )
    },
    (c) => {
      const [m, v0, v1] = [c.pick([0.1, 0.2, 0.5] as const), c.int(5, 20), c.int(1, 15)]
      const change = m * (v0 + v1)
      return c.num(
        `Uma bola de ${dec(m)} kg bate numa parede a ${v0} m/s e volta para trás a ${v1} m/s. Qual é o módulo da variação da quantidade de movimento? (kg·m/s)`,
        change,
        `Com sinal: Δp = ${dec(m)} × (−${v1}) − ${dec(m)} × ${v0} = −${dec(change)}; o módulo é ${dec(change)} kg·m/s.`,
        1e-9,
      )
    },
    (c) => {
      const [peak, ms] = [c.int(2, 20) * 100, c.pick([4, 6, 8, 10, 20] as const)]
      const impulse = (peak * ms) / 2000
      return c.num(
        `No gráfico F(t) de um choque, a força sobe em linha reta de 0 a ${peak} N e volta a 0, num total de ${ms} ms. Qual é o impulso? (N·s)`,
        impulse,
        `Área do triângulo: ½ × ${dec(ms / 1000)} × ${peak} = ${dec(impulse)} N·s.`,
        1e-9,
      )
    },
    (c) => {
      const pick = c.pick(SOFTENERS)
      return c.ask(
        `Porque é que ${pick} protege contra lesões?`,
        'aumenta o tempo do choque, e a força média diminui',
        [
          'diminui a variação da quantidade de movimento',
          'aumenta a força para travar mais depressa',
          'diminui a massa do corpo',
        ],
        'Δp está fixado (o corpo tem de parar); F_m = Δp / Δt, logo mais tempo dá menos força.',
      )
    },
    (c) => {
      const k = c.pick([2, 4, 5, 10] as const)
      return c.ask(
        `No mesmo choque (a mesma Δp), o tempo de contacto fica ${k} vezes maior. A força média fica…`,
        `${k} vezes menor`,
        [`${k} vezes maior`, 'igual', `${k * k} vezes menor`],
        `F_m = Δp / Δt: com Δt × ${k}, F_m ÷ ${k}.`,
      )
    },
    (c) => {
      const [m, v, t] = [c.int(8, 15) * 100, c.pick([10, 15, 20, 25] as const), c.int(2, 8)]
      const force = (m * v) / t
      return c.num(
        `Um carro de ${m} kg a ${v} m/s trava com uma força constante de ${dec(force)} N. Quanto tempo leva a parar? (s)`,
        t,
        `Δt = Δp / F = ${thousands(m * v)} ÷ ${dec(force)} = ${t} s.`,
        1e-9,
      )
    },
  ],
})
