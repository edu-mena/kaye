import { dec, factor, lim, poly } from '../kit'
import { topic } from './topic'

// Topic 65: the idea of a limit and one-sided limits. Theme from OpenStax Precalculus 2e (CC BY 4.0), section 12.1;
// written from scratch.

/** "2x + 1 se x < 3; x² se x ≥ 3": a function in two pieces, split at a. */
const pieces = (left: string, right: string, a: number) =>
  `f(x) = ${left} se x < ${dec(a)} e f(x) = ${right} se x ≥ ${dec(a)}`

export default topic({
  id: 't65',
  intro: [
    'Dizer que lim (x → a) f(x) = L quer dizer que f(x) fica tão perto de L quanto se queira quando x está suficientemente perto de a, sem ser igual a a. O que acontece exatamente em x = a não conta: f(a) pode nem existir, ou ser outro número.',
    'Os limites laterais olham só para um lado: lim (x → a⁻) usa valores de x menores que a (pela esquerda) e lim (x → a⁺) valores maiores (pela direita). O limite existe se e só se os dois laterais existem e são iguais; se forem diferentes, o limite não existe.',
    'Nas funções definidas por ramos, cada limite lateral calcula-se com o ramo desse lado. E para funções «bem comportadas», como os polinómios, o limite é simplesmente o valor da função: substitui-se x por a.',
  ],
  rule: 'lim (x → a) f(x) = L: f(x) perto de L quando x perto de a (x ≠ a) · o limite existe ⇔ lim (x → a⁻) = lim (x → a⁺) · f(a) não interessa · polinómios: substituir.',
  extra: [
    {
      type: 'table',
      caption: 'f(x) = (x² − 1)/(x − 1) perto de x = 1 (em x = 1 não está definida)',
      head: ['x', '0,9', '0,99', '1,01', '1,1'],
      rows: [['f(x)', '1,9', '1,99', '2,01', '2,1']],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'A tabela mostra lim (x → 1) (x² − 1)/(x − 1) = 2', note: 'Apesar de f(1) não existir.' },
        { text: 'lim (x → 2) (x³ − x) = 8 − 2 = 6', note: 'Polinómio: substituir.' },
        {
          text: 'f(x) = x + 1 se x < 0 e x − 1 se x ≥ 0: laterais 1 e −1',
          note: 'Diferentes: o limite em 0 não existe.',
        },
        { text: 'lim (x → 3⁻) ⌊x⌋ = 2 e lim (x → 3⁺) ⌊x⌋ = 3', note: 'Parte inteira: salta nos inteiros.' },
        {
          text: 'f(2) = 5, logo lim (x → 2) f(x) = 5?',
          note: 'Erro comum: o limite não depende do valor em 2.',
        },
      ],
    },
  ],
  points: [
    'Limite: para onde vai f(x) quando x se aproxima de a.',
    'O valor f(a) não conta.',
    'Existe ⇔ laterais iguais.',
    'Ramos: cada lado com o seu ramo.',
  ],
  quiz: [
    { prompt: 'Quanto é lim (x → 3) (2x + 1)?', options: ['7', '6', '3'], answer: 0 },
    {
      prompt: 'Se lim (x → 1⁻) f(x) = 2 e lim (x → 1⁺) f(x) = 4, o limite em 1…',
      options: ['é 3', 'não existe', 'é 2'],
      answer: 1,
    },
    {
      prompt: 'O valor f(a) influencia lim (x → a) f(x)?',
      options: ['Sim, é sempre igual', 'Só se f for polinomial', 'Não'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m, b, a] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-9, 9), c.int(-5, 5)]
      const at = (x: number) => dec(Math.round((m * x + b) * 1000) / 1000)
      return c.num(
        `Uma função f, não definida em x = ${dec(a)}, toma estes valores: f(${dec(a - 0.1)}) = ${at(a - 0.1)}, f(${dec(a - 0.01)}) = ${at(a - 0.01)}, f(${dec(a + 0.01)}) = ${at(a + 0.01)}, f(${dec(a + 0.1)}) = ${at(a + 0.1)}. Qual parece ser ${lim(dec(a), 'f(x)')}?`,
        m * a + b,
        `Dos dois lados, os valores aproximam-se de ${dec(m * a + b)}.`,
      )
    },
    (c) => {
      const [coefs, a] = [[c.int(1, 3), c.int(-5, 5), c.int(-9, 9), c.int(-9, 9)], c.int(-3, 3)]
      const value = coefs.reduce((total, coef) => total * a + coef, 0)
      return c.num(
        `Quanto é ${lim(dec(a), `(${poly(coefs)})`)}?`,
        value,
        `É um polinómio: substitui x por ${dec(a)} e dá ${dec(value)}.`,
      )
    },
    (c) => {
      const [p, q, r, s, a] = [c.int(-5, 5), c.int(-9, 9), c.int(-5, 5), c.int(-9, 9), c.int(-4, 4)]
      return c.num(
        `Seja ${pieces(poly([p, q]), poly([r, s]), a)}. Quanto é ${lim(`${dec(a)}⁻`, 'f(x)')}?`,
        p * a + q,
        `Pela esquerda (x < ${dec(a)}) usa-se o 1.º ramo: ${dec(p)} × ${factor(a)} ${q < 0 ? '−' : '+'} ${Math.abs(q)} = ${dec(p * a + q)}.`,
      )
    },
    (c) => {
      const [p, q, a] = [c.int(-5, 5), c.int(-9, 9), c.int(-4, 4)]
      return c.num(
        `Seja ${pieces(poly([p, q]), poly([1, 0, q]), a)}. Quanto é ${lim(`${dec(a)}⁺`, 'f(x)')}?`,
        a * a + q,
        `Pela direita (x > ${dec(a)}) usa-se o 2.º ramo: ${factor(a)}² ${q < 0 ? '−' : '+'} ${Math.abs(q)} = ${dec(a * a + q)}.`,
      )
    },
    (c) => {
      const [p, a, d, exists] = [
        c.int(1, 5) * c.pick([1, -1] as const),
        c.int(-4, 4),
        c.int(-9, 9),
        c.int(0, 1) === 1,
      ]
      const left = p * a + d
      const s = left - a * a + (exists ? 0 : c.int(1, 5))
      return c.ask(
        `Seja ${pieces(poly([p, d]), poly([1, 0, s]), a)}. Existe ${lim(dec(a), 'f(x)')}?`,
        exists ? 'Sim' : 'Não',
        [exists ? 'Não' : 'Sim'],
        `Pela esquerda ${dec(left)}, pela direita ${dec(a * a + s)}: ${exists ? 'iguais, o limite existe' : 'diferentes, o limite não existe'}.`,
      )
    },
    (c) => {
      const [m, b, a, other] = [c.int(1, 6), c.int(-9, 9), c.int(-5, 5), c.int(1, 9)]
      const value = m * a + b
      return c.num(
        `f(x) = ${poly([m, b])} para x ≠ ${dec(a)} e f(${dec(a)}) = ${dec(value + other)}. Quanto é ${lim(dec(a), 'f(x)')}?`,
        value,
        `O valor em ${dec(a)} não conta: perto de ${dec(a)}, f(x) = ${poly([m, b])} aproxima-se de ${dec(value)}.`,
      )
    },
    (c) => {
      const [a, side] = [c.int(-6, 6), c.pick(['⁺', '⁻', ''] as const)]
      const right = side === '⁺' ? '1' : side === '⁻' ? '−1' : 'Não existe'
      return c.ask(
        `Quanto é ${lim(`${dec(a)}${side}`, `|${poly([1, -a])}| / (${poly([1, -a])})`)}?`,
        right,
        ['1', '−1', 'Não existe', '0'],
        `Para x > ${dec(a)} a fração vale 1, para x < ${dec(a)} vale −1${side === '' ? ': laterais diferentes, o limite não existe' : ''}.`,
      )
    },
    (c) => {
      const [left, gap, a] = [c.int(-9, 9), c.pick([0, 0, 1, 2, -3] as const), c.int(-5, 5)]
      const right = left + gap
      const answer = gap === 0 ? dec(left) : 'Não existe'
      return c.ask(
        `Sabe-se que ${lim(`${dec(a)}⁻`, 'f(x)')} = ${dec(left)} e ${lim(`${dec(a)}⁺`, 'f(x)')} = ${dec(right)}. Quanto é ${lim(dec(a), 'f(x)')}?`,
        answer,
        [dec(left), dec(right), dec((left + right) / 2), 'Não existe'],
        gap === 0
          ? 'Os laterais são iguais: o limite é esse valor.'
          : 'Os laterais são diferentes: o limite não existe.',
      )
    },
    (c) => {
      const [n, left] = [c.int(-5, 9), c.int(0, 1) === 1]
      return c.num(
        `⌊x⌋ é a parte inteira de x (o maior inteiro ≤ x). Quanto é ${lim(`${dec(n)}${left ? '⁻' : '⁺'}`, '⌊x⌋')}?`,
        left ? n - 1 : n,
        left
          ? `Logo abaixo de ${dec(n)} (por exemplo ${dec(n - 0.01)}), ⌊x⌋ = ${dec(n - 1)}.`
          : `Logo acima de ${dec(n)} (por exemplo ${dec(n + 0.01)}), ⌊x⌋ = ${dec(n)}.`,
      )
    },
  ],
})
