import { dec, sup, thousands } from '../kit'
import { topic } from './topic'

// Topic 7: scientific notation. Theme from OpenStax Prealgebra 2e (CC BY 4.0), section 10.4; written from scratch.

/** a × 10ⁿ, with the decimal comma. */
const sci = (a: number, n: number) => `${dec(a)} × 10${sup(n)}`

export default topic({
  id: 't07',
  intro: [
    'Em Engenharia trabalha-se com números enormes (a distância à Lua, 384 000 000 m) e minúsculos (o diâmetro de um fio de cabelo, 0,00008 m). A notação científica escreve-os de forma curta: a × 10ⁿ, com 1 ≤ a < 10 e n inteiro. Assim, 384 000 000 = 3,84 × 10⁸ e 0,00008 = 8 × 10⁻⁵.',
    'Para encontrar n, conta-se quantas casas a vírgula anda: para a esquerda (número grande), n é positivo; para a direita (número pequeno), n é negativo. Para multiplicar, multiplicam-se os números da frente e somam-se os expoentes; para dividir, dividem-se e subtraem-se os expoentes.',
    'No fim, o número da frente tem de ficar entre 1 e 10. Se der 20 × 10³, ainda não está em notação científica: escreve-se 2 × 10⁴.',
  ],
  rule: 'a × 10ⁿ com 1 ≤ a < 10 · (a × 10ᵐ)(b × 10ⁿ) = ab × 10ᵐ⁺ⁿ · (a × 10ᵐ)/(b × 10ⁿ) = (a/b) × 10ᵐ⁻ⁿ · no fim, acerta a para ficar entre 1 e 10.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '45 000 = 4,5 × 10⁴', note: 'A vírgula anda 4 casas para a esquerda.' },
        { text: '0,0032 = 3,2 × 10⁻³', note: 'Anda 3 casas para a direita: expoente negativo.' },
        { text: '(2 × 10³)(4 × 10⁵) = 8 × 10⁸', note: 'Multiplicar à frente, somar os expoentes.' },
        { text: '(6 × 10⁷) ÷ (3 × 10²) = 2 × 10⁵', note: 'Dividir à frente, subtrair os expoentes.' },
        { text: '(5 × 10²)(6 × 10³) = 30 × 10⁵ = 3 × 10⁶', note: 'Erro comum: deixar 30 à frente.' },
      ],
    },
  ],
  points: [
    'O número da frente fica entre 1 e 10.',
    'Número grande: expoente positivo. Número pequeno (menor que 1): negativo.',
    'Multiplicar: somar os expoentes. Dividir: subtrair.',
    'Com o número da frente entre 1 e 10, o maior expoente é o maior número.',
  ],
  quiz: [
    {
      prompt: 'Como se escreve 52 000 em notação científica?',
      options: ['52 × 10³', '5,2 × 10⁴', '5,2 × 10³'],
      answer: 1,
    },
    { prompt: 'Quanto é (3 × 10⁴)(2 × 10⁵)?', options: ['6 × 10⁹', '6 × 10²⁰', '5 × 10⁹'], answer: 0 },
    {
      prompt: 'Como se escreve 0,0007 em notação científica?',
      options: ['7 × 10⁴', '0,7 × 10⁻³', '7 × 10⁻⁴'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m, n] = [c.int(11, 99) / 10, c.int(3, 9)]
      return c.ask(
        `Escreve ${thousands(Math.round(m * 10 ** n))} em notação científica.`,
        sci(m, n),
        [sci(m, n - 1), sci(m, n + 1), sci(m * 10, n - 1)],
        `A vírgula anda ${n} casas para a esquerda: ${sci(m, n)}.`,
      )
    },
    (c) => {
      const [m, n] = [c.int(11, 99) / 10, c.int(2, 5)]
      return c.num(
        `${dec(m * 10 ** -n)} = ${dec(m)} × 10ⁿ. Quanto vale n?`,
        -n,
        `A vírgula anda ${n} casas para a direita, por isso n = ${dec(-n)}.`,
      )
    },
    (c) => {
      const [a, b] = [c.pick([1.2, 1.5, 2, 2.5, 3] as const), c.pick([2, 3] as const)]
      const [m, n] = [c.int(2, 9), c.int(2, 9)]
      return c.ask(
        `Quanto é (${sci(a, m)}) × (${sci(b, n)})?`,
        sci(a * b, m + n),
        [sci(a * b, m * n), sci(a + b, m + n), sci(a * b, m + n + 1)],
        `${dec(a)} × ${b} = ${dec(a * b)} e ${m} + ${n} = ${m + n}.`,
      )
    },
    (c) => {
      const [b, k] = [c.int(2, 4), c.int(1, 2)]
      const [m, n] = [c.int(2, 9), c.int(2, 9)]
      return c.ask(
        `Quanto é (${sci(b * k, m)}) ÷ (${sci(b, n)})?`,
        sci(k, m - n),
        [sci(k, m + n), sci(k, n - m), sci(b * k - b, m - n)],
        `${b * k} ÷ ${b} = ${k} e ${m} − ${n} = ${dec(m - n)}.`,
      )
    },
    (c) => {
      const [a, b] = c.pick([
        [5, 4],
        [5, 6],
        [2, 5],
        [8, 5],
        [4, 5],
        [5, 8],
      ] as const)
      const [m, n] = [c.int(2, 8), c.int(2, 8)]
      const front = (a * b) / 10
      return c.ask(
        `Quanto é (${sci(a, m)}) × (${sci(b, n)}), em notação científica?`,
        sci(front, m + n + 1),
        [`${a * b} × 10${sup(m + n)}`, sci(front, m + n), sci(front, m + n - 1)],
        `${a} × ${b} = ${a * b}, que é ${sci(front, 1)}; então ${a * b} × 10${sup(m + n)} = ${sci(front, m + n + 1)}.`,
      )
    },
    (c) => {
      const [m, n] = [c.int(11, 99) / 10, c.int(2, 6)]
      return c.num(
        `Escreve ${sci(m, n)} por extenso (sem potência).`,
        Math.round(m * 10 ** n),
        `A vírgula anda ${n} casas para a direita: ${thousands(Math.round(m * 10 ** n))}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(11, 99) / 10, c.int(11, 99) / 10]
      const m = c.int(2, 8)
      const n = m + c.pick([-2, -1, 1, 2] as const)
      return c.ask(
        `Qual é o maior: ${sci(a, m)} ou ${sci(b, n)}?`,
        m > n ? sci(a, m) : sci(b, n),
        [m > n ? sci(b, n) : sci(a, m), 'São iguais'],
        'Com o número da frente entre 1 e 10, ganha o maior expoente.',
      )
    },
    (c) => {
      const [q, j] = [c.int(1, 3), c.int(0, 2)]
      return c.num(
        `A luz anda a 3 × 10⁸ m/s. Quantos segundos leva a percorrer ${sci(3 * q, 8 + j)} m?`,
        q * 10 ** j,
        `Tempo = distância ÷ velocidade: ${3 * q} ÷ 3 = ${q} e 10${sup(8 + j)} ÷ 10⁸ = 10${sup(j)}, logo ${q * 10 ** j} s.`,
      )
    },
    (c) => {
      const [a, b, n] = [c.int(1, 4), c.int(1, 5), c.int(2, 9)]
      return c.ask(
        `Quanto é ${sci(a, n)} + ${sci(b, n)}?`,
        sci(a + b, n),
        [sci(a + b, 2 * n), sci(a * b, n), sci(a + b, n + 1)],
        `O mesmo expoente: somam-se os números da frente, ${a} + ${b} = ${a + b}.`,
      )
    },
  ],
})
