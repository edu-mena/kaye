import { dec } from '../kit'
import { graphDiagram } from '../figures'
import { topic } from './topic'

// Topic 38: springs: Hooke's law and the elastic potential energy. Theme from OpenStax College Physics 2e
// (CC BY 4.0), sections 7.4 and 16.1; written from scratch.

const STIFF = [100, 200, 250, 400, 500] as const
const SHORT = [0.1, 0.2, 0.5] as const
const LOADS = [0.1, 0.2, 0.5, 1] as const

export default topic({
  id: 't38',
  intro: [
    'Uma mola esticada ou comprimida de x faz uma força para voltar ao comprimento natural: a lei de Hooke, F = k x (em módulo), com k, a constante elástica, em N/m. Uma mola com k grande é dura; com k pequeno, é macia.',
    'A energia guardada numa mola deformada é a energia potencial elástica, E_el = ½ k x². Como a força cresce com x, o trabalho para a deformar é a área do triângulo no gráfico F(x): ½ × x × k x.',
    'Com molas e sem atrito, a energia mecânica passa a incluir a elástica e conserva-se: uma mola comprimida de x lança um bloco com ½ m v² = ½ k x². Erro comum: usar como x o comprimento da mola; x é quanto ela estica ou encolhe em relação ao comprimento natural.',
  ],
  rule: 'Hooke: F = k x (k em N/m) · E_el = ½ k x² · x é a deformação, não o comprimento · sem atrito: ½ k x² = ½ m v².',
  extra: [
    graphDiagram(
      'Gráfico F(x) de uma mola com k = 200 N/m',
      'Gráfico da força em função da deformação: uma reta que parte da origem e chega a 40 N quando x = 20 cm (0,2 m). A área do triângulo por baixo, ½ × 0,2 × 40 = 4 J, é a energia elástica.',
      ['x (cm)', 'F (N)'],
      [
        {
          points: [
            [0, 0],
            [20, 40],
          ],
        },
      ],
      { t: [20], value: [40] },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'k = 200 N/m esticada 0,1 m: F = 200 × 0,1 = 20 N', note: 'F = k x.' },
        { text: 'Esticada 0,2 m: E_el = ½ × 200 × 0,04 = 4 J', note: 'A área do triângulo.' },
        { text: 'Um peso de 30 N estica uma mola 0,15 m: k = 200 N/m', note: 'k = F / x.' },
        { text: 'Comprimida 0,2 m, lança 2 kg: ½ × 2 × v² = 4 J, v = 2 m/s', note: '½ k x² = ½ m v².' },
        { text: 'Uma mola com 30 cm tem x = 30 cm?', note: 'Erro comum: x é só a deformação.' },
      ],
    },
  ],
  points: ['F = k x.', 'E_el = ½ k x².', 'x é a deformação.', '½ k x² = ½ m v².'],
  quiz: [
    {
      prompt: 'Uma mola com k = 100 N/m é esticada 0,3 m. Que força faz?',
      options: ['30 N', '300 N', '0,3 N'],
      answer: 0,
    },
    {
      prompt: 'Se a deformação de uma mola duplicar, a energia elástica fica…',
      options: ['2 vezes maior', '4 vezes maior', 'igual'],
      answer: 1,
    },
    {
      prompt: 'Uma mola de 10 cm passa a medir 14 cm. Qual é a deformação x?',
      options: ['14 cm', '10 cm', '4 cm'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [k, cm] = [c.int(5, 50) * 10, c.int(1, 30)]
      return c.num(
        `Uma mola com k = ${k} N/m é esticada ${cm} cm. Que força faz? (N)`,
        (k * cm) / 100,
        `x = ${dec(cm / 100)} m; F = k x = ${k} × ${dec(cm / 100)} = ${dec((k * cm) / 100)} N.`,
        1e-9,
      )
    },
    (c) => {
      const [k, cm] = [c.pick(STIFF), c.int(1, 20)]
      const m = (k * cm) / 1000
      return c.num(
        `Pendura-se um corpo de ${dec(m)} kg numa mola, que estica ${cm} cm até ficar parada. Qual é a constante elástica? (g = 10 m/s², N/m)`,
        k,
        `Em equilíbrio, k x = m g: k = ${dec(m * 10)} ÷ ${dec(cm / 100)} = ${k} N/m.`,
        1e-9,
      )
    },
    (c) => {
      const [k, cm] = [c.int(5, 50) * 10, c.int(1, 30)]
      const energy = (k * cm * cm) / 20000
      return c.num(
        `Que energia elástica guarda uma mola com k = ${k} N/m comprimida ${cm} cm? (J)`,
        energy,
        `E_el = ½ × ${k} × ${dec(cm / 100)}² = ${dec(energy)} J.`,
        1e-9,
      )
    },
    (c) => {
      const [k, natural, stretch] = [c.pick(STIFF), c.int(5, 30), c.int(1, 10)]
      return c.num(
        `Uma mola com ${natural} cm de comprimento natural e k = ${k} N/m passa a medir ${natural + stretch} cm. Que força faz? (N)`,
        (k * stretch) / 100,
        `x = ${natural + stretch} − ${natural} = ${stretch} cm = ${dec(stretch / 100)} m; F = ${k} × ${dec(stretch / 100)} = ${dec((k * stretch) / 100)} N.`,
        1e-9,
      )
    },
    (c) => {
      const [x, m, v] = [c.pick(SHORT), c.pick(LOADS), c.int(1, 10)]
      const k = (m * v * v) / (x * x)
      return c.num(
        `Uma mola com k = ${dec(k)} N/m, comprimida ${dec(x)} m, lança um bloco de ${dec(m)} kg numa mesa sem atrito. Com que velocidade sai? (m/s)`,
        v,
        `½ k x² = ½ m v² ⇔ v² = ${dec(k)} × ${dec(x * x)} ÷ ${dec(m)} = ${v * v} ⇔ v = ${v} m/s.`,
        1e-9,
      )
    },
    (c) => {
      const k = c.pick([2, 3] as const)
      return c.ask(
        `Se uma mola for esticada ${k} vezes mais, a energia elástica fica…`,
        `${k * k} vezes maior`,
        [`${k} vezes maior`, `${2 * k} vezes maior`, 'igual'],
        `E_el = ½ k x²: x ao quadrado, ${k}² = ${k * k}.`,
      )
    },
    (c) => {
      const [x, m, v] = [c.pick(SHORT), c.pick(LOADS), c.int(1, 10)]
      const k = (m * v * v) / (x * x)
      return c.num(
        `Um carrinho de ${dec(m)} kg a ${v} m/s bate numa mola com k = ${dec(k)} N/m, sem atrito. Quanto a comprime, no máximo? (m)`,
        x,
        `½ m v² = ½ k x² ⇔ x² = ${dec(m)} × ${v * v} ÷ ${dec(k)} = ${dec(x * x)} ⇔ x = ${dec(x)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [k, a, b] = [c.pick(STIFF), c.int(1, 10), c.int(11, 20)]
      const work = (k * (b * b - a * a)) / 20000
      return c.num(
        `Uma mola com k = ${k} N/m já está esticada ${a} cm. Que trabalho é preciso para a esticar até ${b} cm? (J)`,
        work,
        `W = ½ k (x₂² − x₁²) = ½ × ${k} × (${dec(b / 100)}² − ${dec(a / 100)}²) = ${dec(work)} J.`,
        1e-9,
      )
    },
    (c) => {
      const k = c.pick(STIFF)
      return c.ask(
        `No gráfico F(x) de uma mola com k = ${k} N/m, a energia elástica guardada até uma deformação x é…`,
        'a área do triângulo por baixo da reta',
        ['a inclinação da reta', 'o valor de F nesse x', 'o produto F × x'],
        `A força cresce de 0 a k x: o trabalho é a área do triângulo, ½ × x × k x = ½ k x². A inclinação é k = ${k} N/m.`,
      )
    },
  ],
})
