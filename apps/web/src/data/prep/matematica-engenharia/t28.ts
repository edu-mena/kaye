import { dec, minusX, poly } from '../kit'
import { topic } from './topic'

// Topic 28: sum and product of the roots, and factoring a quadratic. Theme from College Algebra 2e (CC BY 4.0),
// sections 1.5 and 2.5; written from scratch.

/** Two different integer roots, smallest first. */
function pair(c: { int: (min: number, max: number) => number }): [number, number] {
  const r = c.int(-7, 6)
  return [r, r + c.int(1, 7)]
}

export default topic({
  id: 't28',
  intro: [
    'Se x₁ e x₂ são as raízes de ax² + bx + c = 0, então a soma é S = x₁ + x₂ = −b/a e o produto é P = x₁ × x₂ = c/a. Com a = 1, fica x² − Sx + P = 0: os coeficientes "escondem" as raízes.',
    'Daqui sai a fatorização: ax² + bx + c = a(x − x₁)(x − x₂). Assim, x² − 5x + 6 = (x − 2)(x − 3), porque 2 + 3 = 5 e 2 × 3 = 6. Para equações simples, procurar dois números com essa soma e esse produto é mais rápido do que a fórmula resolvente.',
    'A fatorização serve também para simplificar frações: (x² − 5x + 6)/(x − 2) = x − 3, para x ≠ 2. E para construir uma equação com raízes dadas: com raízes 1 e −4, S = −3 e P = −4, logo x² + 3x − 4 = 0.',
  ],
  rule: 'S = x₁ + x₂ = −b/a · P = x₁ × x₂ = c/a · ax² + bx + c = a(x − x₁)(x − x₂) · com a = 1: x² − Sx + P.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'x² − 7x + 10: S = 7 e P = 10, raízes 2 e 5', note: 'Dois números de soma 7 e produto 10.' },
        { text: 'x² + x − 12 = (x + 4)(x − 3)', note: 'Raízes −4 e 3: S = −1, P = −12.' },
        { text: '2x² − 8x + 6 = 2(x − 1)(x − 3)', note: 'Não esquecer o a à frente.' },
        { text: 'Raízes 1 e −4: x² + 3x − 4 = 0', note: 'x² − Sx + P, com S = −3 e P = −4.' },
        {
          text: 'x² − 5x + 6 = (x + 2)(x + 3)?',
          note: 'Erro comum: as raízes são 2 e 3, os fatores x − 2 e x − 3.',
        },
      ],
    },
  ],
  points: [
    'Soma = −b/a; produto = c/a.',
    'a = 1: x² − Sx + P.',
    'Fatorização: a(x − x₁)(x − x₂), com o a à frente.',
    'A raiz r dá o fator x − r, não x + r.',
  ],
  quiz: [
    { prompt: 'Qual é a soma das raízes de x² − 7x + 10 = 0?', options: ['7', '−7', '10'], answer: 0 },
    { prompt: 'Qual é o produto das raízes de x² − 7x + 10 = 0?', options: ['7', '10', '−10'], answer: 1 },
    {
      prompt: 'Fatoriza x² − 5x + 6.',
      options: ['(x + 2)(x + 3)', '(x − 1)(x − 6)', '(x − 2)(x − 3)'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [[r, s], a] = [pair(c), c.int(1, 4)]
      return c.num(
        `Qual é a soma das raízes de ${poly([a, -a * (r + s), a * r * s])} = 0?`,
        r + s,
        `S = −b/a = ${dec(a * (r + s))}/${a} = ${dec(r + s)}.`,
      )
    },
    (c) => {
      const [[r, s], a] = [pair(c), c.int(1, 4)]
      return c.num(
        `Qual é o produto das raízes de ${poly([a, -a * (r + s), a * r * s])} = 0?`,
        r * s,
        `P = c/a = ${dec(a * r * s)}/${a} = ${dec(r * s)}.`,
      )
    },
    (c) => {
      const [r, s] = pair(c)
      return c.ask(
        `Fatoriza ${poly([1, -(r + s), r * s])}.`,
        `(${minusX(r)})(${minusX(s)})`,
        [
          `(${minusX(-r)})(${minusX(-s)})`,
          `(${minusX(r)})(${minusX(-s)})`,
          `(${minusX(r + s)})(${minusX(r * s)})`,
        ],
        `As raízes são ${dec(r)} e ${dec(s)} (soma ${dec(r + s)}, produto ${dec(r * s)}).`,
      )
    },
    (c) => {
      const [[r, s], a] = [pair(c), c.int(2, 5)]
      return c.ask(
        `Fatoriza ${poly([a, -a * (r + s), a * r * s])}.`,
        `${a}(${minusX(r)})(${minusX(s)})`,
        [
          `(${minusX(r)})(${minusX(s)})`,
          `${a}(${minusX(-r)})(${minusX(-s)})`,
          `(${poly([a, -r])})(${minusX(s)})`,
        ],
        `Põe ${a} em evidência: ${a}(${poly([1, -(r + s), r * s])}), e as raízes são ${dec(r)} e ${dec(s)}.`,
      )
    },
    (c) => {
      const [r, s] = pair(c)
      return c.ask(
        `Que equação tem as soluções ${dec(r)} e ${dec(s)}?`,
        `${poly([1, -(r + s), r * s])} = 0`,
        [
          `${poly([1, r + s, r * s])} = 0`,
          `${poly([1, -(r + s), -r * s])} = 0`,
          `${poly([1, -r * s, r + s])} = 0`,
        ],
        `x² − Sx + P = 0, com S = ${dec(r + s)} e P = ${dec(r * s)}.`,
      )
    },
    (c) => {
      const r = c.int(1, 9)
      const s = r + c.int(1, 9)
      return c.num(
        `Dois números têm soma ${r + s} e produto ${r * s}. Qual é o maior?`,
        s,
        `São as raízes de ${poly([1, -(r + s), r * s])} = 0: ${r} e ${s}.`,
      )
    },
    (c) => {
      const a = c.int(1, 9) * c.pick([1, -1] as const)
      return c.ask(
        `Simplifica (${poly([1, 0, -a * a])})/(${minusX(a)}), com x ≠ ${dec(a)}.`,
        minusX(-a),
        [minusX(a), poly([1, 0, -a]), `${poly([1, 0, 0])}`],
        `x² − ${a * a} = (${minusX(a)})(${minusX(-a)}); corta-se o fator ${minusX(a)}.`,
      )
    },
    (c) => {
      const [r, s] = pair(c)
      const first = r === 0 ? s : r
      const other = r === 0 ? r : s
      return c.num(
        `${dec(first)} é raiz de ${poly([1, -(r + s), r * s])} = 0. Qual é a outra?`,
        other,
        `A soma das raízes é ${dec(r + s)}: a outra é ${dec(r + s)} − (${dec(first)}) = ${dec(other)}.`,
      )
    },
    (c) => {
      const [r, s] = pair(c)
      return c.ask(
        `Simplifica (${poly([1, -(r + s), r * s])})/(${minusX(r)}), com x ≠ ${dec(r)}.`,
        minusX(s),
        [minusX(-s), minusX(r), poly([1, -(r + s)])],
        `${poly([1, -(r + s), r * s])} = (${minusX(r)})(${minusX(s)}); corta-se ${minusX(r)}.`,
      )
    },
  ],
})
