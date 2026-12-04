import { trig, type Trig } from '../kit'
import { topic } from './topic'

// Topic 44: the unit circle. Theme from OpenStax Algebra and Trigonometry 2e (CC BY 4.0), sections 7.3 and 7.4;
// written from scratch.

/** Angles with exact values, in every quadrant. */
const NOTABLE = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330] as const
const FNS: readonly Trig[] = ['sen', 'cos']

/** Reductions: angle written from α, and the function. */
const REDUCE = [
  ['180° − α', (a: number) => 180 - a],
  ['180° + α', (a: number) => 180 + a],
  ['360° − α', (a: number) => 360 - a],
  ['−α', (a: number) => -a],
  ['90° − α', (a: number) => 90 - a],
] as const

/** The opposite of an exact value: "1/2" ↔ "−1/2"; "0" stays. */
const negate = (shown: string) => (shown === '0' ? '0' : shown.startsWith('−') ? shown.slice(1) : `−${shown}`)

const value = (fn: Trig, degrees: number) =>
  fn === 'sen' ? Math.sin((degrees * Math.PI) / 180) : Math.cos((degrees * Math.PI) / 180)

export default topic({
  id: 't44',
  intro: [
    'No círculo trigonométrico (centro na origem, raio 1), um ângulo mede-se a partir do semieixo positivo dos x, no sentido contrário ao dos ponteiros do relógio. O ponto onde o lado do ângulo corta o círculo tem coordenadas (cos α, sen α). Assim, o seno e o cosseno existem para qualquer ângulo, não só para os agudos.',
    'Os sinais vêm dos quadrantes: no 1.º, tudo positivo; no 2.º, só o seno é positivo; no 3.º, só a tangente; no 4.º, só o cosseno. Os valores repetem-se com o ângulo de referência (o ângulo agudo até ao eixo dos x): sen 150° = sen 30° = 1/2, mas cos 150° = −cos 30° = −√3/2.',
    'Daqui saem as reduções ao 1.º quadrante: sen(180° − α) = sen α, cos(180° − α) = −cos α, sen(−α) = −sen α, cos(−α) = cos α. E como uma volta são 360°, sen(α + 360°) = sen α.',
  ],
  rule: 'Ponto do círculo: (cos α, sen α) · sinais: 1.º todos +, 2.º só sen +, 3.º só tg +, 4.º só cos + · sen(180° − α) = sen α · cos(180° − α) = −cos α · sen(−α) = −sen α · cos(−α) = cos α.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'sen 150° = sen 30° = 1/2', note: '2.º quadrante: o seno é positivo.' },
        { text: 'cos 240° = −cos 60° = −1/2', note: '3.º quadrante: o cosseno é negativo.' },
        { text: 'sen 315° = −sen 45° = −√2/2', note: '4.º quadrante: o seno é negativo.' },
        { text: 'sen 390° = sen 30° = 1/2', note: 'Tira uma volta.' },
        { text: 'cos 120° = cos 60° = 1/2?', note: 'Erro comum: esquecer o sinal do quadrante; é −1/2.' },
      ],
    },
  ],
  points: [
    'No círculo, o ponto é (cos α, sen α).',
    '1.º todos, 2.º seno, 3.º tangente, 4.º cosseno (positivos).',
    'Usa o ângulo de referência e põe o sinal do quadrante.',
    'Uma volta (360°) não muda nada.',
  ],
  quiz: [
    { prompt: 'Quanto é sen 90°?', options: ['1', '0', '−1'], answer: 0 },
    { prompt: 'Quanto é cos 180°?', options: ['1', '−1', '0'], answer: 1 },
    { prompt: 'No 2.º quadrante, o cosseno é…', options: ['positivo', 'zero', 'negativo'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [degrees, fn] = [c.pick(NOTABLE), c.pick(FNS)]
      const right = trig(fn, degrees)
      const flipped = right === '0' ? '1' : negate(right)
      return c.ask(
        `Quanto é ${fn} ${degrees}°?`,
        right,
        [flipped, trig(fn === 'sen' ? 'cos' : 'sen', degrees), trig(fn, (degrees + 90) % 360)],
        `Ângulo de referência e sinal do quadrante: ${fn} ${degrees}° = ${right}.`,
      )
    },
    (c) => {
      const quadrant = c.int(0, 3)
      const degrees = 90 * quadrant + c.int(1, 89)
      const fn = c.pick(['sen', 'cos', 'tg'] as const)
      const v = fn === 'tg' ? Math.tan((degrees * Math.PI) / 180) : value(fn, degrees)
      return c.ask(
        `Qual é o sinal de ${fn} ${degrees}°?`,
        v > 0 ? 'Positivo' : 'Negativo',
        [v > 0 ? 'Negativo' : 'Positivo', 'Zero'],
        `${degrees}° está no ${quadrant + 1}.º quadrante.`,
      )
    },
    (c) => {
      const [[shown, angle], fn] = [c.pick(REDUCE), c.pick(FNS)]
      const alpha = 20
      const target = value(fn, angle(alpha))
      const options = [
        ['sen α', value('sen', alpha)],
        ['−sen α', -value('sen', alpha)],
        ['cos α', value('cos', alpha)],
        ['−cos α', -value('cos', alpha)],
      ] as const
      const right = options.find(([, v]) => Math.abs(v - target) < 1e-9)?.[0] ?? 'sen α'
      return c.ask(
        `${fn}(${shown}) é igual a…`,
        right,
        options.map(([name]) => name).filter((name) => name !== right),
        `Pensa no círculo: ${fn}(${shown}) = ${right}.`,
      )
    },
    (c) => {
      const degrees = c.pick(NOTABLE)
      const [x, y] = [trig('cos', degrees), trig('sen', degrees)]
      return c.ask(
        `Que ponto do círculo trigonométrico corresponde a ${degrees}°?`,
        `(${x}, ${y})`,
        [`(${y}, ${x})`, `(${negate(x)}, ${y})`, `(${x}, ${negate(y)})`],
        `O ponto é (cos ${degrees}°, sen ${degrees}°).`,
      )
    },
    (c) => {
      const degrees = c.pick([30, 45, 60, 90, 120, 150] as const)
      return c.ask(
        `Quanto é sen(−${degrees}°)?`,
        trig('sen', -degrees),
        [trig('sen', degrees), trig('cos', degrees), trig('cos', -degrees + 90)],
        `sen(−α) = −sen α = ${trig('sen', -degrees)}.`,
      )
    },
    (c) => {
      const [degrees, fn, turns] = [c.pick(NOTABLE), c.pick(FNS), c.int(1, 2)]
      const shown = degrees + 360 * turns
      return c.ask(
        `Quanto é ${fn} ${shown}°?`,
        trig(fn, degrees),
        [trig(fn, degrees + 180), trig(fn === 'sen' ? 'cos' : 'sen', degrees), trig(fn, 90 - degrees)],
        `Tira ${turns} volta${turns > 1 ? 's' : ''}: ${fn} ${shown}° = ${fn} ${degrees}° = ${trig(fn, degrees)}.`,
      )
    },
    (c) => {
      const a = c.int(5, 85)
      return c.num(
        `Que ângulo entre 90° e 180° tem o mesmo seno que ${a}°?`,
        180 - a,
        `sen(180° − α) = sen α: 180 − ${a} = ${180 - a}°.`,
      )
    },
    (c) => {
      const a = c.int(5, 85)
      return c.num(
        `Que ângulo entre 270° e 360° tem o mesmo cosseno que ${a}°?`,
        360 - a,
        `cos(360° − α) = cos α: 360 − ${a} = ${360 - a}°.`,
      )
    },
    (c) => {
      const degrees = c.pick([30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330] as const)
      const right = trig('tg', degrees)
      return c.ask(
        `Quanto é tg ${degrees}°?`,
        right,
        [negate(right), trig('tg', 90 - degrees), trig('sen', degrees)],
        `tg = sen/cos: ${trig('sen', degrees)} ÷ (${trig('cos', degrees)}) = ${right}.`,
      )
    },
  ],
})
