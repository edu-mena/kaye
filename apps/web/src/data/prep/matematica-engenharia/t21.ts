import { dec } from '../kit'
import { topic } from './topic'

// Topic 21: transformations of graphs. Theme from College Algebra 2e (CC BY 4.0), section 3.5; written from scratch.

/** "x − 3" for h = 3, "x + 2" for h = −2. */
const inside = (h: number) => (h < 0 ? `x + ${-h}` : `x − ${h}`)
/** " + 4", " − 1", or nothing for 0. */
const outside = (k: number) => (k === 0 ? '' : ` ${k < 0 ? '−' : '+'} ${Math.abs(k)}`)
const point = (x: number, y: number) => `(${dec(x)}, ${dec(y)})`

export default topic({
  id: 't21',
  intro: [
    'Conhecendo o gráfico de f, obtêm-se muitos outros sem fazer contas, só deslocando, refletindo ou esticando. O que muda FORA da função mexe no y; o que muda DENTRO, junto ao x, mexe no x, e ao contrário do que parece.',
    'f(x) + k sobe o gráfico k unidades (desce, se k for negativo). f(x − h) desloca-o h unidades para a DIREITA, e f(x + h) para a esquerda: em f(x − 2), o que acontecia em x = 0 passa a acontecer em x = 2. −f(x) reflete o gráfico no eixo dos x; f(−x) reflete-o no eixo dos y. k × f(x) estica-o na vertical.',
    'Assim, y = (x − 3)² + 1 é a parábola y = x² deslocada 3 para a direita e 1 para cima, com o vértice em (3, 1). Cada ponto (a, b) de f passa a (a + h, b + k) em f(x − h) + k.',
  ],
  rule: 'f(x) + k: k para cima · f(x − h): h para a direita · f(x + h): h para a esquerda · −f(x): reflexão no eixo dos x · f(−x): no eixo dos y · (a, b) → (a + h, b + k).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'y = x² − 4: a parábola desce 4', note: 'O −4 está fora: mexe no y.' },
        { text: 'y = (x + 5)²: desloca 5 para a esquerda', note: 'Dentro, o sinal funciona ao contrário.' },
        { text: 'y = (x − 2)² + 3: vértice em (2, 3)', note: 'Direita 2, cima 3.' },
        { text: '(1, 4) em f → (1, −4) em −f(x)', note: 'Reflexão no eixo dos x: o y troca de sinal.' },
        { text: 'f(x − 2) desloca 2 para a esquerda?', note: 'Erro comum: é para a direita.' },
      ],
    },
  ],
  points: [
    'Fora da função mexe no y, no sentido do sinal.',
    'Dentro mexe no x, no sentido contrário ao sinal.',
    '−f(x): eixo dos x. f(−x): eixo dos y.',
    'y = (x − h)² + k tem o vértice em (h, k).',
  ],
  quiz: [
    {
      prompt: 'O gráfico de f(x) + 3 obtém-se do de f deslocando…',
      options: ['3 para cima', '3 para a direita', '3 para baixo'],
      answer: 0,
    },
    {
      prompt: 'O gráfico de f(x − 2) obtém-se do de f deslocando…',
      options: ['2 para a esquerda', '2 para a direita', '2 para cima'],
      answer: 1,
    },
    {
      prompt: 'O gráfico de −f(x) é o de f…',
      options: ['refletido no eixo dos y', 'deslocado para baixo', 'refletido no eixo dos x'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const k = c.int(1, 9) * c.pick([1, -1] as const)
      const size = Math.abs(k)
      return c.ask(
        `Como se obtém o gráfico de g(x) = f(x)${outside(k)} a partir do de f?`,
        `${size} para ${k > 0 ? 'cima' : 'baixo'}`,
        [`${size} para ${k > 0 ? 'baixo' : 'cima'}`, `${size} para a direita`, `${size} para a esquerda`],
        `O ${dec(k)} está fora da função: mexe no y.`,
      )
    },
    (c) => {
      const h = c.int(1, 9) * c.pick([1, -1] as const)
      const size = Math.abs(h)
      return c.ask(
        `Como se obtém o gráfico de g(x) = f(${inside(h)}) a partir do de f?`,
        `${size} para a ${h > 0 ? 'direita' : 'esquerda'}`,
        [`${size} para a ${h > 0 ? 'esquerda' : 'direita'}`, `${size} para cima`, `${size} para baixo`],
        `Dentro, ao contrário do sinal: f(${inside(h)}) desloca para a ${h > 0 ? 'direita' : 'esquerda'}.`,
      )
    },
    (c) => {
      const minusOutside = c.int(0, 1) === 1
      return c.ask(
        `O gráfico de g(x) = ${minusOutside ? '−f(x)' : 'f(−x)'} é o de f…`,
        `refletido no eixo dos ${minusOutside ? 'x' : 'y'}`,
        [
          `refletido no eixo dos ${minusOutside ? 'y' : 'x'}`,
          'deslocado para baixo',
          'deslocado para a esquerda',
        ],
        minusOutside
          ? 'O menos está fora: o y troca de sinal, reflexão no eixo dos x.'
          : 'O menos está dentro: o x troca de sinal, reflexão no eixo dos y.',
      )
    },
    (c) => {
      const [h, k] = [c.int(-6, 6) || 2, c.int(-6, 6) || -3]
      return c.ask(
        `Qual é o vértice da parábola y = (${inside(h)})²${outside(k)}?`,
        point(h, k),
        [point(-h, k), point(h, -k), point(k, h)],
        `Deslocada ${Math.abs(h)} para a ${h > 0 ? 'direita' : 'esquerda'} e ${Math.abs(k)} para ${k > 0 ? 'cima' : 'baixo'}: vértice ${point(h, k)}.`,
      )
    },
    (c) => {
      const [h, k] = [c.int(-6, 6) || 4, c.int(-6, 6) || 1]
      return c.ask(
        `A parábola y = x² desloca-se ${Math.abs(h)} para a ${h > 0 ? 'direita' : 'esquerda'} e ${Math.abs(k)} para ${k > 0 ? 'cima' : 'baixo'}. Qual é a nova expressão?`,
        `y = (${inside(h)})²${outside(k)}`,
        [
          `y = (${inside(-h)})²${outside(k)}`,
          `y = (${inside(h)})²${outside(-k)}`,
          `y = (${inside(k)})²${outside(h)}`,
        ],
        `Horizontal dentro, com o sinal ao contrário; vertical fora: (${inside(h)})²${outside(k)}.`,
      )
    },
    (c) => {
      const [a, b, h, k] = [c.int(-5, 5), c.int(-5, 5), c.int(-5, 5) || 1, c.int(-5, 5) || 2]
      return c.ask(
        `O ponto ${point(a, b)} está no gráfico de f. Que ponto está no gráfico de g(x) = f(${inside(h)})${outside(k)}?`,
        point(a + h, b + k),
        [point(a - h, b + k), point(a + h, b - k), point(a + k, b + h)],
        `O x anda ${dec(h)} e o y anda ${dec(k)}: ${point(a + h, b + k)}.`,
      )
    },
    (c) => {
      const [a, b, k] = [c.int(-5, 5), c.int(-6, 6) || 3, c.int(2, 5)]
      return c.num(
        `O ponto ${point(a, b)} está no gráfico de f. Qual é o y do ponto de abcissa ${dec(a)} em g(x) = ${k}f(x)?`,
        k * b,
        `g(${dec(a)}) = ${k} × f(${dec(a)}) = ${k} × (${dec(b)}) = ${dec(k * b)}.`,
      )
    },
    (c) => {
      const [h, k, v] = [c.int(-5, 5) || 2, c.int(-9, 9), c.int(-5, 5)]
      return c.num(
        `Se g(x) = (${inside(h)})²${outside(k)}, quanto é g(${dec(v)})?`,
        (v - h) ** 2 + k,
        `(${dec(v)} − (${dec(h)}))² = ${(v - h) ** 2}${outside(k)} = ${dec((v - h) ** 2 + k)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(-6, 6) || 2, c.int(-6, 6) || 5]
      return c.ask(
        `O ponto ${point(a, b)} está no gráfico de f. Que ponto está no gráfico de g(x) = −f(x)?`,
        point(a, -b),
        [point(-a, b), point(-a, -b), point(b, a)],
        `−f(x) troca o sinal do y: ${point(a, -b)}.`,
      )
    },
  ],
})
