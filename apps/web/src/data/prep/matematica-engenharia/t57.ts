import { dec, poly, sub } from '../kit'
import { topic } from './topic'

// Topic 57: sequences, general term and recursion. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.1;
// written from scratch.

const two = (value: number) => Math.round(value * 100) / 100

/** "uₙ = 3n − 2". */
const general = (a: number, b: number) => `uₙ = ${poly([a, b], 'n')}`

export default topic({
  id: 't57',
  intro: [
    'Uma sucessão é uma lista ordenada de números: u₁, u₂, u₃, … Formalmente é uma função cujo domínio são os naturais: a cada ordem n corresponde o termo uₙ. O termo geral é a fórmula que dá uₙ a partir de n; por exemplo, uₙ = 2n + 1 dá 3, 5, 7, 9, …',
    'Também se pode definir uma sucessão por recorrência: dá-se o primeiro termo e a regra que constrói o seguinte a partir do anterior, como u₁ = 2 e uₙ₊₁ = 3uₙ. Para chegar a u₅ é preciso calcular todos os anteriores, um a um.',
    'Uma sucessão é crescente se cada termo é maior que o anterior (uₙ₊₁ − uₙ > 0 para todo n) e decrescente se é menor. Para saber se um número v é termo, resolve-se uₙ = v: só é termo se a solução for um número natural.',
  ],
  rule: 'Termo geral: uₙ em função de n · recorrência: u₁ e uₙ₊₁ a partir de uₙ · crescente: uₙ₊₁ − uₙ > 0 · v é termo se uₙ = v tem solução natural.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'uₙ = n² − 1: u₄ = 16 − 1 = 15', note: 'Substituir n por 4.' },
        { text: 'uₙ = 3n + 2 = 41 ⇔ n = 13: 41 é o 13.º termo', note: 'n natural, logo é termo.' },
        { text: 'uₙ = 3n + 2 = 40 ⇔ n = 38/3: 40 não é termo', note: 'n não é natural.' },
        { text: 'u₁ = 2, uₙ₊₁ = 3uₙ: 2, 6, 18, 54', note: 'Cada termo vem do anterior.' },
        {
          text: 'uₙ = 2n + 1: u₃ = 2 × 3 + 1 = 7, mas u₃ é «o 3»?',
          note: 'Erro comum: confundir a ordem n com o valor do termo.',
        },
      ],
    },
  ],
  points: [
    'Ordem n (posição) e termo uₙ (valor) são coisas diferentes.',
    'Recorrência: calcula os termos um a um.',
    'Crescente: uₙ₊₁ − uₙ > 0.',
    'É termo se n sai natural.',
  ],
  quiz: [
    { prompt: 'Se uₙ = 2n + 1, quanto é u₅?', options: ['11', '10', '7'], answer: 0 },
    { prompt: 'Se u₁ = 1 e uₙ₊₁ = 2uₙ, quanto é u₄?', options: ['4', '8', '16'], answer: 1 },
    {
      prompt: 'A sucessão uₙ = 5 − 2n é…',
      options: ['crescente', 'constante', 'decrescente'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, b, k] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(-9, 9), c.int(2, 30)]
      return c.num(
        `Se ${general(a, b)}, quanto é u${sub(k)}?`,
        a * k + b,
        `${dec(a)} × ${k}${b === 0 ? '' : ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}`} = ${dec(a * k + b)}.`,
      )
    },
    (c) => {
      const [a, b, k] = [c.int(1, 4), c.int(-9, 9), c.int(2, 12)]
      return c.num(
        `Se uₙ = ${poly([a, 0, b], 'n')}, quanto é u${sub(k)}?`,
        a * k * k + b,
        `${a === 1 ? '' : `${a} × `}${k}²${b === 0 ? '' : ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}`} = ${dec(a * k * k + b)}.`,
      )
    },
    (c) => {
      const [a, b, d, k] = [c.int(1, 5), c.int(-5, 5), c.int(1, 5), c.int(1, 20)]
      const value = (a * k + b) / (k + d)
      return c.num(
        `Se uₙ = (${poly([a, b], 'n')}) / (n + ${d}), quanto é u${sub(k)}? (2 casas decimais)`,
        two(value),
        `${dec(a * k + b)} / ${k + d} ≈ ${dec(two(value))}.`,
        0.011,
      )
    },
    (c) => {
      const [a, b, n] = [c.int(2, 9), c.int(-20, 20), c.int(5, 60)]
      return c.num(
        `Na sucessão ${general(a, b)}, que ordem tem o termo ${dec(a * n + b)}?`,
        n,
        `${poly([a, b], 'n')} = ${dec(a * n + b)} ⇔ ${a}n = ${a * n} ⇔ n = ${n}.`,
      )
    },
    (c) => {
      const [first, m, add] = [c.int(1, 5), c.int(2, 3), c.int(-3, 3)]
      const list = [first]
      for (let at = 1; at < 4; at += 1) list.push(m * list[at - 1] + add)
      return c.num(
        `Uma sucessão tem u₁ = ${first} e uₙ₊₁ = ${m}uₙ${add === 0 ? '' : ` ${add < 0 ? '−' : '+'} ${Math.abs(add)}`}. Quanto é u₄?`,
        list[3],
        `Termo a termo: ${list.map((value) => dec(value)).join(', ')}.`,
      )
    },
    (c) => {
      const [p, q] = [c.int(1, 5), c.int(1, 5)]
      const list = [p, q]
      for (let at = 2; at < 7; at += 1) list.push(list[at - 1] + list[at - 2])
      return c.num(
        `Uma sucessão tem u₁ = ${p}, u₂ = ${q} e cada termo seguinte é a soma dos dois anteriores. Quanto é u₇?`,
        list[6],
        `Termo a termo: ${list.join(', ')}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(-5, 5), c.int(-9, 9)]
      const kind = a > 0 ? 'Crescente' : a < 0 ? 'Decrescente' : 'Constante'
      return c.ask(
        `A sucessão ${general(a, b)} é…`,
        kind,
        ['Crescente', 'Decrescente', 'Constante'],
        `uₙ₊₁ − uₙ = ${dec(a)}, ${a > 0 ? 'positivo' : a < 0 ? 'negativo' : 'zero'}: ${kind.toLowerCase()}.`,
      )
    },
    (c) => {
      const [a, b, n, term] = [c.int(2, 9), c.int(-9, 9), c.int(3, 40), c.int(0, 1) === 1]
      const value = a * n + b + (term ? 0 : 1)
      const order = (value - b) / a
      return c.ask(
        `${dec(value)} é termo da sucessão ${general(a, b)}?`,
        term ? 'Sim' : 'Não',
        [term ? 'Não' : 'Sim'],
        `${poly([a, b], 'n')} = ${dec(value)} ⇔ n = ${term ? order : `${value - b}/${a}`}, ${term ? 'que é natural' : 'que não é natural'}.`,
      )
    },
    (c) => {
      const [u1, r] = [c.int(-5, 9), c.int(2, 6) * c.pick([1, -1] as const)]
      const firsts = [0, 1, 2, 3].map((at) => dec(u1 + at * r)).join(', ')
      return c.ask(
        `Qual é o termo geral da sucessão ${firsts}, …?`,
        general(r, u1 - r),
        [general(r, u1), general(u1 - r, r), general(r, u1 + r)],
        `Cada termo soma ${dec(r)}, logo uₙ = ${dec(r)}n + b, e u₁ = ${dec(u1)} dá b = ${dec(u1 - r)}.`,
      )
    },
  ],
})
