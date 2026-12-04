import { dec, frac, poly, roots } from '../kit'
import { topic } from './topic'

// Topic 26: quadratic equations. Theme from College Algebra 2e (CC BY 4.0), section 2.5; written from scratch.

/** Coefficients of a(x − r)(x − s). */
const expand = (a: number, r: number, s: number) => [a, -a * (r + s), a * r * s]

export default topic({
  id: 't26',
  intro: [
    'Uma equação do 2.º grau escreve-se ax² + bx + c = 0, com a ≠ 0. Antes de tudo, passa tudo para um membro e deixa zero no outro. A fórmula resolvente dá as soluções de qualquer uma: x = (−b ± √Δ)/(2a), com Δ = b² − 4ac.',
    'Os casos incompletos resolvem-se mais depressa. Sem termo em x (ax² + c = 0): isola-se x² e tira-se a raiz, sem esquecer as duas soluções, ±. Sem termo independente (ax² + bx = 0): põe-se x em evidência, x(ax + b) = 0, e uma das soluções é sempre 0.',
    'Nunca se divide os dois membros por x: em x² = 5x, dividir por x perde a solução x = 0. E nos problemas, confirma no fim se as duas soluções fazem sentido: um comprimento ou uma idade não pode ser negativo.',
  ],
  rule: 'ax² + bx + c = 0 ⇔ x = (−b ± √Δ)/(2a), Δ = b² − 4ac · ax² + c = 0: x = ±√(−c/a) · ax² + bx = 0: x = 0 ou x = −b/a · nunca dividir por x.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: 'x² − 5x + 6 = 0: Δ = 25 − 24 = 1, x = (5 ± 1)/2, x = 2 ou x = 3',
          note: 'A fórmula resolvente.',
        },
        { text: '2x² − 18 = 0 ⇔ x² = 9 ⇔ x = −3 ou x = 3', note: 'Incompleta: as duas raízes.' },
        { text: '3x² + 12x = 0 ⇔ 3x(x + 4) = 0 ⇔ x = 0 ou x = −4', note: 'Incompleta: x em evidência.' },
        {
          text: '2x² − 7x + 3 = 0: Δ = 49 − 24 = 25, x = (7 ± 5)/4, x = 1/2 ou x = 3',
          note: 'Soluções fracionárias.',
        },
        { text: 'x² = 5x ⇔ x = 5?', note: 'Erro comum: dividir por x e perder o x = 0.' },
      ],
    },
  ],
  points: [
    'Primeiro, tudo num membro e zero no outro.',
    'x = (−b ± √Δ)/(2a), com Δ = b² − 4ac.',
    'Incompletas: ± na raiz; x em evidência.',
    'Nunca dividir por x; nos problemas, verifica o sentido das soluções.',
  ],
  quiz: [
    { prompt: 'Resolve x² − 9 = 0.', options: ['x = 3', 'x = −3 ou x = 3', 'x = 9'], answer: 1 },
    {
      prompt: 'A fórmula resolvente é x = …',
      options: ['(−b ± √Δ)/(2a)', '(b ± √Δ)/(2a)', '−b ± √Δ/2'],
      answer: 0,
    },
    {
      prompt: 'Resolve x² − 5x + 6 = 0.',
      options: ['x = −2 ou x = −3', 'x = 1 ou x = 6', 'x = 2 ou x = 3'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, p] = [c.int(1, 4), c.int(1, 9)]
      return c.ask(
        `Resolve ${poly([a, 0, -a * p * p])} = 0.`,
        roots(-p, p),
        [`x = ${p}`, `x = ${a * p * p}`, 'Não tem solução'],
        `x² = ${p * p}, logo x = ±${p}: as duas.`,
      )
    },
    (c) => {
      const [a, r] = [c.int(1, 5), c.int(-9, 9) || 3]
      return c.ask(
        `Resolve ${poly([a, -a * r, 0])} = 0.`,
        roots(0, r),
        [`x = ${dec(r)}`, roots(0, -r), 'x = 0'],
        `x em evidência: x(${poly([a, -a * r])}) = 0, logo x = 0 ou x = ${dec(r)}.`,
      )
    },
    (c) => {
      const r = c.int(-8, 8)
      const s = r + c.int(1, 8)
      const [, b, k] = expand(1, r, s)
      return c.num(
        `Qual é a maior solução de ${poly([1, b ?? 0, k ?? 0])} = 0?`,
        s,
        `Δ = ${dec((b ?? 0) ** 2 - 4 * (k ?? 0))} = ${(s - r) ** 2}, x = (${dec(-(b ?? 0))} ± ${s - r})/2: ${roots(r, s)}.`,
      )
    },
    (c) => {
      const [a, r] = [c.int(2, 4), c.int(-6, 6)]
      const s = r + c.int(1, 6)
      const [, b, k] = expand(a, r, s)
      return c.num(
        `Qual é a menor solução de ${poly([a, b ?? 0, k ?? 0])} = 0?`,
        r,
        `Δ = ${(a * (s - r)) ** 2}, √Δ = ${a * (s - r)}, x = (${dec(-(b ?? 0))} ± ${a * (s - r)})/${2 * a}: ${roots(r, s)}.`,
      )
    },
    (c) => {
      const [a, b, k] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-9, 9), c.int(-9, 9)]
      return c.num(
        `Quanto é Δ = b² − 4ac em ${poly([a, b, k])} = 0?`,
        b * b - 4 * a * k,
        `Δ = (${dec(b)})² − 4 × (${dec(a)}) × (${dec(k)}) = ${b * b} ${-4 * a * k < 0 ? '−' : '+'} ${Math.abs(4 * a * k)} = ${dec(b * b - 4 * a * k)}.`,
      )
    },
    (c) => {
      const [q, n, r] = [c.pick([2, 3, 5] as const), c.int(1, 4), c.int(-5, 5)]
      const top = (n % q === 0 ? n + 1 : n) * c.pick([1, -1] as const)
      const fraction = frac(top, q)
      const wrongs = [
        `x = ${dec(-r)} ou x = ${frac(-top, q)}`,
        `x = ${dec(r)} ou x = ${frac(q, top)}`,
        `x = ${dec(r)}`,
      ]
      return c.ask(
        `Resolve ${poly([q, -(q * r + top), top * r])} = 0.`,
        top / q < r ? `x = ${fraction} ou x = ${dec(r)}` : `x = ${dec(r)} ou x = ${fraction}`,
        wrongs,
        `Fórmula resolvente: as raízes são ${dec(r)} e ${fraction}.`,
      )
    },
    (c) => {
      const [x, d] = [c.int(2, 15), c.int(1, 8)]
      return c.num(
        `Um terreno retangular tem um lado ${d} m maior do que o outro e área ${x * (x + d)} m². Quanto mede o lado menor?`,
        x,
        `x(x + ${d}) = ${x * (x + d)} ⇔ ${poly([1, d, -x * (x + d)])} = 0: x = ${x} ou x = ${dec(-x - d)}, e um comprimento não é negativo.`,
      )
    },
    (c) => {
      const n = c.int(3, 30)
      return c.num(
        `O produto de dois números inteiros positivos consecutivos é ${n * (n + 1)}. Qual é o menor?`,
        n,
        `n(n + 1) = ${n * (n + 1)} ⇔ ${poly([1, 1, -n * (n + 1)], 'n')} = 0: n = ${n} (a outra solução, ${dec(-n - 1)}, não é positiva).`,
      )
    },
    (c) => {
      const k = c.int(2, 9) * c.pick([1, -1] as const)
      return c.ask(
        `Resolve x² = ${dec(k)}x.`,
        roots(0, k),
        [`x = ${dec(k)}`, `x = ${dec(-k)}`, roots(0, -k)],
        `${poly([1, -k, 0])} = 0 ⇔ x(${poly([1, -k])}) = 0. Dividir por x perdia o x = 0.`,
      )
    },
  ],
})
