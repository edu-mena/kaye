import { dec, poly, vertexForm } from '../kit'
import { topic } from './topic'

// Topic 25: the parabola. Theme from College Algebra 2e (CC BY 4.0), section 5.1; written from scratch.

const point = (x: number, y: number) => `(${dec(x)}, ${dec(y)})`
export default topic({
  id: 't25',
  intro: [
    'A função quadrática f(x) = ax² + bx + c (com a ≠ 0) tem como gráfico uma parábola. O sinal de a decide a concavidade: a > 0, a parábola abre para cima (como um sorriso) e tem um mínimo; a < 0, abre para baixo e tem um máximo. O c é a ordenada na origem, f(0).',
    'O ponto mais baixo (ou mais alto) é o vértice. A abcissa do vértice é h = −b/(2a), e a ordenada é k = f(h). A reta vertical x = h é o eixo de simetria: pontos à mesma distância de h, dos dois lados, têm a mesma imagem.',
    'Na forma canónica, f(x) = a(x − h)² + k, o vértice (h, k) lê-se diretamente. O contradomínio vem do vértice: [k, +∞[ se a > 0 e ]−∞, k] se a < 0.',
  ],
  rule: 'a > 0: concavidade para cima (mínimo) · a < 0: para baixo (máximo) · vértice: h = −b/(2a), k = f(h) · eixo: x = h · a(x − h)² + k tem vértice (h, k).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = x² − 6x + 5: h = 6/2 = 3, k = f(3) = −4', note: 'Vértice (3, −4), eixo x = 3.' },
        { text: 'g(x) = −2x² + 8x: h = −8/(−4) = 2, k = 8', note: 'a < 0: o vértice é um máximo.' },
        { text: '2(x − 1)² + 3 = 2x² − 4x + 5', note: 'Da forma canónica para a geral: desenvolver.' },
        { text: 'f(x) = (x + 4)² − 1: vértice (−4, −1)', note: 'x + 4 = x − (−4).' },
        { text: 'Em x² − 6x + 5, h = −6/2?', note: 'Erro comum: esquecer o menos de −b/(2a); h = 3.' },
      ],
    },
  ],
  points: [
    'O sinal de a dá a concavidade.',
    'h = −b/(2a) e k = f(h).',
    'O eixo de simetria é x = h.',
    'a(x − h)² + k: vértice (h, k).',
  ],
  quiz: [
    { prompt: 'Qual é o vértice de y = x² − 4?', options: ['(0, −4)', '(−4, 0)', '(2, 0)'], answer: 0 },
    {
      prompt: 'A parábola y = −2x² + 1 tem a concavidade voltada…',
      options: ['para cima', 'para baixo', 'para a direita'],
      answer: 1,
    },
    {
      prompt: 'Qual é o eixo de simetria de y = (x − 3)²?',
      options: ['y = 3', 'x = −3', 'x = 3'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, h, k] = [c.int(1, 4) * c.pick([1, -1] as const), c.int(-6, 6) || 2, c.int(-9, 9)]
      return c.num(
        `Qual é a abcissa do vértice de f(x) = ${poly([a, -2 * a * h, a * h * h + k])}?`,
        h,
        `h = −b/(2a) = ${dec(2 * a * h)}/${dec(2 * a)} = ${dec(h)}.`,
      )
    },
    (c) => {
      const [a, h, k] = [c.int(1, 3) * c.pick([1, -1] as const), c.int(-5, 5) || 1, c.int(-9, 9)]
      return c.num(
        `Qual é a ordenada do vértice de f(x) = ${poly([a, -2 * a * h, a * h * h + k])}?`,
        k,
        `h = ${dec(h)} e k = f(${dec(h)}) = ${dec(k)}.`,
      )
    },
    (c) => {
      const [a, b, k] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-9, 9), c.int(-9, 9)]
      return c.ask(
        `A parábola y = ${poly([a, b, k])} tem a concavidade voltada…`,
        a > 0 ? 'para cima' : 'para baixo',
        [a > 0 ? 'para baixo' : 'para cima', 'para a direita'],
        `a = ${dec(a)} é ${a > 0 ? 'positivo' : 'negativo'}.`,
      )
    },
    (c) => {
      const [a, h, k] = [c.int(1, 3) * c.pick([1, -1] as const), c.int(-6, 6) || 3, c.int(-9, 9)]
      return c.ask(
        `Qual é o eixo de simetria de y = ${poly([a, -2 * a * h, a * h * h + k])}?`,
        `x = ${dec(h)}`,
        [`x = ${dec(-h)}`, `y = ${dec(h)}`, `x = ${dec(k)}`],
        `O eixo passa no vértice: x = −b/(2a) = ${dec(h)}.`,
      )
    },
    (c) => {
      const [a, b, k] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-9, 9), c.int(-12, 12)]
      return c.num(
        `Em que valor de y a parábola y = ${poly([a, b, k])} corta o eixo dos y?`,
        k,
        `No eixo dos y, x = 0: y = ${dec(k)}.`,
      )
    },
    (c) => {
      const [a, h, k] = [c.int(2, 4) * c.pick([1, -1] as const), c.int(-5, 5) || 2, c.int(-9, 9)]
      return c.ask(
        `Escreve ${vertexForm(a, h, k)} na forma ax² + bx + c.`,
        poly([a, -2 * a * h, a * h * h + k]),
        [
          poly([a, 2 * a * h, a * h * h + k]),
          poly([a, -2 * a * h, h * h + k]),
          poly([a, -a * h, a * h * h + k]),
        ],
        `${dec(a)}(x² ${h > 0 ? '−' : '+'} ${Math.abs(2 * h)}x + ${h * h})${k === 0 ? '' : ` ${k < 0 ? '−' : '+'} ${Math.abs(k)}`} = ${poly([a, -2 * a * h, a * h * h + k])}.`,
      )
    },
    (c) => {
      const [a, h, k] = [c.int(1, 3) * c.pick([1, -1] as const), c.int(-5, 5), c.int(-9, 9)]
      return c.ask(
        `Qual é o contradomínio de f(x) = ${vertexForm(a, h, k)}?`,
        a > 0 ? `[${dec(k)}, +∞[` : `]−∞, ${dec(k)}]`,
        [a > 0 ? `]−∞, ${dec(k)}]` : `[${dec(k)}, +∞[`, a > 0 ? `[${dec(h)}, +∞[` : `]−∞, ${dec(h)}]`, 'ℝ'],
        `Vértice ${point(h, k)} e a ${a > 0 ? '> 0: k é o mínimo' : '< 0: k é o máximo'}.`,
      )
    },
    (c) => {
      const [h, d, a, k] = [c.int(-4, 4), c.int(1, 5), c.int(1, 3), c.int(-9, 9)]
      return c.num(
        `O eixo de simetria de uma parábola é x = ${dec(h)} e f(${dec(h + d)}) = ${dec(a * d * d + k)}. Para que outro x se tem a mesma imagem?`,
        h - d,
        `Simétrico de ${dec(h + d)} em relação a ${dec(h)}: ${dec(h)} − ${d} = ${dec(h - d)}.`,
      )
    },
    (c) => {
      const [a, b, k, v] = [c.int(1, 4) * c.pick([1, -1] as const), c.int(-6, 6), c.int(-9, 9), c.int(-4, 4)]
      return c.num(
        `Se f(x) = ${poly([a, b, k])}, quanto é f(${dec(v)})?`,
        a * v * v + b * v + k,
        `${dec(a)} × ${v * v} ${b * v < 0 ? '−' : '+'} ${Math.abs(b * v)} ${k < 0 ? '−' : '+'} ${Math.abs(k)} = ${dec(a * v * v + b * v + k)}.`,
      )
    },
  ],
})
