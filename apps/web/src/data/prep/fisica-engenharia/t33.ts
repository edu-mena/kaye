import { dec, trig } from '../kit'
import { vectorDiagram } from '../figures'
import { cos, tenth } from './measures'
import { topic } from './topic'

// Topic 33: the work of a constant force. Theme from OpenStax College Physics 2e (CC BY 4.0), section 7.1; written
// from scratch.

const ANGLES = [30, 45, 60] as const

const SIGNS = [
  { text: 'o peso de uma pedra que cai', sign: 'positivo' },
  { text: 'a reação normal sobre um carrinho a andar num chão horizontal', sign: 'nulo' },
  { text: 'o atrito sobre um caixote a deslizar', sign: 'negativo' },
  { text: 'o peso de uma mala levada ao longo de um corredor horizontal', sign: 'nulo' },
  { text: 'a força do motor de um carro a acelerar', sign: 'positivo' },
  { text: 'o peso de uma caixa a ser levantada', sign: 'negativo' },
] as const

export default topic({
  id: 't33',
  intro: [
    'Em Física, uma força realiza trabalho quando o ponto onde atua se desloca. Para uma força constante F que faz um ângulo θ com o deslocamento d: W = F d cos θ, em joules (1 J = 1 N·m). Só a componente da força ao longo do deslocamento trabalha.',
    'O sinal conta. Com θ < 90°, o trabalho é positivo (a força ajuda o movimento); com θ = 90° é nulo (a normal num chão horizontal, o peso numa caminhada na horizontal); com θ > 90° é negativo, como o do atrito, que é sempre contra: W = −f d.',
    'O trabalho do peso só depende do desnível: W_P = m g h a descer e −m g h a subir, seja qual for o caminho. O trabalho total é a soma dos trabalhos de todas as forças, igual ao trabalho da resultante. Erro comum: achar que segurar uma mala parada, ou levá-la na horizontal, realiza trabalho; cansa, mas W = 0.',
  ],
  rule: 'W = F d cos θ (J = N·m) · θ < 90°: W > 0 · θ = 90°: W = 0 · atrito: W = −f d · peso: W = ± m g h (só o desnível) · W total = soma dos trabalhos = trabalho da resultante.',
  extra: [
    vectorDiagram(
      'Uma força F a 30° do deslocamento',
      'Um caixote puxado por uma força F inclinada 30 graus acima da horizontal. A tracejado, a componente F cos θ, ao longo do chão, a única que trabalha. Por baixo, o deslocamento d, para a direita.',
      [
        { x: 4, y: 2.3, label: 'F' },
        { x: 4, y: 0, label: 'F cos θ', tone: 'ink', dashed: true },
        { x: 5, y: 0, label: 'd', from: [-2.5, -2.5], tone: 'faint' },
      ],
      { block: true },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'F = 50 N ao longo de 10 m, no sentido do movimento: W = 500 J', note: 'θ = 0°.' },
        {
          text: 'F = 50 N a 60°, ao longo de 10 m: W = 50 × 10 × 0,5 = 250 J',
          note: 'Só a componente ao longo.',
        },
        { text: 'Atrito de 20 N ao longo de 10 m: W = −200 J', note: 'Contra o movimento.' },
        { text: 'Levar 5 kg a 6 m de altura: W do peso = −5 × 10 × 6 = −300 J', note: 'O peso, a subir.' },
        { text: 'Segurar uma mala parada realiza trabalho?', note: 'Erro comum: d = 0, logo W = 0.' },
      ],
    },
  ],
  points: ['W = F d cos θ.', 'Perpendicular: W = 0.', 'Atrito: W negativo.', 'Peso: ± m g h.'],
  quiz: [
    {
      prompt: 'Uma força de 10 N empurra um carrinho 3 m, no sentido do movimento. Qual é o trabalho?',
      options: ['30 J', '13 J', '3,3 J'],
      answer: 0,
    },
    {
      prompt: 'Qual é o trabalho da reação normal sobre um carro numa estrada horizontal?',
      options: ['positivo', 'nulo', 'negativo'],
      answer: 1,
    },
    {
      prompt: 'O trabalho do atrito sobre um corpo que escorrega é…',
      options: ['positivo', 'nulo', 'negativo'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [force, d] = [c.int(5, 200), c.int(2, 50)]
      return c.num(
        `Uma pessoa empurra um carrinho de supermercado com ${force} N, no sentido do movimento, ao longo de ${d} m. Qual é o trabalho dessa força? (J)`,
        force * d,
        `W = F d = ${force} × ${d} = ${force * d} J.`,
      )
    },
    (c) => {
      const [force, d] = [c.int(5, 100) * 2, c.int(2, 50)]
      return c.num(
        `Uma criança puxa um carrinho com uma corda que faz 60° com o chão, com ${force} N, ao longo de ${d} m. Qual é o trabalho da força? (J)`,
        (force * d) / 2,
        `W = F d cos 60° = ${force} × ${d} × 0,5 = ${(force * d) / 2} J.`,
      )
    },
    (c) => {
      const [force, d, angle] = [c.int(10, 200), c.int(2, 30), c.pick(ANGLES)]
      const answer = tenth(force * d * cos(angle))
      return c.num(
        `Uma força de ${force} N, a ${angle}° do deslocamento, atua ao longo de ${d} m. Qual é o trabalho? (J, arredonda às décimas)`,
        answer,
        `W = ${force} × ${d} × cos ${angle}° = ${force * d} × ${trig('cos', angle)} ≈ ${dec(answer)} J.`,
        0.051,
      )
    },
    (c) => {
      const [f, d] = [c.int(5, 80), c.int(2, 40)]
      return c.num(
        `Um caixote escorrega ${d} m num chão onde o atrito vale ${f} N. Qual é o trabalho do atrito? (J, com sinal)`,
        -f * d,
        `O atrito é contra o movimento (θ = 180°): W = −${f} × ${d} = ${dec(-f * d)} J.`,
      )
    },
    (c) => {
      const [m, h, up] = [c.int(1, 50), c.int(1, 30), c.int(0, 1) === 1]
      const work = (up ? -1 : 1) * 10 * m * h
      return c.num(
        `Uma caixa de ${m} kg ${up ? 'é levantada' : 'cai'} ${h} m na vertical. Qual é o trabalho do peso? (g = 10 m/s², J, com sinal)`,
        work,
        up
          ? `O peso aponta para baixo e a caixa sobe: W = −m g h = −${10 * m} × ${h} = ${dec(work)} J.`
          : `O peso e o deslocamento apontam para baixo: W = m g h = ${10 * m} × ${h} = ${work} J.`,
      )
    },
    (c) => {
      const pick = c.pick(SIGNS)
      return c.ask(
        `O trabalho realizado por ${pick.text} é…`,
        pick.sign,
        ['positivo', 'nulo', 'negativo'],
        pick.sign === 'nulo'
          ? 'A força é perpendicular ao deslocamento: cos 90° = 0.'
          : pick.sign === 'positivo'
            ? 'A força tem o sentido do deslocamento: W > 0.'
            : 'A força é contra o deslocamento: W < 0.',
      )
    },
    (c) => {
      const [force, f, d] = [c.int(30, 120), c.int(5, 29), c.int(2, 20)]
      return c.num(
        `Um caixote é puxado ${d} m na horizontal com ${force} N, contra um atrito de ${f} N. Qual é o trabalho total sobre ele? (J)`,
        (force - f) * d,
        `W total = ${force} × ${d} − ${f} × ${d} = ${(force - f) * d} J (o peso e a normal não trabalham).`,
      )
    },
    (c) => {
      const [m, h, length] = [c.int(1, 40), c.int(1, 10), c.int(12, 40)]
      return c.num(
        `Um carrinho de ${m} kg desce uma rampa com ${length} m de comprimento e ${h} m de desnível. Qual é o trabalho do peso? (g = 10 m/s², J)`,
        10 * m * h,
        `Só conta o desnível: W = m g h = ${10 * m} × ${h} = ${10 * m * h} J (o comprimento da rampa não entra).`,
      )
    },
    (c) => {
      const [m, d] = [c.int(5, 30), c.int(5, 50)]
      return c.ask(
        `Uma pessoa leva uma mala de ${m} kg ao longo de ${d} m num corredor horizontal, à mesma altura. Qual é o trabalho do peso da mala?`,
        '0 J',
        [`${10 * m * d} J`, `−${10 * m * d} J`, `${10 * m} J`],
        'O peso é vertical e o deslocamento horizontal: cos 90° = 0, W = 0.',
      )
    },
  ],
})
