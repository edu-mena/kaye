import { dec, frac, trig } from '../kit'
import { topic } from './topic'

// Topic 45: the fundamental identities. Theme from OpenStax Algebra and Trigonometry 2e (CC BY 4.0), sections 7.3 and
// 9.1; written from scratch.

const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
] as const

export default topic({
  id: 't45',
  intro: [
    'No círculo trigonométrico, o ponto (cos x, sen x) está a distância 1 da origem. Pelo teorema de Pitágoras, sen² x + cos² x = 1 para qualquer ângulo: é a identidade fundamental. Escreve-se sen² x para (sen x)².',
    'Com ela, conhecendo o seno, encontra-se o cosseno (e vice-versa): cos x = ±√(1 − sen² x). O sinal escolhe-se pelo quadrante. A tangente é tg x = sen x / cos x, e dividindo a identidade por cos² x obtém-se 1 + tg² x = 1/cos² x.',
    'As identidades servem também para simplificar expressões: 1 − cos² x é sen² x, e (1 − cos² x)/sen x = sen x. Atenção às regras que não existem: sen(2x) não é 2 sen x, e sen(a + b) não é sen a + sen b.',
  ],
  rule: 'sen² x + cos² x = 1 · tg x = sen x / cos x · 1 + tg² x = 1/cos² x · o sinal escolhe-se pelo quadrante · sen 2x ≠ 2 sen x.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'sen x = 3/5, 1.º quadrante: cos x = √(1 − 9/25) = 4/5', note: 'Identidade fundamental.' },
        { text: 'sen x = 3/5, 2.º quadrante: cos x = −4/5', note: 'No 2.º quadrante o cosseno é negativo.' },
        { text: 'tg x = (3/5)/(4/5) = 3/4', note: 'Seno sobre cosseno.' },
        { text: '(1 − cos² x)/sen x = sen² x / sen x = sen x', note: 'Simplificar com a identidade.' },
        { text: 'sen 60° = 2 sen 30° = 1?', note: 'Erro comum: sen 60° = √3/2.' },
      ],
    },
  ],
  points: [
    'sen² x + cos² x = 1.',
    'cos x = ±√(1 − sen² x): o quadrante decide o sinal.',
    'tg x = sen x / cos x.',
    'sen 2x ≠ 2 sen x.',
  ],
  quiz: [
    { prompt: 'Quanto é sen² x + cos² x?', options: ['1', '0', '2'], answer: 0 },
    { prompt: 'tg x é igual a…', options: ['cos x / sen x', 'sen x / cos x', 'sen x × cos x'], answer: 1 },
    {
      prompt: 'Se sen x = 3/5 e x está no 1.º quadrante, quanto é cos x?',
      options: ['3/4', '−4/5', '4/5'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [[a, b, h], second] = [c.pick(TRIPLES), c.int(0, 1) === 1]
      return c.ask(
        `sen x = ${a}/${h} e x está no ${second ? '2.º' : '1.º'} quadrante. Quanto é cos x?`,
        frac(second ? -b : b, h),
        [frac(second ? b : -b, h), frac(a, h), frac(h - a, h)],
        `cos x = ±√(1 − ${a * a}/${h * h}) = ±${b}/${h}; no ${second ? '2.º quadrante é negativo' : '1.º quadrante é positivo'}.`,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      return c.ask(
        `cos x = ${b}/${h} e x está no 4.º quadrante. Quanto é sen x?`,
        frac(-a, h),
        [frac(a, h), frac(-b, h), frac(b, a)],
        `sen x = ±√(1 − ${b * b}/${h * h}) = ±${a}/${h}; no 4.º quadrante é negativo.`,
      )
    },
    (c) => {
      const [[a, b, h], third] = [c.pick(TRIPLES), c.int(0, 1) === 1]
      return c.ask(
        `sen x = ${third ? '−' : ''}${a}/${h} e x está no ${third ? '3.º' : '2.º'} quadrante. Quanto é tg x?`,
        frac(third ? a : -a, b),
        [frac(third ? -a : a, b), frac(b, a), frac(a, h)],
        `cos x = −${b}/${h} (${third ? '3.º' : '2.º'} quadrante); tg x = sen x / cos x = ${frac(third ? a : -a, b)}.`,
      )
    },
    (c) => {
      const k = c.int(-9, 9)
      return c.num(
        `Simplifica e calcula: sen² x + cos² x ${k < 0 ? '−' : '+'} ${Math.abs(k)}.`,
        1 + k,
        `sen² x + cos² x = 1, logo 1 ${k < 0 ? '−' : '+'} ${Math.abs(k)} = ${dec(1 + k)}.`,
      )
    },
    (c) => {
      const [a, , h] = c.pick(TRIPLES)
      return c.ask(
        `Se sen x = ${a}/${h}, quanto é (1 − cos² x)/sen x?`,
        frac(a, h),
        [frac(a * a, h * h), frac(h, a), '1'],
        `1 − cos² x = sen² x, e sen² x / sen x = sen x = ${a}/${h}.`,
      )
    },
    (c) => {
      const s = c.int(1, 9) / 10
      return c.num(
        `x está no 1.º quadrante e sen x = ${dec(s)}. Quanto é tg x × cos x?`,
        s,
        `tg x × cos x = (sen x / cos x) × cos x = sen x = ${dec(s)}.`,
        0.0001,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      return c.ask(
        `Se cos x = ${b}/${h}, quanto é 1 + tg² x?`,
        frac(h * h, b * b),
        [frac(a * a, b * b), frac(b * b, h * h), frac(h, b)],
        `1 + tg² x = 1/cos² x = ${h * h}/${b * b}.`,
      )
    },
    (c) => {
      const d = c.int(1, 9) / 10
      return c.num(
        `cos x = ${dec(d)}. Quanto é sen² x?`,
        1 - d * d,
        `sen² x = 1 − cos² x = 1 − ${dec(d * d)} = ${dec(Math.round((1 - d * d) * 1e4) / 1e4)}.`,
        0.0001,
      )
    },
    (c) => {
      const angle = c.pick([30, 45, 60] as const)
      return c.ask(
        `Quanto é sen(2 × ${angle}°)?`,
        trig('sen', 2 * angle),
        [angle === 30 ? '1' : `2 × ${trig('sen', angle)}`, trig('sen', angle), trig('cos', 2 * angle)],
        `2 × ${angle}° = ${2 * angle}° e sen ${2 * angle}° = ${trig('sen', 2 * angle)}; não é 2 × sen ${angle}°.`,
      )
    },
  ],
})
