import { dec, radians } from '../kit'
import { topic } from './topic'

// Topic 48: trigonometric functions and their graphs. Theme from OpenStax Algebra and Trigonometry 2e (CC BY 4.0),
// section 8.1; written from scratch.

/** "3 sen(2x) + 1", with x in degrees. */
function model(fn: string, a: number, b: number, d: number): string {
  const front = a === 1 ? '' : a === -1 ? '−' : dec(a)
  const inside = b === 1 ? 'x' : `${b}x`
  const shift = d === 0 ? '' : ` ${d < 0 ? '−' : '+'} ${Math.abs(d)}`
  return `${front}${front === '' || front === '−' ? '' : ' '}${fn}(${inside})${shift}`
}

/** Angles with a rational sine, for exact values. */
const TARGETS = [0, 30, 90, 150, 180, 210, 270, 330] as const
const sine = (degrees: number) => Math.round(Math.sin((degrees * Math.PI) / 180) * 1e9) / 1e9

export default topic({
  id: 't48',
  intro: [
    'As funções seno e cosseno repetem-se: são periódicas, com período 360° (2π rad), e oscilam entre −1 e 1. São o modelo de tudo o que vai e vem: as marés, a corrente alternada, uma mola a vibrar, a altura de um ponto numa roda que gira.',
    'Em f(x) = A sen(Bx) + D, cada letra tem um papel. |A| é a amplitude (metade da distância entre o máximo e o mínimo). B muda o período, que passa a 360°/B (ou 2π/B). D sobe o gráfico: o eixo de equilíbrio passa a y = D. Assim, o máximo é D + |A|, o mínimo D − |A| e o contradomínio [D − |A|, D + |A|].',
    'O mesmo vale para o cosseno. A tangente é diferente: tem período 180° e não é limitada. Nos problemas, a amplitude e o período leem-se na expressão antes de qualquer conta.',
  ],
  rule: 'A sen(Bx) + D: amplitude |A| · período 360°/B = 2π/B · máximo D + |A|, mínimo D − |A| · contradomínio [D − |A|, D + |A|] · tg: período 180°.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = 3 sen x: amplitude 3, contradomínio [−3, 3]', note: 'O A estica na vertical.' },
        { text: 'g(x) = sen(2x): período 360°/2 = 180°', note: 'O B encolhe na horizontal.' },
        { text: 'h(x) = 2 cos x + 5: máximo 7, mínimo 3', note: 'O D sobe o eixo para y = 5.' },
        { text: 'Maré: h(t) = 2 sen(30t) + 3 (t em horas): período 12 h', note: '360°/30 = 12.' },
        { text: 'Período de sen(2x) = 720°?', note: 'Erro comum: dividir, não multiplicar.' },
      ],
    },
  ],
  points: [
    'Amplitude: |A|.',
    'Período: 360°/B ou 2π/B.',
    'Máximo D + |A|, mínimo D − |A|.',
    'Seno e cosseno: entre −1 e 1 antes de esticar.',
  ],
  quiz: [
    { prompt: 'Qual é o período de sen x?', options: ['360°', '180°', '90°'], answer: 0 },
    { prompt: 'Qual é a amplitude de 3 sen x?', options: ['1', '3', '6'], answer: 1 },
    { prompt: 'Qual é o contradomínio de cos x?', options: ['ℝ', '[0, 1]', '[−1, 1]'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, b, d, fn] = [
        c.int(1, 9) * c.pick([1, -1] as const),
        c.int(1, 4),
        c.int(-5, 5),
        c.pick(['sen', 'cos'] as const),
      ]
      return c.num(
        `Qual é a amplitude de f(x) = ${model(fn, a, b, d)}?`,
        Math.abs(a),
        `A amplitude é |A| = |${dec(a)}| = ${Math.abs(a)}.`,
      )
    },
    (c) => {
      const [b, fn] = [c.pick([1, 2, 3, 4, 5, 6, 8, 12] as const), c.pick(['sen', 'cos'] as const)]
      return c.num(
        `Qual é o período, em graus, de f(x) = ${model(fn, c.int(1, 5), b, 0)}?`,
        360 / b,
        `360°/${b} = ${360 / b}°.`,
      )
    },
    (c) => {
      const [b, fn] = [c.pick([1, 2, 3, 4, 6] as const), c.pick(['sen', 'cos'] as const)]
      return c.ask(
        `Qual é o período, em radianos, de f(x) = ${fn}(${b === 1 ? 'x' : `${b}x`})?`,
        radians(360 / b),
        [radians(360 * b), radians(180 / b), radians(720 / b)],
        `2π/${b} = ${radians(360 / b)}.`,
      )
    },
    (c) => {
      const [a, d, fn] = [
        c.int(1, 9) * c.pick([1, -1] as const),
        c.int(-9, 9),
        c.pick(['sen', 'cos'] as const),
      ]
      return c.num(
        `Qual é o valor máximo de f(x) = ${model(fn, a, c.int(1, 3), d)}?`,
        d + Math.abs(a),
        `Máximo = D + |A| = ${dec(d)} + ${Math.abs(a)} = ${dec(d + Math.abs(a))}.`,
      )
    },
    (c) => {
      const [a, d, fn] = [
        c.int(1, 9) * c.pick([1, -1] as const),
        c.int(-9, 9),
        c.pick(['sen', 'cos'] as const),
      ]
      return c.num(
        `Qual é o valor mínimo de f(x) = ${model(fn, a, c.int(1, 3), d)}?`,
        d - Math.abs(a),
        `Mínimo = D − |A| = ${dec(d)} − ${Math.abs(a)} = ${dec(d - Math.abs(a))}.`,
      )
    },
    (c) => {
      const [a, d, fn] = [
        c.int(1, 9) * c.pick([1, -1] as const),
        c.int(-9, 9) || 2,
        c.pick(['sen', 'cos'] as const),
      ]
      const size = Math.abs(a)
      return c.ask(
        `Qual é o contradomínio de f(x) = ${model(fn, a, 1, d)}?`,
        `[${dec(d - size)}, ${dec(d + size)}]`,
        [`[${dec(-size)}, ${size}]`, `[${dec(d - 1)}, ${dec(d + 1)}]`, 'ℝ'],
        `Entre D − |A| = ${dec(d - size)} e D + |A| = ${dec(d + size)}.`,
      )
    },
    (c) => {
      const [target, b, a, d] = [
        c.pick(TARGETS),
        c.pick([1, 2, 3] as const),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(-5, 5),
      ]
      const x = target / b
      return c.num(
        `Se f(x) = ${model('sen', a, b, d)}, com x em graus, quanto é f(${dec(x)}°)?`,
        a * sine(target) + d,
        `${b === 1 ? '' : `${b} × ${dec(x)}° = `}${target}° e sen ${target}° = ${dec(sine(target))}; ${dec(a)} × ${dec(sine(target))}${d === 0 ? '' : ` ${d < 0 ? '−' : '+'} ${Math.abs(d)}`} = ${dec(a * sine(target) + d)}.`,
        0.001,
      )
    },
    (c) => {
      const b = c.int(1, 6)
      return c.num(
        `Quantos zeros tem sen(${b === 1 ? 'x' : `${b}x`}) em [0°, 360°[?`,
        2 * b,
        `O período é ${360 / b}°, e em cada período o seno anula-se duas vezes: ${b} × 2 = ${2 * b}.`,
      )
    },
    (c) => {
      const [b, a, d] = [c.pick([15, 30, 45] as const), c.int(1, 3), c.int(3, 8)]
      return c.num(
        `A altura da maré num porto é h(t) = ${model('sen', a, b, d)} metros, com t em horas e o ângulo em graus. De quantas em quantas horas se repete?`,
        360 / b,
        `Período = 360°/${b} = ${360 / b} horas.`,
      )
    },
  ],
})
