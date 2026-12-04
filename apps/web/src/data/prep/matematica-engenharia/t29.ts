import { dec, FLIP, poly, STRICT, type Op } from '../kit'
import { topic } from './topic'

// Topic 29: quadratic inequalities. Theme from College Algebra 2e (CC BY 4.0), section 2.7 and chapter 5; written from
// scratch.

const OPS: readonly Op[] = ['<', '≤', '>', '≥']

/** Where a(x − r)(x − s) op 0, with r < s. */
function solve(a: number, op: Op, r: number, s: number): string {
  const strict = op === '<' || op === '>'
  const negative = op === '<' || op === '≤'
  if (negative === a > 0) return strict ? `]${dec(r)}, ${dec(s)}[` : `[${dec(r)}, ${dec(s)}]`
  return strict ? `]−∞, ${dec(r)}[ ∪ ]${dec(s)}, +∞[` : `]−∞, ${dec(r)}] ∪ [${dec(s)}, +∞[`
}

export default topic({
  id: 't29',
  intro: [
    'Para resolver uma inequação do 2.º grau, como x² − 5x + 6 < 0, não se mexe no sinal como numa equação: olha-se para a parábola. Primeiro encontram-se as raízes (aqui, 2 e 3); depois, pela concavidade, vê-se onde a parábola fica acima ou abaixo do eixo dos x.',
    'Com a > 0 (abre para cima), a parábola é negativa ENTRE as raízes e positiva FORA delas. Com a < 0, é o contrário. Assim, x² − 5x + 6 < 0 ⇔ x ∈ ]2, 3[ e x² − 5x + 6 ≥ 0 ⇔ x ∈ ]−∞, 2] ∪ [3, +∞[.',
    'Sem raízes reais (Δ < 0), a parábola fica toda de um lado: x² + 1 > 0 é verdade para todo o x (ℝ), e x² + 1 < 0 nunca (∅). Atenção a x² < 9: a resposta é −3 < x < 3, e não só x < 3.',
  ],
  rule: 'Raízes, depois concavidade · a > 0: negativa entre as raízes, positiva fora · a < 0: ao contrário · < e > excluem as raízes; ≤ e ≥ incluem.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'x² − 5x + 6 < 0 ⇔ x ∈ ]2, 3[', note: 'a > 0: negativa entre as raízes.' },
        { text: 'x² − 4 ≥ 0 ⇔ x ∈ ]−∞, −2] ∪ [2, +∞[', note: 'Positiva fora das raízes, com elas.' },
        { text: '−x² + 2x + 3 > 0 ⇔ x ∈ ]−1, 3[', note: 'a < 0: positiva entre as raízes.' },
        { text: '(x − 1)² > 0 ⇔ x ∈ ℝ \\ {1}', note: 'Só se anula em 1.' },
        { text: 'x² < 9 ⇔ x < 3?', note: 'Erro comum: tirar a raiz e esquecer o −3; é ]−3, 3[.' },
      ],
    },
  ],
  points: [
    'Encontra as raízes e olha para a concavidade.',
    'a > 0: abaixo do eixo entre as raízes.',
    'a < 0: acima do eixo entre as raízes.',
    'Δ < 0: ℝ ou ∅, conforme o sinal pedido.',
  ],
  quiz: [
    { prompt: 'Resolve x² − 1 < 0.', options: [']−1, 1[', ']−∞, 1[', ']1, +∞['], answer: 0 },
    { prompt: 'Resolve x² + 4 > 0.', options: ['∅', 'ℝ', ']−2, 2['], answer: 1 },
    {
      prompt: 'Resolve x(x − 3) ≥ 0.',
      options: ['[0, 3]', ']0, 3[', ']−∞, 0] ∪ [3, +∞['],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [r, op] = [c.int(-6, 4), c.pick(OPS)]
      const s = r + c.int(1, 6)
      return c.ask(
        `Resolve ${poly([1, -(r + s), r * s])} ${op} 0.`,
        solve(1, op, r, s),
        [solve(1, FLIP[op], r, s), solve(1, STRICT[op], r, s), solve(1, op, -s, -r)],
        `Raízes ${dec(r)} e ${dec(s)}, concavidade para cima: negativa entre elas, positiva fora.`,
      )
    },
    (c) => {
      const [r, op, a] = [c.int(-6, 4), c.pick(OPS), -c.int(1, 3)]
      const s = r + c.int(1, 6)
      return c.ask(
        `Resolve ${poly([a, -a * (r + s), a * r * s])} ${op} 0.`,
        solve(a, op, r, s),
        [solve(-a, op, r, s), solve(a, STRICT[op], r, s), solve(a, op, -s, -r)],
        `Raízes ${dec(r)} e ${dec(s)}, mas a = ${dec(a)} < 0: positiva entre as raízes, negativa fora.`,
      )
    },
    (c) => {
      const [k, positive] = [c.int(1, 9), c.int(0, 1) === 1]
      return c.ask(
        `Resolve ${poly([1, 0, k])} ${positive ? '>' : '<'} 0.`,
        positive ? 'ℝ' : '∅',
        [positive ? '∅' : 'ℝ', `]${dec(-k)}, ${k}[`, `]−∞, ${dec(-k)}[`],
        `x² + ${k} é sempre positivo (x² ≥ 0): ${positive ? 'todo o x serve' : 'nenhum x serve'}.`,
      )
    },
    (c) => {
      const [r, positive] = [c.int(-6, 6), c.int(0, 1) === 1]
      return c.ask(
        `Resolve (${poly([1, -r])})² ${positive ? '>' : '≤'} 0.`,
        positive ? `ℝ \\ {${dec(r)}}` : `{${dec(r)}}`,
        [positive ? 'ℝ' : '∅', positive ? `{${dec(r)}}` : `ℝ \\ {${dec(r)}}`, `]${dec(r)}, +∞[`],
        `Um quadrado nunca é negativo e só é zero em x = ${dec(r)}.`,
      )
    },
    (c) => {
      const r = c.int(-6, 4)
      const s = r + c.int(2, 8)
      return c.num(
        `Quantos números inteiros verificam ${poly([1, -(r + s), r * s])} < 0?`,
        s - r - 1,
        `A solução é ]${dec(r)}, ${dec(s)}[: os inteiros de ${dec(r + 1)} a ${dec(s - 1)}, que são ${s - r - 1}.`,
      )
    },
    (c) => {
      const [k, less] = [c.int(1, 9), c.int(0, 1) === 1]
      return c.ask(
        `Resolve x² ${less ? '<' : '>'} ${k * k}.`,
        less ? `]${dec(-k)}, ${k}[` : `]−∞, ${dec(-k)}[ ∪ ]${k}, +∞[`,
        [
          less ? `]−∞, ${k}[` : `]${k}, +∞[`,
          less ? `]−∞, ${dec(-k)}[ ∪ ]${k}, +∞[` : `]${dec(-k)}, ${k}[`,
          `]${dec(-k * k)}, ${k * k}[`,
        ],
        `x² − ${k * k} ${less ? '<' : '>'} 0, com raízes ${dec(-k)} e ${k}: ${less ? 'entre' : 'fora de'} elas.`,
      )
    },
    (c) => {
      const r = c.int(1, 10)
      const s = r + c.int(5, 30)
      return c.ask(
        `O lucro de uma oficina, em milhares de Kz, é L(x) = −(x − ${r})(x − ${s}), com x peças por dia. Para que valores há lucro (L > 0)?`,
        `]${r}, ${s}[`,
        [`[${r}, ${s}]`, `]−∞, ${r}[ ∪ ]${s}, +∞[`, `]${s}, +∞[`],
        `a < 0: a parábola é positiva entre as raízes ${r} e ${s}, sem elas (aí o lucro é zero).`,
      )
    },
    (c) => {
      const [k, op] = [c.int(1, 8), c.pick(['<', '≥'] as const)]
      return c.ask(
        `Resolve ${poly([1, -k, 0])} ${op} 0.`,
        solve(1, op, 0, k),
        [solve(1, FLIP[op], 0, k), solve(1, op, -k, 0), op === '<' ? `]−∞, ${k}[` : `[${k}, +∞[`],
        `x(x − ${k}): raízes 0 e ${k}, concavidade para cima.`,
      )
    },
    (c) => {
      const r = c.int(-6, 4)
      const s = r + c.int(1, 6)
      const v = c.int(r - 2, s + 2)
      const holds = (v - r) * (v - s) <= 0
      return c.ask(
        `x = ${dec(v)} é solução de ${poly([1, -(r + s), r * s])} ≤ 0?`,
        holds ? 'Sim' : 'Não',
        [holds ? 'Não' : 'Sim'],
        `A solução é [${dec(r)}, ${dec(s)}]; ${dec(v)} ${holds ? 'está' : 'não está'} lá.`,
      )
    },
  ],
})
