import { dec, poly, sup } from '../kit'
import { topic } from './topic'

// Topic 72: the intermediate value theorem (Bolzano) and the bisection method. Written from scratch by Kayé; standard
// results of calculus, stated without proof.

/** "]2, 3[". */
const open = (a: number, b: number) => `]${dec(a)}, ${dec(b)}[`

/** Value of a polynomial (highest power first). */
const at = (coefs: number[], x: number) => coefs.reduce((total, coef) => total * x + coef, 0)

export default topic({
  id: 't72',
  intro: [
    'Teorema de Bolzano (dos valores intermédios): se f é contínua em [a, b], então toma todos os valores entre f(a) e f(b). Em particular, se f(a) e f(b) têm sinais contrários (f(a) × f(b) < 0), há pelo menos um zero em ]a, b[.',
    'A continuidade é indispensável: 1/x é negativa em −1 e positiva em 1, mas nunca se anula, porque salta em 0. E o teorema só garante que existe um zero, não diz onde nem quantos.',
    'O método da bisseção usa o teorema para encontrar o zero: parte-se o intervalo ao meio, calcula-se f no ponto médio e fica-se com a metade onde ainda há troca de sinal. Ao fim de n passos o intervalo mede (b − a)/2ⁿ; é assim que as calculadoras e os programas resolvem equações sem fórmula.',
  ],
  rule: 'f contínua em [a, b] e f(a) × f(b) < 0 ⇒ existe c ∈ ]a, b[ com f(c) = 0 · toma todos os valores entre f(a) e f(b) · bisseção: n passos, intervalo (b − a)/2ⁿ.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'f(x) = x³ + x − 3: f(1) = −1 < 0, f(2) = 7 > 0', note: 'Há um zero em ]1, 2[.' },
        {
          text: 'Bisseção: f(1,5) = 1,875 > 0, o zero está em ]1; 1,5[',
          note: 'Fica a metade com troca de sinal.',
        },
        { text: 'x² = 10: entre 3 e 4, porque 9 < 10 < 16', note: '√10 ∈ ]3, 4[.' },
        { text: 'Precisão 0,01 a partir de [1, 2]: 2ⁿ > 100, n = 7 passos', note: '1/2⁷ ≈ 0,0078.' },
        {
          text: '1/x muda de sinal em [−1, 1], logo tem um zero?',
          note: 'Erro comum: não é contínua em 0, o teorema não se aplica.',
        },
      ],
    },
  ],
  points: [
    'Contínua e sinais contrários: há zero.',
    'Sem continuidade, nada garantido.',
    'Garante existência, não unicidade.',
    'Bisseção: (b − a)/2ⁿ.',
  ],
  quiz: [
    {
      prompt: 'f é contínua, f(0) = −2 e f(1) = 3. O que garante Bolzano?',
      options: ['Um zero em ]0, 1[', 'Nenhum zero', 'f(0,5) = 0'],
      answer: 0,
    },
    {
      prompt: 'f(x) = 1/x tem f(−1) < 0 < f(1). Tem um zero em ]−1, 1[?',
      options: ['Sim, por Bolzano', 'Não: não é contínua em 0', 'Sim, em x = 0'],
      answer: 1,
    },
    {
      prompt: 'Quanto mede o intervalo [0, 1] ao fim de 3 passos de bisseção?',
      options: ['1/3', '1/6', '1/8'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [coefs, a] = [[1, 0, c.int(-3, 3), c.int(-9, 9)], c.int(-3, 2)]
      const [fa, fb] = [at(coefs, a), at(coefs, a + 1)]
      const sure = fa * fb < 0
      return c.ask(
        `f(x) = ${poly(coefs)}. O teorema de Bolzano garante um zero em ${open(a, a + 1)}?`,
        sure ? 'Sim' : 'Não garante',
        [sure ? 'Não garante' : 'Sim'],
        `f(${dec(a)}) = ${dec(fa)} e f(${dec(a + 1)}) = ${dec(fb)}: ${sure ? 'sinais contrários, e f é contínua (polinómio)' : 'não há troca de sinal, o teorema nada garante'}.`,
      )
    },
    (c) => {
      const k = c.int(2, 15)
      const n = k * k + c.int(1, 2 * k)
      return c.ask(
        `Em que intervalo está a solução positiva de x² = ${n}?`,
        open(k, k + 1),
        [open(k - 1, k), open(k + 1, k + 2), open(Math.floor(n / 2), Math.floor(n / 2) + 1)],
        `f(x) = x² − ${n}: f(${k}) = ${k * k - n} < 0 e f(${k + 1}) = ${(k + 1) ** 2 - n} > 0.`,
      )
    },
    (c) => {
      const coefs = [1, 0, 1, -c.int(2, 40)]
      let low = 0
      while (at(coefs, low + 1) < 0) low += 1
      const mid = low + 0.5
      const fm = at(coefs, mid)
      const right = fm > 0 ? `]${dec(low)}; ${dec(mid)}[` : `]${dec(mid)}; ${dec(low + 1)}[`
      return c.ask(
        `f(x) = ${poly(coefs)} tem um zero em ${open(low, low + 1)}. Um passo de bisseção: f(${dec(mid)}) = ${dec(fm)}. Em que intervalo fica o zero?`,
        right,
        [`]${dec(low)}; ${dec(mid)}[`, `]${dec(mid)}; ${dec(low + 1)}[`, open(low + 1, low + 2)],
        `f(${dec(low)}) < 0 e f(${dec(low + 1)}) > 0; como f(${dec(mid)}) ${fm > 0 ? '> 0, a troca de sinal está à esquerda' : '< 0, a troca de sinal está à direita'}.`,
      )
    },
    (c) => {
      const [length, digits] = [c.pick([1, 2, 4] as const), c.pick([1, 2, 3] as const)]
      const precision = 10 ** -digits
      const steps = Math.ceil(Math.log2(length / precision))
      return c.num(
        `Partindo de um intervalo de comprimento ${length}, quantos passos de bisseção são precisos, no mínimo, para o intervalo ficar com menos de ${dec(precision)}?`,
        steps,
        `${length}/2ⁿ < ${dec(precision)} ⇔ 2ⁿ > ${dec(length / precision)}; 2${sup(steps - 1)} = ${2 ** (steps - 1)} não chega, 2${sup(steps)} = ${2 ** steps}: n = ${steps}.`,
      )
    },
    (c) => {
      const [a, b, n] = [c.int(-3, 3), c.int(1, 4), c.int(2, 6)]
      return c.num(
        `Aplicam-se ${n} passos de bisseção ao intervalo [${dec(a)}, ${dec(a + b)}]. Quanto mede o intervalo final? (decimal)`,
        b / 2 ** n,
        `${b} / 2${sup(n)} = ${dec(b / 2 ** n)}.`,
        0.0001,
      )
    },
    (c) => {
      const [fa, fb, inside] = [c.int(-9, 0), c.int(1, 12), c.int(0, 1) === 1]
      const v = inside ? c.int(fa, fb) : fb + c.int(1, 5)
      return c.ask(
        `f é contínua em [1, 4], com f(1) = ${dec(fa)} e f(4) = ${dec(fb)}. Pode garantir-se que f(x) = ${dec(v)} para algum x em [1, 4]?`,
        inside ? 'Sim' : 'Não garante',
        [inside ? 'Não garante' : 'Sim'],
        inside
          ? `${dec(v)} está entre ${dec(fa)} e ${dec(fb)}: pelo teorema dos valores intermédios, sim.`
          : `${dec(v)} não está entre ${dec(fa)} e ${dec(fb)}: o teorema nada garante (pode ou não acontecer).`,
      )
    },
    (c) => {
      const k = c.int(2, 6)
      const n = k ** 3 + c.int(1, 3 * k * k)
      return c.ask(
        `Em que intervalo está a solução de x³ = ${n}?`,
        open(k, k + 1),
        [open(k - 1, k), open(k + 1, k + 2), open(k * k, k * k + 1)],
        `${k}³ = ${k ** 3} < ${n} < ${(k + 1) ** 3} = ${k + 1}³, e x³ é contínua e crescente.`,
      )
    },
    (c) => {
      const a = c.int(-5, 5)
      return c.ask(
        `f(x) = 1/(${poly([1, -a])}) tem f(${dec(a - 1)}) < 0 e f(${dec(a + 1)}) > 0. Tem algum zero em [${dec(a - 1)}, ${dec(a + 1)}]?`,
        'Não',
        ['Sim, por Bolzano', 'Sim, em x = ' + dec(a), 'Não sabemos sem mais contas'],
        `Uma fração 1/(…) nunca é 0; Bolzano não se aplica porque f não é contínua em x = ${dec(a)}.`,
      )
    },
    (c) => {
      const [coefs, a] = [[1, 0, -c.int(3, 9), c.int(-5, 5)], c.int(-4, 3)]
      const values = [a, a + 1, a + 2].map((x) => at(coefs, x))
      const changes = values.slice(1).filter((value, i) => value * values[i] < 0).length
      return c.num(
        `f(x) = ${poly(coefs)}: f(${dec(a)}) = ${dec(values[0])}, f(${dec(a + 1)}) = ${dec(values[1])}, f(${dec(a + 2)}) = ${dec(values[2])}. Em quantos dos intervalos ${open(a, a + 1)} e ${open(a + 1, a + 2)} garante Bolzano um zero?`,
        changes,
        `Conta as trocas de sinal entre valores seguidos: ${changes}.`,
      )
    },
  ],
})
