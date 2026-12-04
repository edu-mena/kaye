import { dec } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 23: centripetal acceleration and the force that provides it. Theme from OpenStax College Physics 2e
// (CC BY 4.0), sections 6.2 and 6.3; written from scratch.

const RADII = [2, 4, 5, 8, 10, 20, 25, 40, 50, 100] as const
const ARMS = [0.1, 0.2, 0.25, 0.4, 0.5, 2] as const

const CASES = [
  { thing: 'um carro a fazer uma curva numa estrada plana', force: 'o atrito entre os pneus e a estrada' },
  { thing: 'uma pedra a rodar presa a um fio, num plano horizontal', force: 'a tensão do fio' },
  { thing: 'a Lua à volta da Terra', force: 'a atração gravítica da Terra' },
  {
    thing: 'um eletrão à volta do núcleo, no modelo clássico do átomo',
    force: 'a atração elétrica do núcleo',
  },
] as const

export default topic({
  id: 't23',
  intro: [
    'No MCU a aceleração aponta sempre para o centro da circunferência: é a aceleração centrípeta, de módulo a_c = v²/r = ω² r. É ela que vai rodando a direção da velocidade, sem mudar a rapidez.',
    'Para haver essa aceleração tem de haver uma força resultante para o centro, a força centrípeta, F_c = m v²/r. Num carro numa curva plana é o atrito dos pneus; numa pedra a rodar presa a um fio, a tensão; num satélite, o peso. Não é uma força nova: é o nome do papel que essas forças fazem.',
    'Duplicar a velocidade numa curva com o mesmo raio quadruplica a aceleração (e a força) necessária; é por isso que as curvas apertadas se fazem devagar. Erro comum: desenhar uma "força centrífuga" para fora; visto de fora, só há a resultante para o centro.',
  ],
  rule: 'a_c = v²/r = ω² r, para o centro · F_c = m v²/r (a resultante para o centro: atrito, tensão, peso…) · v × 2 ⇒ a_c × 4 · r × 2 com o mesmo v ⇒ a_c ÷ 2.',
  extra: [
    {
      type: 'diagram',
      caption: 'Velocidade e aceleração centrípeta',
      alt: 'Uma circunferência. Num ponto à direita, a velocidade v é tangente, para cima, e a aceleração centrípeta ac aponta para o centro, para a esquerda. No ponto de baixo, v aponta para a direita e ac para cima, para o centro.',
      width: 250,
      height: 220,
      shapes: [
        { kind: 'circle', at: [115, 105], r: 75, tone: 'faint' },
        { kind: 'circle', at: [115, 105], r: 3, filled: true },
        { kind: 'circle', at: [190, 105], r: 5, filled: true },
        { kind: 'line', from: [190, 105], to: [190, 45], arrow: true, tone: 'accent' },
        { kind: 'text', at: [204, 54], text: 'v', tone: 'accent' },
        { kind: 'line', from: [190, 105], to: [145, 105], arrow: true, tone: 'alt' },
        { kind: 'text', at: [160, 122], text: 'ac', tone: 'alt' },
        { kind: 'circle', at: [115, 180], r: 5, filled: true },
        { kind: 'line', from: [115, 180], to: [175, 180], arrow: true, tone: 'accent' },
        { kind: 'text', at: [184, 196], text: 'v', tone: 'accent' },
        { kind: 'line', from: [115, 180], to: [115, 135], arrow: true, tone: 'alt' },
        { kind: 'text', at: [100, 152], text: 'ac', tone: 'alt' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'v = 10 m/s numa curva de 50 m de raio: a_c = 100 ÷ 50 = 2 m/s²', note: 'v²/r.' },
        { text: 'Um carro de 1000 kg nessa curva: F_c = 1000 × 2 = 2000 N', note: 'Dada pelo atrito.' },
        { text: 'ω = 4 rad/s e r = 0,5 m: a_c = 16 × 0,5 = 8 m/s²', note: 'ω² r.' },
        { text: 'A 20 m/s na mesma curva: a_c = 400 ÷ 50 = 8 m/s²', note: 'v duplica, a_c quadruplica.' },
        { text: 'Há uma força a empurrar para fora?', note: 'Erro comum: a resultante aponta para dentro.' },
      ],
    },
  ],
  points: ['a_c aponta para o centro.', 'a_c = v²/r = ω² r.', 'F_c = m v²/r.', 'v × 2 ⇒ a_c × 4.'],
  quiz: [
    {
      prompt: 'No movimento circular uniforme, a aceleração aponta…',
      options: ['para o centro', 'no sentido da velocidade', 'para fora'],
      answer: 0,
    },
    {
      prompt: 'v = 6 m/s numa circunferência de 3 m de raio. Qual é a aceleração centrípeta?',
      options: ['2 m/s²', '12 m/s²', '18 m/s²'],
      answer: 1,
    },
    {
      prompt: 'Num carro a fazer uma curva numa estrada plana, a força centrípeta é dada…',
      options: ['pelo motor', 'pelo peso', 'pelo atrito dos pneus'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [v, r] = [c.int(2, 30), c.pick(RADII)]
      return c.num(
        `Um ciclista anda a ${v} m/s numa pista circular com ${r} m de raio. Qual é a aceleração centrípeta? (m/s²)`,
        (v * v) / r,
        `a_c = v²/r = ${v * v} ÷ ${r} = ${dec((v * v) / r)} m/s².`,
        1e-9,
      )
    },
    (c) => {
      const [omega, r] = [c.int(1, 10), c.pick(ARMS)]
      return c.num(
        `Um ponto a ${dec(r)} m do eixo gira a ${omega} rad/s. Qual é a aceleração centrípeta? (m/s²)`,
        omega * omega * r,
        `a_c = ω² r = ${omega * omega} × ${dec(r)} = ${dec(omega * omega * r)} m/s².`,
        1e-9,
      )
    },
    (c) => {
      const [m, v, r] = [
        c.int(8, 15) * 100,
        c.pick([10, 15, 20, 25] as const),
        c.pick([25, 50, 100, 125, 200] as const),
      ]
      const force = (m * v * v) / r
      return c.num(
        `Um carro de ${m} kg faz uma curva com ${r} m de raio a ${v} m/s. Que força de atrito lateral é precisa? (N)`,
        force,
        `F_c = m v²/r = ${m} × ${v * v} ÷ ${r} = ${dec(force)} N.`,
        1e-9,
      )
    },
    (c) => {
      const [k, speed] = [c.pick([2, 3] as const), c.int(0, 1) === 1]
      const right = speed ? `${k * k} vezes maior` : `${k} vezes menor`
      return c.ask(
        speed
          ? `Na mesma curva, um carro passa a ir ${k} vezes mais depressa. A aceleração centrípeta fica…`
          : `À mesma velocidade, um carro faz uma curva com raio ${k} vezes maior. A aceleração centrípeta fica…`,
        right,
        [`${k} vezes maior`, `${k * k} vezes maior`, `${k} vezes menor`, `${k * k} vezes menor`],
        speed
          ? `a_c = v²/r: v entra ao quadrado, ${k}² = ${k * k}.`
          : `a_c = v²/r: com r ${k} vezes maior, a_c fica ${k} vezes menor.`,
      )
    },
    (c) => {
      const [v, a] = [c.int(5, 25), c.pick([2, 4, 5] as const)]
      return c.num(
        `Numa curva com ${dec((v * v) / a)} m de raio, os pneus aguentam uma aceleração centrípeta de ${a} m/s². Qual é a maior velocidade possível na curva? (m/s)`,
        v,
        `a = v²/r ⇔ v² = ${a} × ${dec((v * v) / a)} = ${v * v} ⇔ v = ${v} m/s.`,
      )
    },
    (c) => {
      const [m, v, r] = [c.pick([0.1, 0.2, 0.5, 1] as const), c.int(2, 10), c.pick([0.5, 1, 2] as const)]
      const tension = (m * v * v) / r
      return c.num(
        `Uma pedra de ${dec(m)} kg roda num plano horizontal presa a um fio de ${dec(r)} m, a ${v} m/s. Qual é a tensão do fio? (N, despreza o peso)`,
        tension,
        `A tensão faz de força centrípeta: T = m v²/r = ${dec(m)} × ${v * v} ÷ ${dec(r)} = ${dec(tension)} N.`,
        1e-9,
      )
    },
    (c) => {
      const pick = c.pick(CASES)
      return c.ask(
        `Para ${pick.thing}, que força faz o papel de força centrípeta?`,
        pick.force,
        CASES.map((other) => other.force),
        `A resultante para o centro, neste caso, é ${pick.force}.`,
      )
    },
    (c) => {
      const [r, period] = [c.int(1, 10), c.pick([1, 2, 4, 5] as const)]
      const answer = tenth((4 * Math.PI * Math.PI * r) / (period * period))
      return c.num(
        `Um corpo dá uma volta em ${period} s numa circunferência com ${r} m de raio. Qual é a aceleração centrípeta? (m/s², arredonda às décimas)`,
        answer,
        `ω = 2π/${period}; a_c = ω² r = 4π² × ${r} ÷ ${period * period} ≈ ${dec(answer)} m/s².`,
        0.051,
      )
    },
    (c) => {
      const [v, a] = [c.int(2, 30), c.pick([2, 4, 5, 8, 10] as const)]
      return c.num(
        `Um corpo anda a ${v} m/s em movimento circular uniforme, com aceleração centrípeta de ${a} m/s². Qual é o raio da trajetória? (m)`,
        (v * v) / a,
        `r = v²/a_c = ${v * v} ÷ ${a} = ${dec((v * v) / a)} m.`,
        1e-9,
      )
    },
  ],
})
