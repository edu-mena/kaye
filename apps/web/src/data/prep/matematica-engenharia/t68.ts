import { dec, frac, lim, poly, sup } from '../kit'
import { topic } from './topic'

// Topic 68: limits at infinity and horizontal asymptotes. Theme from OpenStax Precalculus 2e (CC BY 4.0), section
// 12.2, and College Algebra 2e, section 5.6; written from scratch.

const two = (value: number) => Math.round(value * 100) / 100

/** A polynomial of the given degree with leading coefficient `lead` and small other terms. */
const leading = (lead: number, degree: number, rest: number) =>
  poly([lead, ...Array.from({ length: degree }, (_, at) => (at === degree - 1 ? rest : 0))])

export default topic({
  id: 't68',
  intro: [
    'Quando x → +∞ (ou −∞), 1/x, 1/x², … aproximam-se de 0. Num polinómio, manda o termo de maior grau: lim (x → +∞) (2x³ − 100x) = +∞, porque 2x³ cresce muito mais depressa do que 100x.',
    'Numa fração de polinómios, divide-se tudo pela maior potência de x do denominador, ou compara-se os graus: se o de cima tem grau menor, o limite é 0; com graus iguais, é o quociente dos coeficientes principais; com o de cima maior, é infinito (o sinal decide-se pelos termos principais).',
    'Se lim (x → ±∞) f(x) = L, a reta y = L é uma assíntota horizontal do gráfico. Nas exponenciais, aˣ → +∞ se a > 1 e aˣ → 0 se 0 < a < 1. As sucessões seguem as mesmas regras, com n no lugar de x.',
  ],
  rule: 'Polinómio no infinito: manda o maior grau · fração: grau de cima < grau de baixo → 0; iguais → quociente dos coeficientes principais; maior → ±∞ · lim = L ⇒ assíntota y = L.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'lim (x → +∞) (3x + 1)/(x − 2) = 3', note: 'Graus iguais: 3/1.' },
        { text: 'lim (x → +∞) (5x + 2)/(x² + 1) = 0', note: 'Grau de baixo maior.' },
        { text: 'lim (x → −∞) x³ = −∞', note: 'Cubo de um negativo grande.' },
        { text: 'lim (x → +∞) (√(x² + 6x) − x) = 3', note: 'Conjugado: 6x/(√(x² + 6x) + x) → 6/2.' },
        {
          text: 'lim (x → +∞) (2x² + 1)/(x² + 5) = 2/5?',
          note: 'Erro comum: usar os termos independentes; contam os de maior grau.',
        },
      ],
    },
  ],
  points: [
    'Manda o termo de maior grau.',
    'Graus iguais: quociente dos coeficientes principais.',
    'Grau de baixo maior: 0.',
    'lim = L no infinito: assíntota y = L.',
  ],
  quiz: [
    { prompt: 'Quanto é lim (x → +∞) 1/x?', options: ['0', '1', '+∞'], answer: 0 },
    { prompt: 'Quanto é lim (x → +∞) (3x + 1)/(x − 2)?', options: ['+∞', '3', '0'], answer: 1 },
    { prompt: 'Quanto é lim (x → +∞) (0,5)ˣ?', options: ['0,5', '+∞', '0'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, b, cc, d] = [
        c.int(1, 9) * c.pick([1, -1] as const),
        c.int(-9, 9),
        c.pick([1, 2, 4, 5] as const),
        c.int(-9, 9),
      ]
      return c.num(
        `Quanto é ${lim('+∞', `(${poly([a, b])}) / (${poly([cc, d])})`)}? (decimal)`,
        a / cc,
        `Graus iguais: ${dec(a)}/${cc} = ${dec(a / cc)}.`,
        0.001,
      )
    },
    (c) => {
      const [top, bottom, a, cc] = [
        c.int(1, 3),
        c.int(1, 3),
        c.int(1, 6) * c.pick([1, -1] as const),
        c.int(1, 4),
      ]
      const right = top < bottom ? '0' : top === bottom ? frac(a, cc) : a > 0 ? '+∞' : '−∞'
      return c.ask(
        `Quanto é ${lim('+∞', `(${leading(a, top, c.int(1, 9))}) / (${leading(cc, bottom, c.int(1, 9))})`)}?`,
        right,
        ['0', frac(a, cc), '+∞', '−∞'],
        top < bottom
          ? 'O grau de baixo é maior: o limite é 0.'
          : top === bottom
            ? `Graus iguais: ${dec(a)}/${cc} = ${frac(a, cc)}.`
            : `O grau de cima é maior e os coeficientes principais têm ${a > 0 ? 'o mesmo sinal' : 'sinais contrários'}: ${right}.`,
      )
    },
    (c) => {
      const [a, n] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(2, 5)]
      const sign = a * (n % 2 === 0 ? 1 : -1)
      return c.ask(
        `Quanto é ${lim('−∞', `(${leading(a, n, c.int(1, 9))})`)}?`,
        sign > 0 ? '+∞' : '−∞',
        ['+∞', '−∞', '0', dec(a)],
        `Manda ${dec(a)}x${sup(n)}; x${sup(n)} → ${n % 2 === 0 ? '+∞ (expoente par)' : '−∞ (expoente ímpar)'}, vezes ${dec(a)}: ${sign > 0 ? '+∞' : '−∞'}.`,
      )
    },
    (c) => {
      const [a, b, cc, d] = [c.int(1, 9), c.int(-9, 9), c.pick([1, 2, 4, 5] as const), c.int(1, 9)]
      return c.num(
        `Quanto é o limite da sucessão uₙ = (${poly([a, 0, b], 'n')}) / (${poly([cc, d, 0], 'n')})? (decimal)`,
        a / cc,
        `Graus iguais (2): ${a}/${cc} = ${dec(a / cc)}.`,
        0.001,
      )
    },
    (c) => {
      const [k, cc, n] = [c.int(1, 99), c.int(-9, 9), c.int(1, 3)]
      return c.num(
        `Quanto é ${lim('+∞', `(${dec(cc)} + ${k}/x${n === 1 ? '' : sup(n)})`)}?`,
        cc,
        `${k}/x${n === 1 ? '' : sup(n)} → 0, logo fica ${dec(cc)}.`,
      )
    },
    (c) => {
      const base = c.pick([0.5, 0.2, 0.9, 1.5, 2, 3, 10] as const)
      const right = base < 1 ? '0' : '+∞'
      return c.ask(
        `Quanto é ${lim('+∞', `${dec(base)}ˣ`)}?`,
        right,
        ['0', '+∞', dec(base), '1'],
        base < 1
          ? `0 < ${dec(base)} < 1: potências cada vez mais pequenas.`
          : `${dec(base)} > 1: potências cada vez maiores.`,
      )
    },
    (c) => {
      const [a, b, cc, d] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(-9, 9), c.int(1, 5), c.int(-9, 9)]
      return c.ask(
        `Qual é a assíntota horizontal do gráfico de f(x) = (${poly([a, b])}) / (${poly([cc, d])})?`,
        `y = ${frac(a, cc)}`,
        [`y = ${frac(b, d === 0 ? 1 : d)}`, `x = ${frac(-d, cc)}`, `y = ${frac(cc, a)}`, 'y = 0'],
        `${lim('±∞', 'f(x)')} = ${dec(a)}/${cc} = ${frac(a, cc)}.`,
      )
    },
    (c) => {
      const a = 2 * c.int(1, 9) * c.pick([1, -1] as const)
      return c.num(
        `Quanto é ${lim('+∞', `(√(x² ${a < 0 ? '−' : '+'} ${Math.abs(a)}x) − x)`)}?`,
        a / 2,
        `Conjugado: ${dec(a)}x / (√(x² ${a < 0 ? '−' : '+'} ${Math.abs(a)}x) + x); dividindo por x, ${dec(a)} / (1 + 1) = ${dec(a / 2)}.`,
      )
    },
    (c) => {
      const k = c.pick([1, 2, 3, -1, 0.5] as const)
      return c.num(
        `Sabendo que (1 + 1/n)ⁿ → e, quanto é o limite de (1 ${k < 0 ? '−' : '+'} ${dec(Math.abs(k))}/n)ⁿ? (2 casas decimais)`,
        two(Math.exp(k)),
        `(1 + k/n)ⁿ → eᵏ, aqui com k = ${dec(k)}: ≈ ${dec(two(Math.exp(k)))}.`,
        0.011,
      )
    },
  ],
})
