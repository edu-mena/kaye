import { radians, trig, type Trig } from '../kit'
import { topic } from './topic'

// Topic 46: trigonometric equations. Theme from OpenStax Algebra and Trigonometry 2e (CC BY 4.0), section 9.5; written
// from scratch.

/** Every multiple of 15° in [0°, 360°[ where fn has this exact value. */
function solutions(fn: Trig, shown: string): number[] {
  return Array.from({ length: 24 }, (_, at) => at * 15).filter((degrees) => trig(fn, degrees) === shown)
}

const say = (list: number[], unit: (degrees: number) => string = (d) => `${d}°`) =>
  list.length === 0
    ? 'Não tem solução'
    : list
        .toSorted((first, second) => first - second)
        .map((degrees) => `x = ${unit(degrees)}`)
        .join(' ou ')

const SINES = ['0', '1/2', '√2/2', '√3/2', '1', '−1/2', '−√2/2', '−√3/2', '−1'] as const
const TANGENTS = ['0', '1', '√3', '√3/3', '−1', '−√3', '−√3/3'] as const

export default topic({
  id: 't46',
  intro: [
    'Uma equação trigonométrica tem a incógnita dentro de um seno, cosseno ou tangente, como sen x = 1/2. Ao contrário das equações algébricas, costuma ter várias soluções num intervalo (e infinitas em ℝ), porque as funções repetem-se.',
    'O método em [0°, 360°[: (1) isola a função (2 sen x − 1 = 0 ⇔ sen x = 1/2); (2) encontra o ângulo de referência pela tabela (30°); (3) vê em que quadrantes a função tem esse sinal (seno positivo: 1.º e 2.º) e escreve as soluções (30° e 150°).',
    'Para o seno, sen x = sen a dá x = a ou x = 180° − a; para o cosseno, cos x = cos a dá x = a ou x = 360° − a (ou −a); a tangente repete-se a cada 180°. Em ℝ, junta-se + k × 360° (ou + k × 180° na tangente). E se |sen x| ou |cos x| tiver de ser maior do que 1, não há solução.',
  ],
  rule: 'Isola a função · ângulo de referência pela tabela · os quadrantes pelo sinal · sen x = sen a: x = a ou 180° − a · cos x = cos a: x = ±a · tg: período 180° · |sen x| ≤ 1 e |cos x| ≤ 1.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: 'sen x = 1/2 em [0°, 360°[: x = 30° ou x = 150°',
          note: 'Seno positivo: 1.º e 2.º quadrantes.',
        },
        { text: 'cos x = −√2/2: x = 135° ou x = 225°', note: 'Cosseno negativo: 2.º e 3.º.' },
        { text: 'tg x = √3: x = 60° ou x = 240°', note: 'A tangente repete-se a cada 180°.' },
        { text: '2 cos x + 1 = 0 ⇔ cos x = −1/2: x = 120° ou x = 240°', note: 'Isolar primeiro.' },
        { text: 'sen x = 1/2 ⇔ x = 30°?', note: 'Erro comum: esquecer a segunda solução.' },
      ],
    },
  ],
  points: [
    'Isola a função antes de mais nada.',
    'Procura as soluções em todos os quadrantes com o sinal certo.',
    'Seno e cosseno: duas soluções por volta (menos em ±1 e 0).',
    'sen x = 2 ou cos x = −3: não há solução.',
  ],
  quiz: [
    { prompt: 'Resolve sen x = 1 em [0°, 360°[.', options: ['x = 90°', 'x = 0°', 'x = 270°'], answer: 0 },
    {
      prompt: 'Resolve cos x = 0 em [0°, 360°[.',
      options: ['x = 0° ou x = 180°', 'x = 90° ou x = 270°', 'x = 90°'],
      answer: 1,
    },
    { prompt: 'Resolve sen x = 2.', options: ['x = 30°', 'x = 60°', 'Não tem solução'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const shown = c.pick(SINES)
      const right = solutions('sen', shown)
      return c.ask(
        `Resolve sen x = ${shown} em [0°, 360°[.`,
        say(right),
        [say(right.slice(0, 1)), say(solutions('cos', shown)), say(right.map((d) => (d + 180) % 360))],
        `As soluções são os ângulos com seno ${shown}: ${say(right)}.`,
      )
    },
    (c) => {
      const shown = c.pick(SINES)
      const right = solutions('cos', shown)
      return c.ask(
        `Resolve cos x = ${shown} em [0°, 360°[.`,
        say(right),
        [say(right.slice(0, 1)), say(solutions('sen', shown)), say(right.map((d) => (d + 90) % 360))],
        `As soluções são os ângulos com cosseno ${shown}: ${say(right)}.`,
      )
    },
    (c) => {
      const shown = c.pick(TANGENTS)
      const right = solutions('tg', shown)
      return c.ask(
        `Resolve tg x = ${shown} em [0°, 360°[.`,
        say(right),
        [say(right.slice(0, 1)), say(right.map((d) => (d + 90) % 360)), say(solutions('sen', shown))],
        `A tangente repete-se a cada 180°: ${say(right)}.`,
      )
    },
    (c) => {
      const value = c.pick([0.3, 0.5, 0.8, 1, 1.2, 1.5, 2, -0.4, -1, -1.3] as const)
      const count = Math.abs(value) > 1 ? 0 : Math.abs(value) === 1 ? 1 : 2
      return c.num(
        `Quantas soluções tem sen x = ${String(value).replace('.', ',').replace('-', '−')} em [0°, 360°[?`,
        count,
        Math.abs(value) > 1
          ? 'O seno nunca passa de 1 nem fica abaixo de −1: nenhuma.'
          : Math.abs(value) === 1
            ? `Só num ponto: x = ${value > 0 ? 90 : 270}°.`
            : 'Duas: uma em cada quadrante onde o seno tem esse sinal.',
      )
    },
    (c) => {
      const [k, shown] = [c.int(1, 3), c.pick(['1/2', '√2/2', '√3/2', '−1/2', '−√3/2'] as const)]
      const fn = c.pick(['sen', 'cos'] as const)
      const right = solutions(fn, shown)
      const negative = shown.startsWith('−')
      const top = shown.replace('−', '').replace('/2', '')
      const term = k === 1 ? top : top === '1' ? String(k) : `${k}${top}`
      const equation = `${2 * k} ${fn} x ${negative ? '+' : '−'} ${term} = 0`
      return c.ask(
        `Resolve ${equation} em [0°, 360°[.`,
        say(right),
        [say(right.slice(0, 1)), say(solutions(fn === 'sen' ? 'cos' : 'sen', shown)), 'Não tem solução'],
        `Isola: ${fn} x = ${shown}, logo ${say(right)}.`,
      )
    },
    (c) => {
      const a = c.int(5, 85)
      return c.ask(
        `Resolve sen x = sen ${a}° em [0°, 360°[.`,
        say([a, 180 - a]),
        [say([a]), say([a, 360 - a]), say([a, 180 + a])],
        `sen x = sen a ⇔ x = a ou x = 180° − a: ${a}° e ${180 - a}°.`,
      )
    },
    (c) => {
      const shown = c.pick(['0', '1/2', '√2/2', '√3/2', '−1/2', '−√3/2'] as const)
      const fn = c.pick(['sen', 'cos'] as const)
      const right = solutions(fn, shown)
      return c.ask(
        `Resolve ${fn} x = ${shown} em [0, 2π[ (em radianos).`,
        say(right, radians),
        [
          say(right.slice(0, 1), radians),
          say(right),
          say(solutions(fn === 'sen' ? 'cos' : 'sen', shown), radians),
        ],
        `Em graus, ${say(right)}; em radianos, ${say(right, radians)}.`,
      )
    },
    (c) => {
      const shown = c.pick(['1/2', '√2/2', '√3/2'] as const)
      const [a, b] = solutions('sen', shown)
      return c.ask(
        `Qual é a solução geral de sen x = ${shown}?`,
        `x = ${a}° + k × 360° ou x = ${b}° + k × 360°`,
        [`x = ${a}° + k × 360°`, `x = ${a}° + k × 180°`, `x = ±${a}° + k × 360°`],
        `Em cada volta há duas: ${a}° e ${b}°; somam-se as voltas inteiras (k ∈ ℤ).`,
      )
    },
    (c) => {
      const value = c.pick([2, 3, 1.5, -2, -1.1] as const)
      const fn = c.pick(['sen', 'cos'] as const)
      return c.ask(
        `Resolve ${fn} x = ${String(value).replace('.', ',').replace('-', '−')}.`,
        'Não tem solução',
        [`x = ${radians(90)}`, 'x = 0°', `x = ${trig('sen', 30)} rad`],
        `${fn} x está sempre entre −1 e 1.`,
      )
    },
  ],
})
