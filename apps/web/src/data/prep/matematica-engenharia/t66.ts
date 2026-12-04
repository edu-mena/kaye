import { dec, factor, lim, poly, raise, sup } from '../kit'
import { topic } from './topic'

// Topic 66: the limit laws. Theme from OpenStax Precalculus 2e (CC BY 4.0), section 12.2; written from scratch.

const two = (value: number) => Math.round(value * 100) / 100

export default topic({
  id: 't66',
  intro: [
    'Os limites portam-se bem com as operações. Se lim f = L e lim g = M (com x → a), então lim (f + g) = L + M, lim (f − g) = L − M, lim (c × f) = c × L, lim (f × g) = L × M e, se M ≠ 0, lim (f / g) = L / M. Também lim fⁿ = Lⁿ e lim √f = √L (com L ≥ 0).',
    'Daqui sai a regra prática: para polinómios, e para frações de polinómios cujo denominador não se anula em a, o limite calcula-se substituindo x por a. O mesmo vale para raízes, exponenciais e funções trigonométricas onde estão definidas.',
    'A substituição só falha quando dá uma expressão sem sentido, como 0/0 ou um número a dividir por 0. Esses casos têm regras próprias, nos tópicos seguintes.',
  ],
  rule: 'lim (f ± g) = L ± M · lim (c f) = c L · lim (f g) = L M · lim (f/g) = L/M se M ≠ 0 · lim fⁿ = Lⁿ · polinómios e frações (denominador ≠ 0): substituir.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'lim f = 3 e lim g = −2: lim (2f − g) = 6 + 2 = 8', note: 'Linearidade.' },
        { text: 'lim (x → 1) (x² + 3)/(x + 1) = 4/2 = 2', note: 'Denominador 2 ≠ 0: substituir.' },
        { text: 'lim (x → 5) √(x + 4) = √9 = 3', note: 'Raiz de um limite positivo.' },
        { text: 'lim f = 4 e lim g = 2: lim (f/g)² = 4', note: '(4/2)².' },
        {
          text: 'lim (x → 2) (x² − 4)/(x − 2) = 0/0 = 0?',
          note: 'Erro comum: 0/0 não é um número; é uma indeterminação.',
        },
      ],
    },
  ],
  points: [
    'Soma, produto e quociente de limites.',
    'Polinómios: substituir.',
    'Frações: substituir se o denominador ≠ 0.',
    '0/0 não é resposta.',
  ],
  quiz: [
    {
      prompt: 'Se lim f = 2 e lim g = 5, quanto é lim (f + g)?',
      options: ['7', '10', '3'],
      answer: 0,
    },
    {
      prompt: 'Se lim f = 6 e lim g = 3, quanto é lim (f/g)?',
      options: ['18', '2', '3'],
      answer: 1,
    },
    {
      prompt: 'Quanto é lim (x → 2) (x² + 1)?',
      options: ['4', '3', '5'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [p, q, a, b] = [c.int(-9, 9), c.int(-9, 9), c.int(2, 5), c.int(1, 4) * c.pick([1, -1] as const)]
      return c.num(
        `Com x → 1, lim f(x) = ${dec(p)} e lim g(x) = ${dec(q)}. Quanto é lim (${a}f(x) ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}g(x))?`,
        a * p + b * q,
        `${a} × ${factor(p)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} × ${factor(q)} = ${dec(a * p + b * q)}.`,
      )
    },
    (c) => {
      const [p, q] = [c.int(-9, 9), c.int(-9, 9)]
      return c.num(
        `Com x → 3, lim f(x) = ${dec(p)} e lim g(x) = ${dec(q)}. Quanto é lim (f(x) × g(x))?`,
        p * q,
        `${dec(p)} × ${factor(q)} = ${dec(p * q)}.`,
      )
    },
    (c) => {
      const [q, k] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(-9, 9)]
      return c.num(
        `Com x → 0, lim f(x) = ${dec(q * k)} e lim g(x) = ${dec(q)}. Quanto é lim (f(x) / g(x))?`,
        k,
        `lim g ≠ 0, logo ${dec(q * k)} / ${factor(q)} = ${dec(k)}.`,
      )
    },
    (c) => {
      const [p, n] = [c.int(-5, 5), c.int(2, 3)]
      return c.num(
        `Com x → 2, lim f(x) = ${dec(p)}. Quanto é lim (f(x))${n === 2 ? '²' : '³'}?`,
        p ** n,
        `${factor(p)}${n === 2 ? '²' : '³'} = ${dec(p ** n)}.`,
      )
    },
    (c) => {
      const [coefs, a] = [
        [c.int(1, 2) * c.pick([1, -1] as const), c.int(-4, 4), c.int(-6, 6), c.int(-9, 9)],
        c.int(-3, 3),
      ]
      const value = coefs.reduce((total, coef) => total * a + coef, 0)
      return c.num(
        `Quanto é ${lim(dec(a), `(${poly(coefs)})`)}?`,
        value,
        `Polinómio: substitui x por ${dec(a)}: ${dec(value)}.`,
      )
    },
    (c) => {
      const [p, q, r, s, a] = [c.int(1, 5), c.int(-9, 9), c.int(1, 4), c.int(-9, 9), c.int(-4, 4)]
      const bottom = r * a + s === 0 ? s + 1 : s
      const value = (p * a * a + q) / (r * a + bottom)
      return c.num(
        `Quanto é ${lim(dec(a), `(${poly([p, 0, q])}) / (${poly([r, bottom])})`)}? (2 casas decimais)`,
        two(value),
        `O denominador dá ${dec(r * a + bottom)} ≠ 0: substitui, ${dec(p * a * a + q)} / ${factor(r * a + bottom)} ≈ ${dec(two(value))}.`,
        0.011,
      )
    },
    (c) => {
      const [root, k, a] = [c.int(1, 9), c.int(1, 4), c.int(-5, 5)]
      const b = root * root - k * a
      return c.num(
        `Quanto é ${lim(dec(a), `√(${poly([k, b])})`)}?`,
        root,
        `${k === 1 ? '' : `${k} × `}${factor(a)}${b === 0 ? '' : ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}`} = ${root * root}, e √${root * root} = ${root}.`,
      )
    },
    (c) => {
      const [a, shift] = [c.int(-3, 6), c.int(-3, 3)]
      return c.num(
        `Quanto é ${lim(dec(a), `2${raise(poly([1, shift]))}`)}? (decimal)`,
        2 ** (a + shift),
        `Substitui: 2${sup(a + shift)} = ${dec(2 ** (a + shift))}.`,
        0.001,
      )
    },
    (c) => {
      const [p, q, k] = [c.int(1, 9), c.int(1, 9), c.int(2, 5)]
      return c.num(
        `Com x → a, lim f(x) = ${p * q} e lim g(x) = ${q}. Quanto é lim (f(x)/g(x) + ${k})²?`,
        (p + k) ** 2,
        `(${p * q}/${q} + ${k})² = ${p + k}² = ${(p + k) ** 2}.`,
      )
    },
  ],
})
