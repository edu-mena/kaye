import { dec, lim, minusX, poly } from '../kit'
import { topic } from './topic'

// Topic 69: infinite limits and vertical asymptotes. Theme from OpenStax Precalculus 2e (CC BY 4.0), section 12.2, and
// College Algebra 2e, section 5.6; written from scratch.

const INFINITIES = ['+∞', '−∞', '0', 'Não existe'] as const

const infinity = (sign: number) => (sign > 0 ? '+∞' : '−∞')

export default topic({
  id: 't69',
  intro: [
    'Quando o denominador se aproxima de 0 e o numerador de um número diferente de 0, a fração cresce sem limite em valor absoluto: o limite é +∞ ou −∞. Escreve-se, por exemplo, lim (x → 0⁺) 1/x = +∞ e lim (x → 0⁻) 1/x = −∞.',
    'O sinal decide-se pelos sinais: o do numerador perto de a e o do denominador do lado de onde x vem. Com (x − a) em baixo, à direita de a é positivo e à esquerda negativo; com (x − a)² é positivo dos dois lados, por isso os dois laterais coincidem.',
    'Se pelo menos um limite lateral em a é infinito, a reta x = a é uma assíntota vertical do gráfico. Numa fração de polinómios simplificada, as assíntotas verticais estão nos zeros do denominador; se um zero se cancela com o numerador, aí há um «buraco», não uma assíntota.',
  ],
  rule: 'número ≠ 0 / (algo → 0): limite ±∞ · sinal: numerador × lado do denominador · lateral infinito em a ⇒ assíntota x = a · zero que se cancela: buraco, não assíntota.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'lim (x → 2⁺) 3/(x − 2) = +∞', note: '3 > 0 e x − 2 → 0 por valores positivos.' },
        { text: 'lim (x → 2⁻) 3/(x − 2) = −∞', note: 'Pela esquerda, x − 2 < 0.' },
        { text: 'lim (x → 1) −5/(x − 1)² = −∞', note: 'O quadrado é positivo dos dois lados.' },
        {
          text: 'f(x) = (x − 3)/((x − 3)(x + 2)): assíntota só em x = −2',
          note: 'x = 3 cancela-se: buraco.',
        },
        { text: 'lim (x → 0) 1/x = +∞?', note: 'Erro comum: os laterais são +∞ e −∞; o limite não existe.' },
      ],
    },
  ],
  points: [
    'Número ≠ 0 sobre 0: infinito.',
    'Sinal: numerador e lado de onde x vem.',
    'Quadrado em baixo: mesmo sinal dos dois lados.',
    'Assíntota vertical: zero do denominador que não se cancela.',
  ],
  quiz: [
    { prompt: 'Quanto é lim (x → 0⁺) 1/x?', options: ['+∞', '−∞', '0'], answer: 0 },
    {
      prompt: 'Qual é a assíntota vertical de f(x) = 2/(x − 5)?',
      options: ['y = 5', 'x = 5', 'x = 2'],
      answer: 1,
    },
    { prompt: 'Quanto é lim (x → 0) 1/x²?', options: ['0', 'Não existe', '+∞'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [k, a, right] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(-6, 6), c.int(0, 1) === 1]
      const sign = k * (right ? 1 : -1)
      return c.ask(
        `Quanto é ${lim(`${dec(a)}${right ? '⁺' : '⁻'}`, `${dec(k)}/(${minusX(a)})`)}?`,
        infinity(sign),
        [...INFINITIES],
        `O numerador é ${k > 0 ? 'positivo' : 'negativo'} e ${minusX(a)} → 0 por valores ${right ? 'positivos' : 'negativos'}: ${infinity(sign)}.`,
      )
    },
    (c) => {
      const [k, a] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(-6, 6)]
      return c.ask(
        `Quanto é ${lim(dec(a), `${dec(k)}/(${minusX(a)})²`)}?`,
        infinity(k),
        [...INFINITIES],
        `(${minusX(a)})² > 0 dos dois lados e o numerador é ${k > 0 ? 'positivo' : 'negativo'}: ${infinity(k)}.`,
      )
    },
    (c) => {
      const [k, a] = [c.int(1, 9), c.int(-6, 6)]
      return c.ask(
        `Quanto é ${lim(dec(a), `${k}/(${minusX(a)})`)}?`,
        'Não existe',
        [...INFINITIES],
        `Pela direita dá +∞ e pela esquerda −∞: os laterais são diferentes, o limite não existe.`,
      )
    },
    (c) => {
      const [p, q, a] = [c.int(1, 5), c.int(-9, 9), c.int(-8, 8)]
      const top = p * a + q === 0 ? q + 1 : q
      return c.num(
        `A função f(x) = (${poly([p, top])}) / (${minusX(a)}) tem uma assíntota vertical x = k. Quanto é k?`,
        a,
        `O denominador anula-se em x = ${dec(a)} e o numerador aí vale ${dec(p * a + top)} ≠ 0: assíntota x = ${dec(a)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(-6, 6), c.int(-6, 6)]
      const other = b === a ? b + 1 : b
      return c.ask(
        `Onde tem assíntota vertical f(x) = (${minusX(a)}) / ((${minusX(a)})(${minusX(other)}))?`,
        `x = ${dec(other)}`,
        [`x = ${dec(a)}`, `x = ${dec(a)} e x = ${dec(other)}`, 'Não tem'],
        `Simplifica: 1/(${minusX(other)}), para x ≠ ${dec(a)}. Em x = ${dec(a)} há um buraco; a assíntota é x = ${dec(other)}.`,
      )
    },
    (c) => {
      const base = c.pick([2, 10, 3] as const)
      const name = base === 10 ? 'log x' : `log${base === 2 ? '₂' : '₃'} x`
      return c.ask(
        `Quanto é ${lim('0⁺', name)}?`,
        '−∞',
        [...INFINITIES],
        `Para x pequenos e positivos o logaritmo é muito negativo (${name.replace(' x', '')} 0,001 < 0): −∞. O eixo dos yy é assíntota vertical.`,
      )
    },
    (c) => {
      const [a, top, right] = [c.int(-5, 5), c.int(1, 9) * c.pick([1, -1] as const), c.int(0, 1) === 1]
      const shift = top - a
      const sign = top * (right ? -1 : 1)
      return c.ask(
        `Quanto é ${lim(`${dec(a)}${right ? '⁺' : '⁻'}`, `(${poly([1, shift])}) / (${dec(a)} − x)`)}?`,
        infinity(sign),
        [...INFINITIES],
        `O numerador tende para ${dec(top)}; ${dec(a)} − x é ${right ? 'negativo' : 'positivo'} quando x vem pela ${right ? 'direita' : 'esquerda'}: ${infinity(sign)}.`,
      )
    },
    (c) => {
      const [a, plus] = [c.int(1, 9), c.int(0, 1) === 1]
      return c.num(
        `Quantas assíntotas verticais tem f(x) = 1/(x² ${plus ? '+' : '−'} ${a * a})?`,
        plus ? 0 : 2,
        plus
          ? `x² + ${a * a} > 0 nunca se anula: nenhuma.`
          : `x² − ${a * a} = 0 em x = ${a} e x = −${a}: duas.`,
      )
    },
    (c) => {
      const left = c.int(0, 1) === 1
      return c.ask(
        `Quanto é ${lim(`90°${left ? '⁻' : '⁺'}`, 'tg x')}?`,
        left ? '+∞' : '−∞',
        [...INFINITIES],
        `tg x = sen x / cos x; perto de 90°, sen x ≈ 1 e cos x → 0 por valores ${left ? 'positivos' : 'negativos'}: ${left ? '+∞' : '−∞'}.`,
      )
    },
  ],
})
