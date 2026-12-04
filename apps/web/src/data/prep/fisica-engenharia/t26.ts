import { dec } from '../kit'
import { vectorDiagram } from '../figures'
import { topic } from './topic'

// Topic 26: Newton's second law, F = m a, joined with the kinematics. Theme from OpenStax College Physics 2e
// (CC BY 4.0), section 4.3; written from scratch.

const CAR_ACCELERATIONS = [0.5, 1, 1.5, 2, 2.5, 3] as const

export default topic({
  id: 't26',
  intro: [
    'A 2.ª lei de Newton diz que a resultante das forças dá ao corpo uma aceleração no mesmo sentido, tanto maior quanto maior a força e tanto menor quanto maior a massa: F = m a, com F em newtons, m em kg e a em m/s² (1 N = 1 kg·m/s²).',
    'Usa-se sempre com a resultante: primeiro somam-se as forças (com sinal, ao longo de um eixo), depois divide-se pela massa. Para a mesma força, o dobro da massa dá metade da aceleração; para a mesma massa, o dobro da força dá o dobro da aceleração.',
    'Junta-se depois à cinemática: da força tira-se a, e com a e as equações do MRUV tiram-se velocidades, distâncias e tempos. Para parar um carro de massa m, que vai a v, em t segundos, é precisa uma força m v / t. Erro comum: pôr na fórmula uma só das forças em vez da resultante.',
  ],
  rule: 'F_R = m a (1 N = 1 kg·m/s²) · a tem o sentido da resultante · primeiro a resultante, depois a = F_R / m · m × 2 ⇒ a ÷ 2 · F × 2 ⇒ a × 2.',
  extra: [
    vectorDiagram(
      'Um caixote puxado com 60 N, com 20 N de atrito',
      'Um caixote com uma força F de 60 N para a direita e o atrito Fa de 20 N para a esquerda. A resultante é 40 N, para a direita.',
      [
        { x: 6, y: 0, label: 'F' },
        { x: -2, y: 0, label: 'Fa', tone: 'alt' },
      ],
      { block: true },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: 'Caixote de 10 kg, F = 60 N, atrito de 20 N: a = 40 ÷ 10 = 4 m/s²',
          note: 'O desenho acima.',
        },
        { text: 'm = 1200 kg e a = 2 m/s²: F = 2400 N', note: 'F = m a.' },
        { text: 'Parar 1000 kg a 20 m/s em 4 s: a = 5 m/s², F = 5000 N', note: 'Com a cinemática.' },
        { text: 'A mesma força em 2 kg e em 6 kg: a fica 3 vezes menor', note: 'Massa ao triplo.' },
        { text: 'F = m a com a força do motor?', note: 'Erro comum: é a resultante.' },
      ],
    },
  ],
  points: ['F_R = m a.', 'Primeiro a resultante.', 'a no sentido de F_R.', 'Juntar com o MRUV.'],
  quiz: [
    {
      prompt: 'Uma resultante de 20 N atua num corpo de 4 kg. Qual é a aceleração?',
      options: ['5 m/s²', '80 m/s²', '0,2 m/s²'],
      answer: 0,
    },
    {
      prompt: 'Com a mesma força, um corpo com o triplo da massa tem uma aceleração…',
      options: ['tripla', 'três vezes menor', 'igual'],
      answer: 1,
    },
    {
      prompt: 'Na fórmula F = m a, F é…',
      options: ['a maior das forças', 'a força do motor', 'a resultante das forças'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m, a] = [c.int(2, 20), c.int(1, 10)]
      return c.num(
        `Uma resultante de ${m * a} N atua num corpo de ${m} kg. Qual é a aceleração? (m/s²)`,
        a,
        `a = F / m = ${m * a} ÷ ${m} = ${a} m/s².`,
      )
    },
    (c) => {
      const [m, a] = [c.int(8, 15) * 100, c.pick(CAR_ACCELERATIONS)]
      return c.num(
        `Um carro de ${m} kg acelera a ${dec(a)} m/s². Qual é a resultante das forças sobre ele? (N)`,
        m * a,
        `F = m a = ${m} × ${dec(a)} = ${dec(m * a)} N.`,
        1e-9,
      )
    },
    (c) => {
      const [m, a, friction] = [c.int(2, 20), c.int(1, 5), c.int(5, 40)]
      return c.num(
        `Um caixote de ${m} kg é puxado com ${m * a + friction} N num chão onde o atrito vale ${friction} N. Qual é a aceleração? (m/s²)`,
        a,
        `F_R = ${m * a + friction} − ${friction} = ${m * a} N; a = ${m * a} ÷ ${m} = ${a} m/s².`,
      )
    },
    (c) => {
      const [m, a] = [c.int(2, 50), c.int(2, 10)]
      return c.num(
        `Uma resultante de ${m * a} N dá a um corpo uma aceleração de ${a} m/s². Qual é a massa? (kg)`,
        m,
        `m = F / a = ${m * a} ÷ ${a} = ${m} kg.`,
      )
    },
    (c) => {
      const [m, a, t] = [c.int(8, 15) * 100, c.int(2, 8), c.int(2, 6)]
      return c.num(
        `Um carro de ${m} kg vai a ${a * t} m/s e para em ${t} s, a travar de forma constante. Qual é o módulo da força de travagem? (N)`,
        m * a,
        `a = ${a * t} ÷ ${t} = ${a} m/s²; F = ${m} × ${a} = ${m * a} N.`,
      )
    },
    (c) => {
      const [k, mass] = [c.pick([2, 3, 4] as const), c.int(0, 1) === 1]
      const right = mass ? `${k} vezes menor` : `${k} vezes maior`
      return c.ask(
        mass
          ? `A mesma força é aplicada a um corpo com ${k} vezes mais massa. A aceleração fica…`
          : `No mesmo corpo, a resultante passa a ser ${k} vezes maior. A aceleração fica…`,
        right,
        [`${k} vezes maior`, `${k} vezes menor`, 'igual', `${k * k} vezes maior`],
        mass ? `a = F / m: com m × ${k}, a ÷ ${k}.` : `a = F / m: com F × ${k}, a × ${k}.`,
      )
    },
    (c) => {
      const [m, a, t] = [c.int(2, 20), c.int(1, 6), c.int(2, 10)]
      return c.num(
        `Uma resultante constante de ${m * a} N atua num corpo de ${m} kg, parado no início. Que velocidade tem ao fim de ${t} s? (m/s)`,
        a * t,
        `a = ${m * a} ÷ ${m} = ${a} m/s²; v = ${a} × ${t} = ${a * t} m/s.`,
      )
    },
    (c) => {
      const [m, a, t] = [c.int(2, 20), c.int(1, 4), c.int(2, 10)]
      const d = (a * t * t) / 2
      return c.num(
        `Um corpo de ${m} kg, parado no início, é empurrado com uma resultante de ${m * a} N durante ${t} s. Que distância anda? (m)`,
        d,
        `a = ${a} m/s²; d = ½ × ${a} × ${t}² = ${dec(d)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [m, a, back] = [c.int(2, 10), c.int(1, 5) * c.pick([1, -1] as const), c.int(60, 100)]
      const forward = back + m * a
      return c.num(
        `Num corpo de ${m} kg atuam ${forward} N para a direita e ${back} N para a esquerda. Qual é a aceleração? (m/s², positiva para a direita)`,
        a,
        `F_R = ${forward} − ${back} = ${dec(m * a)} N; a = ${dec(m * a)} ÷ ${m} = ${dec(a)} m/s².`,
      )
    },
  ],
})
