import { dec, factor, frac, lim, minusX, poly } from '../kit'
import { topic } from './topic'

// Topic 67: the indeterminate form 0/0. Theme from OpenStax Precalculus 2e (CC BY 4.0), section 12.2; written from
// scratch.

/** (x − a)(x − b) expanded. */
const product = (a: number, b: number) => poly([1, -(a + b), a * b])

export default topic({
  id: 't67',
  intro: [
    'Quando a substituição dá 0/0, o limite pode ser qualquer número (ou nem existir): 0/0 é uma indeterminação, não uma resposta. É preciso transformar a expressão antes. Se um polinómio se anula em a, então (x − a) é um fator dele; fatoriza-se em cima e em baixo e simplifica-se o fator comum, que só incomodava em x = a.',
    'Fatorizações que resolvem quase tudo: x² − a² = (x − a)(x + a); x³ − a³ = (x − a)(x² + ax + a²); um trinómio com raízes a e b é (x − a)(x − b). Com raízes quadradas, multiplica-se em cima e em baixo pelo conjugado: (√x − 3)(√x + 3) = x − 9.',
    'Uma expressão como ((a + h)² − a²)/h, com h → 0, é exatamente deste tipo, e é o primeiro passo das derivadas. Se a substituição der um número a dividir por 0 (não 0/0), já não é indeterminação: o limite é infinito ou não existe.',
  ],
  rule: '0/0 é indeterminação · fatorizar e simplificar (x − a) · x² − a² = (x − a)(x + a) · x³ − a³ = (x − a)(x² + ax + a²) · raízes: multiplicar pelo conjugado.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'lim (x → 3) (x² − 9)/(x − 3) = lim (x + 3) = 6', note: 'Diferença de quadrados.' },
        { text: 'lim (x → 2) (x² − 5x + 6)/(x − 2) = lim (x − 3) = −1', note: 'Raízes 2 e 3.' },
        { text: 'lim (x → 9) (√x − 3)/(x − 9) = lim 1/(√x + 3) = 1/6', note: 'Conjugado.' },
        { text: 'lim (h → 0) ((2 + h)² − 4)/h = lim (4 + h) = 4', note: 'Desenvolver e simplificar h.' },
        { text: 'lim (x → 3) (x² − 9)/(x − 3) = 0/0 = 1?', note: 'Erro comum: 0/0 não vale 1, nem 0.' },
      ],
    },
  ],
  points: [
    '0/0: indeterminação, é preciso trabalhar.',
    'Se p(a) = 0, (x − a) é fator de p.',
    'Raízes: conjugado.',
    'Número/0: não é 0/0.',
  ],
  quiz: [
    { prompt: 'Quanto é lim (x → 2) (x² − 4)/(x − 2)?', options: ['4', '0', 'Não existe'], answer: 0 },
    {
      prompt: 'Substituir x por a deu 0/0. Isto quer dizer que…',
      options: ['o limite é 0', 'é preciso simplificar primeiro', 'o limite não existe'],
      answer: 1,
    },
    { prompt: 'Qual é o conjugado de √x − 5?', options: ['5 − √x', '√x − 5', '√x + 5'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const a = c.int(1, 12) * c.pick([1, -1] as const)
      return c.num(
        `Quanto é ${lim(dec(a), `(x² − ${a * a}) / (${minusX(a)})`)}?`,
        2 * a,
        `(x² − ${a * a}) = (${minusX(a)})(${minusX(-a)}); simplifica e substitui: ${dec(a)} + ${factor(a)} = ${dec(2 * a)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(-6, 6), c.int(-6, 6)]
      return c.num(
        `Quanto é ${lim(dec(a), `(${product(a, b)}) / (${minusX(a)})`)}?`,
        a - b,
        `As raízes do numerador são ${dec(a)} e ${dec(b)}: (${minusX(a)})(${minusX(b)}) / (${minusX(a)}) = ${minusX(b)} → ${dec(a)} − ${factor(b)} = ${dec(a - b)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(1, 6) * c.pick([1, -1] as const), c.int(-6, 6)]
      const other = b === -a ? b + 1 : b
      return c.ask(
        `Quanto é ${lim(dec(a), `(${product(a, other)}) / (x² − ${a * a})`)}?`,
        frac(a - other, 2 * a),
        [frac(a + other, 2 * a), frac(a - other, a), 'Não existe'],
        `(${minusX(a)})(${minusX(other)}) / ((${minusX(a)})(${minusX(-a)})) = (${minusX(other)}) / (${minusX(-a)}) → ${frac(a - other, 2 * a)}.`,
      )
    },
    (c) => {
      const a = c.int(1, 6) * c.pick([1, -1] as const)
      return c.num(
        `Quanto é ${lim(dec(a), `(x³ ${a < 0 ? '+' : '−'} ${Math.abs(a ** 3)}) / (${minusX(a)})`)}?`,
        3 * a * a,
        `x³ − a³ = (x − a)(x² + ax + a²); simplifica e substitui: ${a * a} + ${a * a} + ${a * a} = ${3 * a * a}.`,
      )
    },
    (c) => {
      const k = c.int(1, 9)
      return c.ask(
        `Quanto é ${lim(dec(k * k), `(√x − ${k}) / (x − ${k * k})`)}?`,
        frac(1, 2 * k),
        [frac(1, k), frac(2, k), '0'],
        `Multiplica pelo conjugado √x + ${k}: fica 1/(√x + ${k}) → 1/(${k} + ${k}) = ${frac(1, 2 * k)}.`,
      )
    },
    (c) => {
      const [q, p] = [c.int(1, 6), c.int(-9, 9)]
      const a = q * q - p
      return c.ask(
        `Quanto é ${lim(dec(a), `(√(${poly([1, p])}) − ${q}) / (${minusX(a)})`)}?`,
        frac(1, 2 * q),
        [frac(1, q), frac(q, 2), '0'],
        `Em x = ${dec(a)}, √${q * q} − ${q} = 0: 0/0. Conjugado: (${poly([1, p])} − ${q * q}) / ((${minusX(a)})(√(${poly([1, p])}) + ${q})) = 1/(√(${poly([1, p])}) + ${q}) → 1/${2 * q}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(1, 5)]
      return c.num(
        `Quanto é ${lim('0', `(${poly([b, -b * a, 0])}) / x`)}?`,
        -b * a,
        `Põe x em evidência: x(${poly([b, -b * a])}) / x = ${poly([b, -b * a])} → ${dec(-b * a)}.`,
      )
    },
    (c) => {
      const a = c.int(1, 9) * c.pick([1, -1] as const)
      return c.num(
        `Quanto é lim (h → 0) ((${dec(a)} + h)² − ${a * a}) / h?`,
        2 * a,
        `Desenvolve: (${a * a} + ${dec(2 * a)}h + h² − ${a * a}) / h = ${dec(2 * a)} + h → ${dec(2 * a)}.`,
      )
    },
    (c) => {
      const [a, kind] = [c.int(-5, 5), c.pick(['zero', 'number', 'plain'] as const)]
      const top = poly([1, 0, (kind === 'zero' ? 0 : 1) - a * a])
      const bottom = kind === 'plain' ? poly([1, -a + 1]) : minusX(a)
      const right =
        kind === 'zero'
          ? 'Indeterminação 0/0'
          : kind === 'number'
            ? 'Número ≠ 0 a dividir por 0'
            : 'Um número: basta substituir'
      return c.ask(
        `Ao substituir x por ${dec(a)} em (${top}) / (${bottom}), o que se obtém?`,
        right,
        ['Indeterminação 0/0', 'Número ≠ 0 a dividir por 0', 'Um número: basta substituir'],
        `O numerador dá ${kind === 'zero' ? 0 : 1} e o denominador ${kind === 'plain' ? 1 : 0}.`,
      )
    },
  ],
})
