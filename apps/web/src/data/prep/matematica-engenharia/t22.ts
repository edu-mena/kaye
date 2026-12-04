import { dec, poly } from '../kit'
import { topic } from './topic'

// Topic 22: composition of functions. Theme from College Algebra 2e (CC BY 4.0), section 3.4; written from scratch.

export default topic({
  id: 't22',
  intro: [
    'Compor funções é aplicar uma e depois a outra ao resultado. (f ∘ g)(x), que se lê "f após g", é f(g(x)): primeiro calcula-se g(x), e esse valor entra em f. É como uma linha de montagem: a saída de uma máquina é a entrada da seguinte.',
    'Para calcular (f ∘ g)(2), faz-se de dentro para fora: g(2) primeiro, depois f desse número. Para obter a expressão de f ∘ g, troca-se cada x de f por g(x), com parênteses: se f(x) = 3x + 1 e g(x) = x − 2, então f(g(x)) = 3(x − 2) + 1 = 3x − 5.',
    'A ordem conta: em geral, f ∘ g é diferente de g ∘ f. No exemplo, g(f(x)) = (3x + 1) − 2 = 3x − 1. E também se faz o caminho inverso: h(x) = (2x + 1)² é f ∘ g com g(x) = 2x + 1 (a de dentro) e f(x) = x² (a de fora).',
  ],
  rule: '(f ∘ g)(x) = f(g(x)): primeiro g, depois f · troca cada x de f por (g(x)) · em geral, f ∘ g ≠ g ∘ f.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = x + 1, g(x) = 2x: (f ∘ g)(3) = f(6) = 7', note: 'De dentro para fora.' },
        { text: '(g ∘ f)(3) = g(4) = 8', note: 'A outra ordem dá outro resultado.' },
        {
          text: 'f(x) = 3x + 1, g(x) = x − 2: f(g(x)) = 3(x − 2) + 1 = 3x − 5',
          note: 'Trocar o x de f por (x − 2).',
        },
        {
          text: 'f(x) = x², g(x) = x + 1: f(g(x)) = (x + 1)² = x² + 2x + 1',
          note: 'Produto notável no fim.',
        },
        { text: '(f ∘ g)(x) = f(x) × g(x)?', note: 'Erro comum: compor não é multiplicar.' },
      ],
    },
  ],
  points: [
    '(f ∘ g)(x) = f(g(x)): g primeiro.',
    'Com números: de dentro para fora.',
    'Com expressões: troca o x de f por (g(x)).',
    'A ordem conta: f ∘ g ≠ g ∘ f em geral.',
  ],
  quiz: [
    { prompt: 'Se f(x) = x + 1 e g(x) = 2x, quanto é (f ∘ g)(3)?', options: ['8', '7', '6'], answer: 1 },
    { prompt: '(f ∘ g)(x) quer dizer…', options: ['f(g(x))', 'g(f(x))', 'f(x) × g(x)'], answer: 0 },
    {
      prompt: 'Se f(x) = x² e g(x) = x + 1, quanto é (f ∘ g)(x)?',
      options: ['x² + 1', 'x² + 2x + 2', 'x² + 2x + 1'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, b, m, d, v] = [c.int(2, 5), c.int(-6, 6), c.int(1, 4), c.int(-6, 6), c.int(-4, 4)]
      const inner = m * v + d
      return c.num(
        `f(x) = ${poly([a, b])} e g(x) = ${poly([m, d])}. Quanto é (f ∘ g)(${dec(v)})?`,
        a * inner + b,
        `g(${dec(v)}) = ${dec(inner)} e f(${dec(inner)}) = ${dec(a * inner + b)}.`,
      )
    },
    (c) => {
      const [a, b, m, d, v] = [c.int(2, 5), c.int(-6, 6), c.int(1, 4), c.int(-6, 6), c.int(-4, 4)]
      const inner = a * v + b
      return c.num(
        `f(x) = ${poly([a, b])} e g(x) = ${poly([m, d])}. Quanto é (g ∘ f)(${dec(v)})?`,
        m * inner + d,
        `Agora f primeiro: f(${dec(v)}) = ${dec(inner)} e g(${dec(inner)}) = ${dec(m * inner + d)}.`,
      )
    },
    (c) => {
      const [a, b, m, d] = [c.int(2, 6), c.int(-9, 9) || 1, c.int(2, 6), c.int(-9, 9) || -2]
      return c.ask(
        `f(x) = ${poly([a, b])} e g(x) = ${poly([m, d])}. Qual é a expressão de (f ∘ g)(x)?`,
        poly([a * m, a * d + b]),
        [poly([a * m, m * b + d]), poly([a + m, b + d]), poly([a * m, b * d])],
        `${a}(${poly([m, d])}) ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${poly([a * m, a * d + b])}.`,
      )
    },
    (c) => {
      const [m, d, v] = [c.int(1, 4), c.int(-5, 5), c.int(-4, 4)]
      const inner = m * v + d
      return c.num(
        `f(x) = x² e g(x) = ${poly([m, d])}. Quanto é (f ∘ g)(${dec(v)})?`,
        inner * inner,
        `g(${dec(v)}) = ${dec(inner)} e f(${dec(inner)}) = (${dec(inner)})² = ${inner * inner}.`,
      )
    },
    (c) => {
      const [m, d, v] = [c.int(1, 4) * c.pick([1, -1] as const), c.int(-5, 5), c.int(-4, 4)]
      return c.num(
        `f(x) = x² e g(x) = ${poly([m, d])}. Quanto é (g ∘ f)(${dec(v)})?`,
        m * v * v + d,
        `f(${dec(v)}) = ${v * v} e g(${v * v}) = ${dec(m * v * v + d)}.`,
      )
    },
    (c) => {
      const [a, b, v] = [c.int(2, 4), c.int(-5, 5), c.int(-3, 3)]
      const once = a * v + b
      return c.num(
        `f(x) = ${poly([a, b])}. Quanto é (f ∘ f)(${dec(v)})?`,
        a * once + b,
        `f(${dec(v)}) = ${dec(once)} e f(${dec(once)}) = ${dec(a * once + b)}.`,
      )
    },
    (c) => {
      const [a, b, m, d, v] = [c.int(2, 5), c.int(-6, 6), c.int(2, 5), c.int(-6, 6), c.int(-3, 3)]
      const fg = a * (m * v + d) + b
      const gf = m * (a * v + b) + d
      return c.num(
        `f(x) = ${poly([a, b])} e g(x) = ${poly([m, d])}. Quanto é (f ∘ g)(${dec(v)}) − (g ∘ f)(${dec(v)})?`,
        fg - gf,
        `(f ∘ g)(${dec(v)}) = ${dec(fg)} e (g ∘ f)(${dec(v)}) = ${dec(gf)}: a ordem conta.`,
      )
    },
    (c) => {
      const [m, d, n] = [c.int(2, 5), c.int(-7, 7) || 1, c.int(2, 3)]
      const exponent = n === 2 ? '²' : '³'
      return c.ask(
        `h(x) = (${poly([m, d])})${exponent} escreve-se como f ∘ g, com…`,
        `f(x) = x${exponent} e g(x) = ${poly([m, d])}`,
        [
          `f(x) = ${poly([m, d])} e g(x) = x${exponent}`,
          `f(x) = x${exponent} e g(x) = ${m}x`,
          `f(x) = ${m}x${exponent} e g(x) = x + ${Math.abs(d)}`,
        ],
        `A de dentro (g) é ${poly([m, d])}; a de fora (f) eleva ao ${n === 2 ? 'quadrado' : 'cubo'}.`,
      )
    },
    (c) => {
      const [rate, usd] = [50 * c.int(16, 22), 10 * c.int(1, 30)]
      const kz = rate * usd
      return c.num(
        `Um artigo custa ${usd} dólares. g(x) = ${rate}x converte dólares em Kz e f(y) = 1,14y junta o IVA. Quanto é (f ∘ g)(${usd}), em Kz?`,
        kz * 1.14,
        `g(${usd}) = ${kz} Kz e f(${kz}) = ${kz} × 1,14 = ${dec(kz * 1.14)} Kz.`,
        0.01,
      )
    },
  ],
})
