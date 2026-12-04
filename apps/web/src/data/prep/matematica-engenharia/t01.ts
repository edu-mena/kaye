import { dec } from '../kit'
import { topic } from './topic'

// Topic 1: the order of operations. Theme from OpenStax Prealgebra 2e (CC BY 4.0), section 1.4; written from scratch.

export default topic({
  id: 't01',
  intro: [
    'Uma expressão numérica só tem um valor certo porque toda a gente a calcula pela mesma ordem. Sem essa ordem, 2 + 3 × 4 dava 20 a uns e 14 a outros. Nos exames de acesso a Engenharia, muitas perguntas perdem-se aqui e não no conteúdo difícil.',
    'A ordem é: primeiro o que está dentro de parênteses (de dentro para fora), depois as potências, depois as multiplicações e divisões, e por fim as adições e subtrações. Multiplicação e divisão têm a mesma prioridade, por isso fazem-se da esquerda para a direita; o mesmo com a adição e a subtração.',
    'Cuidado com o sinal menos: em −3², a potência só se aplica ao 3, por isso dá −9. Para elevar o −3, escreve-se (−3)², que dá 9.',
  ],
  rule: 'Parênteses → potências → × e ÷ (da esquerda para a direita) → + e − (da esquerda para a direita).',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '2 + 3 × 4 = 2 + 12 = 14', note: 'A multiplicação vem antes da adição.' },
        { text: '(2 + 3) × 4 = 5 × 4 = 20', note: 'Os parênteses mudam a ordem.' },
        { text: '20 ÷ 4 × 5 = 5 × 5 = 25', note: 'Da esquerda para a direita: não é 20 ÷ 20.' },
        { text: '−3² = −9, mas (−3)² = 9', note: 'Erro comum: elevar o sinal sem parênteses.' },
        { text: '2 × [10 − 2 × (5 − 3)] = 2 × [10 − 4] = 12', note: 'Parênteses de dentro para fora.' },
      ],
    },
  ],
  points: [
    'Parênteses primeiro, de dentro para fora.',
    'Potências antes de multiplicar ou dividir.',
    '× e ÷ têm a mesma prioridade: da esquerda para a direita. O mesmo com + e −.',
    '−a² é o simétrico de a²; (−a)² é positivo.',
  ],
  quiz: [
    { prompt: 'Quanto é 6 + 4 × 2?', options: ['20', '14', '12'], answer: 1 },
    { prompt: 'Quanto é 12 ÷ 3 × 2?', options: ['8', '2', '6'], answer: 0 },
    { prompt: 'Quanto é −2⁴?', options: ['16', '−8', '−16'], answer: 2 },
  ],
  exercises: [
    (c) => {
      const [a, b, d] = [c.int(2, 20), c.int(2, 9), c.int(2, 9)]
      return c.num(
        `Calcula ${a} + ${b} × ${d}.`,
        a + b * d,
        `Primeiro ${b} × ${d} = ${b * d}, depois soma ${a}.`,
      )
    },
    (c) => {
      const [a, b, d] = [c.int(2, 12), c.int(2, 12), c.int(2, 9)]
      return c.num(`Calcula (${a} + ${b}) × ${d}.`, (a + b) * d, `Os parênteses primeiro: ${a + b} × ${d}.`)
    },
    (c) => {
      const [b, k, a] = [c.int(2, 9), c.int(2, 9), c.int(20, 60)]
      return c.num(
        `Calcula ${a} − ${b * k} ÷ ${b}.`,
        a - k,
        `A divisão vem antes da subtração: ${b * k} ÷ ${b} = ${k}, e ${a} − ${k} = ${a - k}.`,
      )
    },
    (c) => {
      const [y, m, z] = [c.int(2, 6), c.int(2, 9), c.int(2, 9)]
      return c.num(
        `Calcula ${y * m} ÷ ${y} × ${z}.`,
        m * z,
        `Da esquerda para a direita: ${y * m} ÷ ${y} = ${m}, e ${m} × ${z} = ${m * z}.`,
      )
    },
    (c) => {
      const a = c.int(2, 9)
      return c.ask(
        `Quanto é −${a}²?`,
        dec(-a * a),
        [dec(a * a), dec(-2 * a), dec(2 * a)],
        `A potência só se aplica ao ${a}: −(${a}²) = ${dec(-a * a)}.`,
      )
    },
    (c) => {
      const [a, b, d] = [c.int(1, 20), c.int(2, 6), c.int(2, 5)]
      return c.num(
        `Calcula ${a} + ${b}² × ${d}.`,
        a + b * b * d,
        `Potência, depois produto, depois soma: ${b}² = ${b * b}, ${b * b} × ${d} = ${b * b * d}.`,
      )
    },
    (c) => {
      const [a, b, d] = [c.int(6, 15), c.int(1, 5), c.int(1, 20)]
      return c.num(
        `Calcula (${a} − ${b})² − ${d}.`,
        (a - b) ** 2 - d,
        `(${a} − ${b})² = ${a - b}² = ${(a - b) ** 2}; depois subtrai ${d}.`,
      )
    },
    (c) => {
      const [a, b, d, e] = [c.int(2, 9), c.int(2, 9), c.int(2, 9), c.int(2, 9)]
      return c.num(
        `Calcula ${a} × ${b} − ${d} × ${e}.`,
        a * b - d * e,
        `Os dois produtos primeiro: ${a * b} − ${d * e}.`,
      )
    },
    (c) => {
      const [b, d, e] = [c.int(2, 5), c.int(6, 12), c.int(1, 5)]
      const a = c.int(b * (d - e) + 1, b * (d - e) + 20)
      return c.num(
        `Calcula 2 × [${a} − ${b} × (${d} − ${e})].`,
        2 * (a - b * (d - e)),
        `De dentro para fora: ${d} − ${e} = ${d - e}; ${b} × ${d - e} = ${b * (d - e)}; ${a} − ${b * (d - e)} = ${a - b * (d - e)}; vezes 2.`,
      )
    },
    (c) => {
      const [a, b, d, e] = [c.int(2, 9), c.int(2, 9), c.int(6, 12), c.int(1, 5)]
      return c.ask(
        `Em ${a} + ${b} × (${d} − ${e}), qual é a primeira operação a fazer?`,
        `${d} − ${e}`,
        [`${a} + ${b}`, `${b} × ${d}`],
        'Primeiro o que está dentro dos parênteses.',
      )
    },
  ],
})
