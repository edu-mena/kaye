import { dec } from '../kit'
import { vectorDiagram } from '../figures'
import { topic } from './topic'

// Topic 29: the normal force and the apparent weight in a lift. Theme from OpenStax College Physics 2e (CC BY 4.0),
// sections 4.5 and 4.6; written from scratch.

const LIFTS = [
  { motion: 'a arrancar para cima', reading: 'maior do que o peso' },
  { motion: 'a travar enquanto desce', reading: 'maior do que o peso' },
  { motion: 'a subir com velocidade constante', reading: 'igual ao peso' },
  { motion: 'parado num andar', reading: 'igual ao peso' },
  { motion: 'a arrancar para baixo', reading: 'menor do que o peso' },
  { motion: 'a travar enquanto sobe', reading: 'menor do que o peso' },
] as const

const READINGS = ['maior do que o peso', 'igual ao peso', 'menor do que o peso']

export default topic({
  id: 't29',
  intro: [
    'A reação normal N é a força que uma superfície faz sobre um corpo apoiado nela, perpendicular à superfície. Não tem valor fixo: vale o que for preciso para o corpo não a atravessar. Num chão horizontal, sem outras forças verticais e sem aceleração vertical, N = m g.',
    'Se o corpo for empurrado para baixo com uma força F, N = m g + F; se for puxado para cima com F (menor do que o peso), N = m g − F. Uma balança de casa mede N: mostra o "peso aparente".',
    'Num elevador com aceleração a para cima (a arrancar para subir ou a travar a descer), N − m g = m a, logo N = m(g + a): sentimo-nos mais pesados. Com a para baixo, N = m(g − a): mais leves; em queda livre, N = 0. A velocidade constante, N = m g. Erro comum: achar que a subir a balança marca sempre mais; só enquanto o elevador acelera para cima.',
  ],
  rule: 'N perpendicular à superfície · chão horizontal: N = m g (± a força vertical extra) · elevador com a para cima: N = m(g + a) · com a para baixo: N = m(g − a) · velocidade constante: N = m g · queda livre: N = 0.',
  extra: [
    vectorDiagram(
      'Uma pessoa de 50 kg num elevador a acelerar para cima a 2 m/s²',
      'Um bloco com a reação normal N, de 600 N, para cima, e o peso P, de 500 N, para baixo; a seta de N é maior. Ao lado, a tracejado, a aceleração a, para cima.',
      [
        { x: 0, y: 6, label: 'N', tone: 'ink' },
        { x: 0, y: -5, label: 'P', tone: 'alt' },
        { x: 0, y: 2, label: 'a', from: [3, 0], dashed: true },
      ],
      { block: true },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'm = 50 kg, elevador parado: N = 500 N', note: 'N = m g.' },
        { text: 'A arrancar para cima com a = 2 m/s²: N = 50 × 12 = 600 N', note: 'Mais pesado.' },
        { text: 'A travar a descer com a = 2 m/s²: também 600 N', note: 'A aceleração aponta para cima.' },
        { text: 'A arrancar para baixo com a = 2 m/s²: N = 50 × 8 = 400 N', note: 'Mais leve.' },
        {
          text: 'A subir, a balança marca sempre mais?',
          note: 'Erro comum: a velocidade constante marca m g.',
        },
      ],
    },
  ],
  points: [
    'N é perpendicular à superfície.',
    'Sem mais nada na vertical: N = m g.',
    'a para cima: m(g + a).',
    'a para baixo: m(g − a).',
  ],
  quiz: [
    {
      prompt:
        'Uma pessoa de 70 kg sobe num elevador a velocidade constante. Quanto marca a balança, em newtons?',
      options: ['700 N', 'mais de 700 N', 'menos de 700 N'],
      answer: 0,
    },
    {
      prompt: 'Num elevador que arranca para baixo, a reação normal é…',
      options: ['maior do que o peso', 'menor do que o peso', 'igual ao peso'],
      answer: 1,
    },
    {
      prompt: 'Em queda livre, a reação normal de uma balança sobre a pessoa é…',
      options: ['igual ao peso', 'o dobro do peso', 'nula'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const m = c.int(2, 80)
      return c.num(
        `Uma caixa de ${m} kg está pousada num chão horizontal. Qual é a reação normal? (g = 10 m/s², N)`,
        10 * m,
        `Nada mais na vertical e sem aceleração: N = m g = ${10 * m} N.`,
      )
    },
    (c) => {
      const [m, push] = [c.int(2, 40), c.int(5, 100)]
      return c.num(
        `Uma caixa de ${m} kg num chão horizontal é empurrada para baixo com ${push} N. Qual é a reação normal? (g = 10 m/s², N)`,
        10 * m + push,
        `O chão segura o peso e o empurrão: N = ${10 * m} + ${push} = ${10 * m + push} N.`,
      )
    },
    (c) => {
      const m = c.int(5, 40)
      const pull = c.int(1, 10 * m - 1)
      return c.num(
        `Uma mala de ${m} kg está no chão e alguém a puxa para cima com ${pull} N, sem a levantar. Qual é a reação normal? (g = 10 m/s², N)`,
        10 * m - pull,
        `N + ${pull} = ${10 * m} ⇔ N = ${10 * m - pull} N.`,
      )
    },
    (c) => {
      const [m, a] = [c.int(40, 100), c.int(1, 4)]
      return c.num(
        `Uma pessoa de ${m} kg está num elevador que arranca para cima com aceleração de ${a} m/s². Com que força o chão do elevador a empurra? (g = 10 m/s², N)`,
        m * (10 + a),
        `N − m g = m a ⇔ N = ${m} × (10 + ${a}) = ${m * (10 + a)} N.`,
      )
    },
    (c) => {
      const [m, a] = [c.int(40, 100), c.int(1, 4)]
      return c.num(
        `Uma pessoa de ${m} kg está num elevador que arranca para baixo com aceleração de ${a} m/s². Com que força o chão do elevador a empurra? (g = 10 m/s², N)`,
        m * (10 - a),
        `m g − N = m a ⇔ N = ${m} × (10 − ${a}) = ${m * (10 - a)} N.`,
      )
    },
    (c) => {
      const pick = c.pick(LIFTS)
      return c.ask(
        `Uma pessoa está em cima de uma balança, num elevador ${pick.motion}. A balança marca uma força…`,
        pick.reading,
        READINGS,
        pick.reading === 'igual ao peso'
          ? 'Sem aceleração, N = m g.'
          : pick.reading === 'maior do que o peso'
            ? 'A aceleração aponta para cima: N = m(g + a).'
            : 'A aceleração aponta para baixo: N = m(g − a).',
      )
    },
    (c) => {
      const [m, a] = [c.int(40, 100), c.int(1, 5)]
      return c.num(
        `Num elevador, a balança de uma pessoa de ${m} kg marca ${m * (10 + a)} N. Qual é o módulo da aceleração do elevador? (g = 10 m/s², m/s²)`,
        a,
        `N > m g, a aceleração aponta para cima: ${m * (10 + a)} − ${10 * m} = ${m} a ⇔ a = ${a} m/s².`,
      )
    },
    (c) => {
      const [m, a] = [c.int(40, 100), c.int(1, 4)]
      return c.num(
        `Uma balança de casa mostra "kg" (divide a força por 10). Uma pessoa de ${m} kg sobe nela num elevador que arranca para cima a ${a} m/s². Que valor mostra a balança? ("kg")`,
        (m * (10 + a)) / 10,
        `N = ${m} × ${10 + a} = ${m * (10 + a)} N; a balança mostra ${m * (10 + a)} ÷ 10 = ${dec((m * (10 + a)) / 10)}.`,
        1e-9,
      )
    },
    (c) => {
      const m = c.int(40, 100)
      return c.num(
        `Num ensaio de segurança, o elevador de uma pessoa de ${m} kg cai em queda livre durante um instante. Quanto marca a balança nesse instante? (N)`,
        0,
        `A aceleração é g para baixo: N = ${m} × (10 − 10) = 0 N. É a "ausência de peso".`,
      )
    },
  ],
})
