import { dec, poly } from '../kit'
import { topic } from './topic'

// Topic 12: linear equations. Theme from College Algebra 2e (CC BY 4.0), section 2.2; written from scratch.

const KINDS = ['Possível e determinada', 'Impossível', 'Possível e indeterminada'] as const

export default topic({
  id: 't12',
  intro: [
    'Uma equação é uma igualdade com uma incógnita; resolvê-la é encontrar os valores que a tornam verdadeira. A regra de ouro: o que se faz a um membro faz-se ao outro (somar, subtrair, multiplicar ou dividir pelo mesmo número diferente de zero). Na prática, "passar para o outro lado" troca a operação: o que soma passa a subtrair.',
    'O método: (1) tira os parênteses; (2) junta os termos com x num membro e os números no outro; (3) simplifica; (4) divide pelo coeficiente do x; (5) verifica, substituindo na equação inicial.',
    'Há três casos: uma solução (possível e determinada), nenhuma (impossível, como 0x = 5) ou todas (possível e indeterminada, como 0x = 0). Nos problemas, o passo mais difícil é escrever a equação: dá nome à incógnita e traduz cada frase.',
  ],
  rule: 'O que se faz a um membro faz-se ao outro · ax + b = c ⇔ x = (c − b)/a (a ≠ 0) · 0x = k: impossível se k ≠ 0, indeterminada se k = 0 · verifica sempre.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '3x − 5 = 10 ⇔ 3x = 15 ⇔ x = 5', note: 'O −5 passa a +5; depois divide-se por 3.' },
        { text: '5x + 2 = 2x + 14 ⇔ 3x = 12 ⇔ x = 4', note: 'Os x para um lado, os números para o outro.' },
        { text: '2(x − 3) = x + 1 ⇔ 2x − 6 = x + 1 ⇔ x = 7', note: 'Primeiro os parênteses.' },
        { text: 'x + 2 = x + 5 ⇔ 0x = 3: impossível', note: 'Nenhum número serve.' },
        { text: '−2x = 8 ⇔ x = −4', note: 'Erro comum: dividir e esquecer o sinal do coeficiente.' },
      ],
    },
  ],
  points: [
    'O que se faz a um membro faz-se ao outro.',
    'Parênteses primeiro, depois x para um lado e números para o outro.',
    'Divide pelo coeficiente do x, com o sinal dele.',
    'Verifica a solução na equação inicial.',
  ],
  quiz: [
    { prompt: 'Resolve 3x − 5 = 10.', options: ['x = 5', 'x = 15', 'x = 5/3'], answer: 0 },
    { prompt: 'Resolve 2(x + 1) = 8.', options: ['x = 4', 'x = 3', 'x = 7/2'], answer: 1 },
    {
      prompt: 'Resolve x + 2 = x + 5.',
      options: ['x = 3', 'Qualquer x serve', 'Não tem solução'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [x, a, b] = [c.int(-9, 12), c.int(2, 9), c.int(-15, 15)]
      return c.num(
        `Resolve ${poly([a, b])} = ${dec(a * x + b)}.`,
        x,
        `${a}x = ${dec(a * x + b)} ${b < 0 ? '+' : '−'} ${Math.abs(b)} = ${dec(a * x)}, e x = ${dec(a * x)} ÷ ${a} = ${dec(x)}.`,
      )
    },
    (c) => {
      const [x, a, b] = [c.int(-8, 10), c.int(3, 9), c.int(-12, 12)]
      const k = c.int(1, a - 1)
      const d = a * x + b - k * x
      return c.num(
        `Resolve ${poly([a, b])} = ${poly([k, d])}.`,
        x,
        `${a}x − ${k}x = ${dec(d)} ${b < 0 ? '+' : '−'} ${Math.abs(b)}: ${poly([a - k, 0])} = ${dec((a - k) * x)}, logo x = ${dec(x)}.`,
      )
    },
    (c) => {
      const [x, k, a] = [c.int(-6, 10), c.int(2, 7), c.int(-9, 9) || 3]
      return c.num(
        `Resolve ${k}(${poly([1, a])}) = ${dec(k * (x + a))}.`,
        x,
        `Divide por ${k}: ${poly([1, a])} = ${dec(x + a)}, logo x = ${dec(x)}.`,
      )
    },
    (c) => {
      const [x, k, m, a, b] = [c.int(-6, 9), c.int(3, 7), c.int(1, 2), c.int(1, 6), c.int(1, 6)]
      const r = k * (x - a) - m * (x + b)
      return c.num(
        `Resolve ${k}(${poly([1, -a])}) − ${m === 1 ? '' : m}(${poly([1, b])}) = ${dec(r)}.`,
        x,
        `Tira os parênteses: ${poly([k, -k * a])} − ${poly([m, m * b])} = ${dec(r)}, ou seja, ${poly([k - m, -k * a - m * b])} = ${dec(r)}; x = ${dec(x)}.`,
      )
    },
    (c) => {
      const [a, b, kind] = [c.int(2, 7), c.int(1, 9), c.int(0, 2)]
      const d = kind === 0 ? c.int(1, 6) : 0
      const right = kind === 1 ? poly([a, a * b + c.int(1, 5)]) : poly([a + d, a * b])
      const equation =
        kind === 2 ? `${a}(${poly([1, b])}) = ${poly([a, a * b])}` : `${a}(${poly([1, b])}) = ${right}`
      const answer = KINDS[kind] ?? KINDS[0]
      return c.ask(
        `Classifica a equação ${equation}.`,
        answer,
        KINDS.filter((name) => name !== answer),
        kind === 0
          ? 'Fica um x com coeficiente diferente de zero: uma só solução.'
          : kind === 1
            ? 'Os x anulam-se e fica 0x igual a um número diferente de zero: nenhuma solução.'
            : 'Os dois membros são iguais: 0x = 0, qualquer x serve.',
      )
    },
    (c) => {
      const x = c.int(5, 60)
      return c.num(
        `A soma de três números inteiros consecutivos é ${3 * x + 3}. Qual é o menor?`,
        x,
        `x + (x + 1) + (x + 2) = 3x + 3 = ${3 * x + 3}, logo 3x = ${3 * x} e x = ${x}.`,
      )
    },
    (c) => {
      const [base, perKm, km] = [100 * c.int(3, 10), 50 * c.int(2, 8), c.int(3, 25)]
      return c.num(
        `Um táxi cobra ${base} Kz de bandeirada e ${perKm} Kz por km. Uma corrida custou ${base + perKm * km} Kz. Quantos km fez?`,
        km,
        `${base} + ${perKm}x = ${base + perKm * km}, logo ${perKm}x = ${perKm * km} e x = ${km}.`,
      )
    },
    (c) => {
      const [k, son] = [c.int(3, 4), c.int(5, 14)]
      const years = son * (k - 2)
      return c.num(
        `O pai tem ${k === 3 ? 'o triplo' : 'o quádruplo'} da idade do filho. Daqui a ${years} anos terá o dobro. Que idade tem o filho?`,
        son,
        `${k}x + ${years} = 2(x + ${years}) ⇔ ${k - 2 === 1 ? '' : k - 2}x = ${years} ⇔ x = ${son}.`,
      )
    },
    (c) => {
      const [a, b, v] = [c.int(2, 9), c.int(-9, 9), c.int(-5, 5)]
      const holds = c.int(0, 1) === 1
      const result = a * v + b + (holds ? 0 : c.int(1, 3))
      return c.ask(
        `x = ${dec(v)} é solução de ${poly([a, b])} = ${dec(result)}?`,
        holds ? 'Sim' : 'Não',
        [holds ? 'Não' : 'Sim'],
        `Substitui: ${a} × (${dec(v)}) ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${dec(a * v + b)}${holds ? '' : `, que não é ${dec(result)}`}.`,
      )
    },
  ],
})
