import { dec } from '../kit'
import { topic } from './topic'

// Topic 14: free fall (g = 10 m/s²). Theme from OpenStax College Physics 2e (CC BY 4.0), section 2.7; written from
// scratch.

export default topic({
  id: 't14',
  intro: [
    'Sem resistência do ar, todos os corpos caem com a mesma aceleração, a da gravidade, g ≈ 9,8 m/s² (nos exercícios, g = 10 m/s²). Uma pedra e uma pena caem juntas no vácuo: a massa não conta. A queda livre é um MRUV com v₀ = 0 e a = g, para baixo.',
    'Medindo a altura caída h para baixo a partir do ponto de largada: v = g t, h = ½ g t² = 5t², e sem o tempo, v² = 2 g h. Em segundos sucessivos o corpo cai 5 m, 15 m, 25 m, …, distâncias na razão 1 : 3 : 5 : 7.',
    'Para saber quanto tempo demora a cair uma altura h: t = √(2h/g). Erro comum: achar que um corpo duas vezes mais pesado cai em metade do tempo; sem ar, cai no mesmo tempo.',
  ],
  rule: 'a = g = 10 m/s² (para baixo) · v = g t · h = ½ g t² = 5t² · v² = 2 g h · t = √(2h/g) · a massa não conta (sem ar).',
  extra: [
    {
      type: 'table',
      caption: 'Uma pedra largada do repouso (g = 10 m/s²)',
      head: ['t (s)', '1', '2', '3', '4'],
      rows: [
        ['v (m/s)', '10', '20', '30', '40'],
        ['h caída (m)', '5', '20', '45', '80'],
        ['nesse segundo (m)', '5', '15', '25', '35'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Ao fim de 3 s: v = 30 m/s e h = 45 m', note: 'v = 10t, h = 5t².' },
        { text: 'Cair 80 m: 80 = 5t², t = 4 s', note: 't = √(2h/g).' },
        { text: 'Cair 20 m: v = √(2 × 10 × 20) = 20 m/s', note: 'Sem o tempo.' },
        { text: 'No 3.º segundo cai 45 − 20 = 25 m', note: '5 × (2 × 3 − 1).' },
        { text: 'O mais pesado chega primeiro?', note: 'Erro comum: sem ar, chegam ao mesmo tempo.' },
      ],
    },
  ],
  points: ['g = 10 m/s², para baixo.', 'v = 10t, h = 5t².', 'v² = 2gh.', 'A massa não conta.'],
  quiz: [
    {
      prompt: 'Uma pedra largada cai durante 2 s. Que distância cai? (g = 10 m/s²)',
      options: ['20 m', '10 m', '40 m'],
      answer: 0,
    },
    {
      prompt: 'No vácuo, uma bola de ferro e uma pena largadas juntas…',
      options: ['a bola chega primeiro', 'chegam ao mesmo tempo', 'a pena chega primeiro'],
      answer: 1,
    },
    {
      prompt: 'Com que velocidade vai uma pedra ao fim de 4 s de queda?',
      options: ['4 m/s', '80 m/s', '40 m/s'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const t = c.int(1, 9)
      return c.num(
        `Uma pedra é largada do repouso. Com que velocidade vai ao fim de ${t} s? (g = 10 m/s², m/s)`,
        10 * t,
        `v = g t = 10 × ${t} = ${10 * t} m/s.`,
      )
    },
    (c) => {
      const t = c.int(1, 8)
      return c.num(
        `Uma chave cai do repouso durante ${t} s. Que distância cai? (g = 10 m/s², m)`,
        5 * t * t,
        `h = ½ × 10 × ${t}² = 5 × ${t * t} = ${5 * t * t} m.`,
      )
    },
    (c) => {
      const t = c.int(1, 8)
      return c.num(
        `Um vaso cai do repouso de uma altura de ${5 * t * t} m. Quanto tempo leva a chegar ao chão? (g = 10 m/s², s)`,
        t,
        `${5 * t * t} = 5t² ⇔ t² = ${t * t} ⇔ t = ${t} s.`,
      )
    },
    (c) => {
      const v = c.int(2, 8) * 5
      const h = (v * v) / 20
      return c.num(
        `Um objeto cai do repouso de ${dec(h)} m de altura. Com que velocidade chega ao chão? (g = 10 m/s², m/s)`,
        v,
        `v² = 2 × 10 × ${dec(h)} = ${v * v}, logo v = ${v} m/s.`,
      )
    },
    (c) => {
      const n = c.int(1, 8)
      return c.num(
        `Uma pedra cai do repouso. Quantos metros cai durante o ${n}.º segundo (entre t = ${n - 1} s e t = ${n} s)? (g = 10 m/s²)`,
        5 * (2 * n - 1),
        `h(${n}) − h(${n - 1}) = ${5 * n * n} − ${5 * (n - 1) * (n - 1)} = ${5 * (2 * n - 1)} m.`,
      )
    },
    (c) => {
      const [heavy, light] = [c.int(2, 20), c.int(1, 9) * 10]
      return c.ask(
        `No vácuo, largam-se juntos da mesma altura um haltere de ${heavy} kg e uma folha de ${light} g. Qual chega primeiro ao chão?`,
        'chegam ao mesmo tempo',
        ['o haltere', 'a folha', 'depende da altura'],
        'Sem ar, todos os corpos caem com a mesma aceleração g, seja qual for a massa.',
      )
    },
    (c) => {
      const v = c.int(2, 9) * 5
      const h = (v * v) / 10
      return c.num(
        `Um objeto é largado de ${dec(h)} m de altura. Com que velocidade passa a meio da altura? (g = 10 m/s², m/s)`,
        v,
        `A meio caiu ${dec(h / 2)} m: v² = 2 × 10 × ${dec(h / 2)} = ${v * v}, v = ${v} m/s.`,
      )
    },
    (c) => {
      const n = c.int(3, 5)
      const parts = Array.from({ length: n }, (_, at) => 2 * at + 1)
      return c.ask(
        `Em queda livre a partir do repouso, as distâncias caídas nos ${n} primeiros segundos estão na razão…`,
        parts.join(' : '),
        [
          parts.map((_, at) => at + 1).join(' : '),
          parts.map((_, at) => (at + 1) ** 2).join(' : '),
          parts.map(() => 1).join(' : '),
        ],
        `Em cada segundo cai 5(2n − 1) m: 5, 15, 25, …, na razão ${parts.join(' : ')}.`,
      )
    },
    (c) => {
      const t = c.int(1, 8)
      return c.num(
        `Uma pedra cai do repouso durante ${t} s. Qual é a velocidade média da queda? (g = 10 m/s², m/s)`,
        5 * t,
        `h = 5 × ${t}² = ${5 * t * t} m; vₘ = ${5 * t * t} ÷ ${t} = ${5 * t} m/s (metade da velocidade final, ${10 * t} m/s).`,
      )
    },
  ],
})
