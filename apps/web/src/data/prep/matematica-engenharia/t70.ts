import { dec, frac, lim, raise, sup } from '../kit'
import { topic } from './topic'

// Topic 70: notable limits (sin x / x, exponential and logarithm). Written from scratch by Kayé; standard results of
// calculus, stated without proof.

const two = (value: number) => Math.round(value * 100) / 100

/** "3x", or "x" for 1. */
const times = (k: number) => (k === 1 ? 'x' : `${k}x`)

export default topic({
  id: 't70',
  intro: [
    'Alguns limites 0/0 aparecem tantas vezes que se guardam de cor. O mais famoso: lim (x → 0) sen x / x = 1, com x em radianos. Quer dizer que, para ângulos pequenos, sen x ≈ x, uma aproximação que a Física usa no pêndulo.',
    'Para as exponenciais e logaritmos: lim (x → 0) (eˣ − 1)/x = 1 e lim (x → 0) ln(1 + x)/x = 1. E o número e aparece como lim (n → ∞) (1 + 1/n)ⁿ ≈ 2,718.',
    'Com uma mudança de variável estendem-se a muitos casos: sen(kx)/x = k × sen(kx)/(kx) → k; (eᵏˣ − 1)/x → k; ln(1 + kx)/x → k. Para sen(ax)/sen(bx), divide-se em cima e em baixo por x: → a/b.',
  ],
  rule: 'lim (x → 0) sen x / x = 1 · (eˣ − 1)/x → 1 · ln(1 + x)/x → 1 · sen(kx)/x → k · (eᵏˣ − 1)/x → k · sen(ax)/sen(bx) → a/b · (1 + 1/n)ⁿ → e.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'lim (x → 0) sen(5x)/x = 5', note: '5 × sen(5x)/(5x).' },
        { text: 'lim (x → 0) sen(3x)/sen(2x) = 3/2', note: 'Dividir por x em cima e em baixo.' },
        { text: 'lim (x → 0) (e²ˣ − 1)/x = 2', note: 'Mudança de variável y = 2x.' },
        { text: 'lim (x → 0) (1 − cos x)/x² = 1/2', note: 'Multiplicar pelo conjugado 1 + cos x.' },
        {
          text: 'lim (x → 0) sen(5x)/x = 1?',
          note: 'Erro comum: só dá 1 quando o ângulo e o denominador são iguais.',
        },
      ],
    },
  ],
  points: [
    'sen x / x → 1 (radianos).',
    'sen(kx)/x → k.',
    '(eᵏˣ − 1)/x → k; ln(1 + kx)/x → k.',
    '(1 + 1/n)ⁿ → e.',
  ],
  quiz: [
    { prompt: 'Quanto é lim (x → 0) sen x / x?', options: ['1', '0', 'Não existe'], answer: 0 },
    { prompt: 'Quanto é lim (x → 0) sen(4x)/x?', options: ['1', '4', '1/4'], answer: 1 },
    { prompt: 'Quanto é lim (x → 0) (eˣ − 1)/x?', options: ['e', '0', '1'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const k = c.int(2, 12)
      return c.num(
        `Quanto é ${lim('0', `sen(${times(k)})/x`)}?`,
        k,
        `${k} × sen(${times(k)})/(${times(k)}) → ${k} × 1 = ${k}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(1, 9), c.int(2, 9)]
      return c.ask(
        `Quanto é ${lim('0', `sen(${times(a)})/sen(${times(b)})`)}?`,
        frac(a, b),
        [frac(b, a), '1', frac(a * a, b * b)],
        `Divide por x em cima e em baixo: ${a} / ${b} = ${frac(a, b)}.`,
      )
    },
    (c) => {
      const k = c.int(2, 9)
      return c.num(
        `Quanto é ${lim('0', `(e${raise(times(k))} − 1)/x`)}?`,
        k,
        `Com y = ${k}x: ${k} × (eʸ − 1)/y → ${k}.`,
      )
    },
    (c) => {
      const k = c.int(2, 9)
      return c.num(
        `Quanto é ${lim('0', `ln(1 + ${times(k)})/x`)}?`,
        k,
        `${k} × ln(1 + ${k}x)/(${k}x) → ${k} × 1 = ${k}.`,
      )
    },
    (c) => {
      const [k, m] = [c.int(1, 6), c.int(2, 6)]
      return c.ask(
        `Quanto é ${lim('0', `sen(${times(k)})/(${m}x)`)}?`,
        frac(k, m),
        [frac(m, k), String(k), frac(1, m)],
        `sen(${times(k)})/x → ${k}; a dividir por ${m}: ${frac(k, m)}.`,
      )
    },
    (c) => {
      const k = c.int(1, 5)
      return c.ask(
        `Quanto é ${lim('0', `(1 − cos(${times(k)}))/x²`)}?`,
        frac(k * k, 2),
        [frac(k, 2), frac(1, 2 * k * k), String(k * k)],
        `(1 − cos y)/y² → 1/2 com y = ${times(k)}; y² = ${k * k}x², logo ${k * k} × 1/2 = ${frac(k * k, 2)}.`,
      )
    },
    (c) => {
      const k = c.int(2, 9)
      return c.num(
        `Quanto é ${lim('0', `tg(${times(k)})/x`)}?`,
        k,
        `tg y = sen y / cos y, e com y = ${times(k)}: ${k} × (sen y / y) × (1 / cos y) → ${k} × 1 × 1 = ${k}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(1, 6), c.int(1, 6)]
      return c.ask(
        `Quanto é ${lim('0', `(e${raise(times(a))} − 1)/sen(${times(b)})`)}?`,
        frac(a, b),
        [frac(b, a), '1', frac(a + 1, b)],
        `Divide por x: (e${raise(times(a))} − 1)/x → ${a} e sen(${times(b)})/x → ${b}: ${frac(a, b)}.`,
      )
    },
    (c) => {
      const n = c.pick([10, 100, 1000, 10000] as const)
      return c.num(
        `Calcula (1 + 1/${n})${sup(n)}, que se aproxima de e quando o expoente cresce. (2 casas decimais)`,
        two((1 + 1 / n) ** n),
        `(1 + 1/${n})${sup(n)} ≈ ${dec(two((1 + 1 / n) ** n))}; e ≈ 2,72.`,
        0.011,
      )
    },
  ],
})
