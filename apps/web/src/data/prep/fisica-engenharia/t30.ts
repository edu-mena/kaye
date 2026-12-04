import { dec } from '../kit'
import { vectorDiagram } from '../figures'
import { topic } from './topic'

// Topic 30: static and kinetic friction. Theme from OpenStax College Physics 2e (CC BY 4.0), section 5.1; written
// from scratch.

const MU = [0.1, 0.2, 0.25, 0.3, 0.4, 0.5] as const
const TYRES = [0.25, 0.4, 0.5, 0.8] as const

export default topic({
  id: 't30',
  intro: [
    'O atrito é a força que uma superfície faz ao longo do contacto, contra o escorregamento. Enquanto o corpo não escorrega, o atrito estático vale o que for preciso para o segurar, até um máximo: f_e ≤ μ_e N. Quando escorrega, o atrito cinético é constante: f_c = μ_c N, com μ_c em geral menor do que μ_e.',
    'Os coeficientes μ não têm unidades e dependem dos dois materiais: borracha em asfalto seco, cerca de 0,7 a 1; em asfalto molhado, cerca de 0,5; madeira em madeira, cerca de 0,3; gelo, cerca de 0,05. Num chão horizontal, sem outras forças verticais, N = m g e f = μ m g.',
    'Um corpo que só tem o atrito a travá-lo tem a = μ_c g, e a distância de travagem a partir de v é v² / (2 μ_c g). Erro comum: usar f = μ N com o corpo parado e uma força pequena aplicada; aí o atrito é só igual à força aplicada.',
  ],
  rule: 'Estático: f_e ≤ μ_e N (vale o preciso) · cinético: f_c = μ_c N · chão horizontal: N = m g · só o atrito a travar: a = μ_c g e d = v² / (2 μ_c g).',
  extra: [
    vectorDiagram(
      'Um caixote puxado num chão com atrito',
      'Um caixote com quatro forças: F para a direita, o atrito fa para a esquerda (mais pequeno), a reação normal N para cima e o peso P para baixo, iguais entre si.',
      [
        { x: 5, y: 0, label: 'F' },
        { x: -3, y: 0, label: 'fa', tone: 'alt' },
        { x: 0, y: 4, label: 'N', tone: 'ink' },
        { x: 0, y: -4, label: 'P', tone: 'ink' },
      ],
      { block: true },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Caixote de 20 kg, μ_c = 0,3: f_c = 0,3 × 200 = 60 N', note: 'μ m g.' },
        { text: 'Puxado com 100 N: a = (100 − 60) ÷ 20 = 2 m/s²', note: 'A resultante.' },
        { text: 'Com μ_e = 0,4, só arranca com mais de 80 N', note: 'O máximo do estático.' },
        { text: 'Carro a 20 m/s, μ = 0,8: trava em 400 ÷ 16 = 25 m', note: 'v² / (2 μ g).' },
        {
          text: 'Parado e puxado com 30 N, o atrito vale μ_e N?',
          note: 'Erro comum: vale 30 N, o necessário.',
        },
      ],
    },
  ],
  points: ['Estático: até μ_e N.', 'Cinético: μ_c N.', 'No chão: N = m g.', 'Só atrito: a = μ g.'],
  quiz: [
    {
      prompt: 'Um caixote de 10 kg escorrega num chão com μ_c = 0,2. Qual é o atrito? (g = 10 m/s²)',
      options: ['20 N', '2 N', '50 N'],
      answer: 0,
    },
    {
      prompt: 'Um caixote parado, que só arranca com mais de 80 N, é empurrado com 30 N. Qual é o atrito?',
      options: ['80 N', '30 N', '50 N'],
      answer: 1,
    },
    {
      prompt: 'Em geral, comparado com o coeficiente de atrito cinético, o estático é…',
      options: ['menor', 'igual', 'maior'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [mu, m] = [c.pick(MU), c.int(2, 50)]
      return c.num(
        `Uma caixa de ${m} kg escorrega num chão horizontal com μ_c = ${dec(mu)}. Qual é o atrito cinético? (g = 10 m/s², N)`,
        mu * m * 10,
        `f_c = μ_c m g = ${dec(mu)} × ${m} × 10 = ${dec(mu * m * 10)} N.`,
        1e-9,
      )
    },
    (c) => {
      const [mu, m] = [c.pick(MU), c.int(10, 120)]
      return c.num(
        `Um armário de ${m} kg está parado num chão com μ_e = ${dec(mu)}. Que força horizontal mínima o põe a mexer? (g = 10 m/s², N)`,
        mu * m * 10,
        `Tem de vencer o atrito estático máximo: μ_e m g = ${dec(mu)} × ${m * 10} = ${dec(mu * m * 10)} N.`,
        1e-9,
      )
    },
    (c) => {
      const [mu, m, a] = [c.pick(MU), c.int(2, 20), c.int(1, 5)]
      const friction = mu * m * 10
      return c.num(
        `Um caixote de ${m} kg é puxado na horizontal com ${dec(m * a + friction)} N, num chão com μ_c = ${dec(mu)}. Qual é a aceleração? (g = 10 m/s², m/s²)`,
        a,
        `f_c = ${dec(mu)} × ${m * 10} = ${dec(friction)} N; a = (${dec(m * a + friction)} − ${dec(friction)}) ÷ ${m} = ${a} m/s².`,
        1e-9,
      )
    },
    (c) => {
      const [mu, m] = [c.pick(MU), c.int(10, 50)]
      const limit = mu * m * 10
      const push = c.int(1, Math.floor(limit) - 1)
      return c.num(
        `Uma caixa de ${m} kg está parada num chão com μ_e = ${dec(mu)} e alguém a empurra na horizontal com ${push} N, sem a mexer. Quanto vale o atrito? (g = 10 m/s², N)`,
        push,
        `O máximo seria ${dec(limit)} N, mas o atrito estático só vale o preciso para a segurar: ${push} N.`,
      )
    },
    (c) => {
      const mu = c.pick(TYRES)
      return c.num(
        `Um carro trava com as rodas a deslizar, num piso com μ_c = ${dec(mu)}. Qual é o módulo da aceleração? (g = 10 m/s², m/s²)`,
        mu * 10,
        `Só o atrito trava: μ m g = m a ⇔ a = μ g = ${dec(mu)} × 10 = ${dec(mu * 10)} m/s².`,
        1e-9,
      )
    },
    (c) => {
      const [v, mu] = [c.int(5, 30), c.pick(TYRES)]
      const d = (v * v) / (20 * mu)
      return c.num(
        `Um carro a ${v} m/s trava com as rodas a deslizar, num piso com μ_c = ${dec(mu)}. Que distância percorre até parar? (g = 10 m/s², m)`,
        d,
        `a = ${dec(mu * 10)} m/s²; d = v² / (2a) = ${v * v} ÷ ${dec(mu * 20)} = ${dec(d)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [mu, m] = [c.pick(MU), c.int(5, 50)]
      return c.num(
        `Para empurrar um caixote de ${m} kg a velocidade constante num chão horizontal, é preciso fazer ${dec(mu * m * 10)} N. Qual é o coeficiente de atrito cinético? (g = 10 m/s²)`,
        mu,
        `Velocidade constante: F = f_c = μ m g ⇔ μ = ${dec(mu * m * 10)} ÷ ${m * 10} = ${dec(mu)}.`,
        1e-9,
      )
    },
    (c) => {
      const [mu, m] = [c.pick(MU), c.int(10, 50)]
      const limit = mu * m * 10
      const moves = c.int(0, 1) === 1
      const push = moves ? limit + c.int(1, 20) : limit - c.int(1, Math.floor(limit) - 1)
      return c.ask(
        `Uma caixa de ${m} kg, parada num chão com μ_e = ${dec(mu)}, é empurrada na horizontal com ${dec(push)} N. O que acontece? (g = 10 m/s²)`,
        moves ? 'começa a mexer-se' : 'fica parada',
        [moves ? 'fica parada' : 'começa a mexer-se', 'depende da velocidade que já tinha'],
        `O atrito estático aguenta até ${dec(mu)} × ${m * 10} = ${dec(limit)} N: ${moves ? 'a força passa esse valor' : 'a força não chega lá'}.`,
      )
    },
    (c) => {
      const k = c.pick([2, 3] as const)
      return c.ask(
        `Num chão horizontal, a massa de um caixote que escorrega passa a ser ${k} vezes maior (o mesmo chão). O atrito cinético fica…`,
        `${k} vezes maior`,
        ['igual', `${k} vezes menor`, `${k * k} vezes maior`],
        `f_c = μ_c m g: proporcional à massa, fica ${k} vezes maior.`,
      )
    },
  ],
})
