import { dec, poly } from '../kit'
import { topic } from './topic'

// Topic 15: linear inequalities. Theme from College Algebra 2e (CC BY 4.0), section 2.7; written from scratch.

type Op = '<' | '≤' | '>' | '≥'

const OPS: readonly Op[] = ['<', '≤', '>', '≥']
const FLIP: Record<Op, Op> = { '<': '>', '≤': '≥', '>': '<', '≥': '≤' }
const STRICT: Record<Op, Op> = { '<': '≤', '≤': '<', '>': '≥', '≥': '>' }

/** The set x op r, as an interval. */
function ray(op: Op, r: number): string {
  if (op === '<') return `]−∞, ${dec(r)}[`
  if (op === '≤') return `]−∞, ${dec(r)}]`
  if (op === '>') return `]${dec(r)}, +∞[`
  return `[${dec(r)}, +∞[`
}

export default topic({
  id: 't15',
  intro: [
    'Uma inequação compara com <, ≤, > ou ≥ em vez de =, e a solução não é um número mas um conjunto, que se escreve como intervalo. Resolve-se quase como uma equação: soma-se ou subtrai-se o mesmo nos dois membros, e multiplica-se ou divide-se pelo mesmo número.',
    'Há uma diferença que decide os exames: ao multiplicar ou dividir por um número NEGATIVO, o sentido da desigualdade troca. 3 > 1, mas −3 < −1. Assim, −2x > 6 ⇔ x < −3.',
    'O sinal estrito (< ou >) deixa o extremo de fora, ] [; o largo (≤ ou ≥) inclui-o, [ ]. Nos problemas ("pelo menos", "no máximo", "a partir de"), traduz com cuidado: "pelo menos 10" é ≥ 10.',
  ],
  rule: 'Resolve como uma equação, mas: ao multiplicar ou dividir por um negativo, troca o sentido · < e > excluem o extremo; ≤ e ≥ incluem.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: '3x − 4 < 11 ⇔ 3x < 15 ⇔ x < 5 → ]−∞, 5[',
          note: 'Dividir por 3 (positivo): o sentido fica.',
        },
        { text: '−2x + 1 ≥ 7 ⇔ −2x ≥ 6 ⇔ x ≤ −3 → ]−∞, −3]', note: 'Dividir por −2: o sentido troca.' },
        { text: 'x + 5 > 3x − 1 ⇔ −2x > −6 ⇔ x < 3', note: 'Dividir por −2 outra vez.' },
        {
          text: '1 < 2x + 3 ≤ 9 ⇔ −2 < 2x ≤ 6 ⇔ x ∈ ]−1, 3]',
          note: 'Inequação dupla: o mesmo nos três membros.',
        },
        { text: '−2x > 6 ⇔ x > −3?', note: 'Erro comum: esquecer de trocar o sentido.' },
      ],
    },
  ],
  points: [
    'Somar e subtrair não mexe no sentido.',
    'Multiplicar ou dividir por um negativo troca o sentido.',
    '< e >: extremo aberto. ≤ e ≥: fechado.',
    '"Pelo menos" é ≥; "no máximo" é ≤.',
  ],
  quiz: [
    { prompt: 'Resolve 2x < 8.', options: ['x > 4', 'x < 4', 'x < 6'], answer: 1 },
    { prompt: 'Resolve −3x ≤ 12.', options: ['x ≥ −4', 'x ≤ −4', 'x ≥ 4'], answer: 0 },
    { prompt: 'Qual é o intervalo de x ≥ 2?', options: [']2, +∞[', ']−∞, 2]', '[2, +∞['], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, b, r, op] = [c.int(2, 6) * c.pick([1, -1] as const), c.int(-9, 9), c.int(-6, 8), c.pick(OPS)]
      const final = a < 0 ? FLIP[op] : op
      return c.ask(
        `Resolve ${poly([a, b])} ${op} ${dec(a * r + b)}.`,
        ray(final, r),
        [ray(FLIP[final], r), ray(STRICT[final], r), ray(final, a * r)],
        a < 0
          ? `${dec(a)}x ${op} ${dec(a * r)}; ao dividir por ${dec(a)} (negativo), o sentido troca: x ${final} ${dec(r)}.`
          : `${a}x ${op} ${dec(a * r)}; ao dividir por ${a}, o sentido fica: x ${final} ${dec(r)}.`,
      )
    },
    (c) => {
      const [a, b, r, op] = [c.int(1, 3), c.int(-9, 9), c.int(-5, 8), c.pick(OPS)]
      const k = a + c.int(1, 4)
      const d = a * r + b - k * r
      return c.ask(
        `Resolve ${poly([a, b])} ${op} ${poly([k, d])}.`,
        ray(FLIP[op], r),
        [ray(op, r), ray(STRICT[FLIP[op]], r), ray(FLIP[op], -r)],
        `${a}x − ${k}x ${op} ${dec(d)} − (${dec(b)}): ${dec(a - k)}x ${op} ${dec((a - k) * r)}. Divide por ${dec(a - k)}, que é negativo: x ${FLIP[op]} ${dec(r)}.`,
      )
    },
    (c) => {
      const [a, b, r0] = [c.int(2, 5), c.int(-9, 9), c.int(-5, 10)]
      const k = a * r0 + b + c.int(1, a - 1)
      return c.num(
        `Qual é o maior número inteiro que verifica ${poly([a, b])} < ${dec(k)}?`,
        r0,
        `x < ${dec(k - b)}/${a} = ${dec((k - b) / a)}: o maior inteiro abaixo é ${dec(r0)}.`,
      )
    },
    (c) => {
      const [a, b, r0] = [c.int(2, 5), c.int(-9, 9), c.int(-5, 10)]
      const k = a * r0 + b + c.int(1, a - 1)
      return c.num(
        `Qual é o menor número inteiro que verifica ${poly([a, b])} > ${dec(k)}?`,
        r0 + 1,
        `x > ${dec(k - b)}/${a} = ${dec((k - b) / a)}: o menor inteiro acima é ${dec(r0 + 1)}.`,
      )
    },
    (c) => {
      const [a, b, low] = [c.int(2, 5), c.int(-6, 6), c.int(-5, 3)]
      const high = low + c.int(2, 6)
      return c.ask(
        `Resolve ${dec(a * low + b)} < ${poly([a, b])} ≤ ${dec(a * high + b)}.`,
        `]${dec(low)}, ${dec(high)}]`,
        [
          `[${dec(low)}, ${dec(high)}]`,
          `]${dec(low)}, ${dec(high)}[`,
          `]${dec(a * low + b)}, ${dec(a * high + b)}]`,
        ],
        `Tira ${dec(b)} e divide por ${a} nos três membros: ${dec(low)} < x ≤ ${dec(high)}.`,
      )
    },
    (c) => {
      const [gap, minutes, perMinute] = [c.int(2, 10), c.int(20, 120), c.int(5, 20)]
      const fixed = gap * minutes
      return c.num(
        `O plano A cobra ${fixed} Kz fixos mais ${perMinute} Kz por minuto; o plano B cobra só ${perMinute + gap} Kz por minuto. A partir de quantos minutos (inteiros) o A fica mais barato?`,
        minutes + 1,
        `${fixed} + ${perMinute}m < ${perMinute + gap}m ⇔ ${fixed} < ${gap}m ⇔ m > ${minutes}. O primeiro inteiro é ${minutes + 1}.`,
      )
    },
    (c) => {
      const a = c.int(5, 15)
      const need = c.int(Math.max(2, 10 - a), Math.min(18, 30 - a))
      const b = 30 - a - need
      return c.num(
        `Para passar precisas de média de pelo menos 10 em três testes. Tiveste ${a} e ${b}. Qual é a nota mínima no terceiro?`,
        need,
        `(${a} + ${b} + x)/3 ≥ 10 ⇔ ${a + b} + x ≥ 30 ⇔ x ≥ ${need}.`,
      )
    },
    (c) => {
      const k = c.pick([-5, -3, -2, 2, 3, 5] as const)
      const sign = k < 0 ? '>' : '<'
      return c.ask(
        `Se a < b, qual é a relação certa entre ${dec(k)}a e ${dec(k)}b?`,
        `${dec(k)}a ${sign} ${dec(k)}b`,
        [`${dec(k)}a ${k < 0 ? '<' : '>'} ${dec(k)}b`, `${dec(k)}a = ${dec(k)}b`],
        k < 0
          ? `Multiplicar por ${dec(k)} (negativo) troca o sentido.`
          : `Multiplicar por ${k} (positivo) mantém o sentido.`,
      )
    },
    (c) => {
      const [a, b, v] = [c.int(2, 6), c.int(-9, 9), c.int(-5, 5)]
      const k = a * v + b + c.int(-2, 2)
      const holds = a * v + b <= k
      return c.ask(
        `x = ${dec(v)} é solução de ${poly([a, b])} ≤ ${dec(k)}?`,
        holds ? 'Sim' : 'Não',
        [holds ? 'Não' : 'Sim'],
        `Substitui: ${a} × (${dec(v)}) ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${dec(a * v + b)}, que ${holds ? '' : 'não '}é ≤ ${dec(k)}.`,
      )
    },
  ],
})
