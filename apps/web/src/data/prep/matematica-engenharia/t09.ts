import { dec, poly, sup } from '../kit'
import { topic } from './topic'

// Topic 9: algebraic expressions. Theme from College Algebra 2e (CC BY 4.0), section 1.4; written from scratch.

const TIMES = [
  [2, 'O dobro'],
  [3, 'O triplo'],
  [4, 'O quádruplo'],
] as const

export default topic({
  id: 't09',
  intro: [
    'Uma expressão algébrica mistura números e letras (variáveis): 3x + 2 é "o triplo de um número mais dois". Cada parcela é um termo; o número que multiplica a letra é o coeficiente. Termos semelhantes têm exatamente a mesma parte literal (3x e −5x; 2x² e x²) e só esses se juntam, somando os coeficientes.',
    'A propriedade distributiva tira parênteses: k(a + b) = ka + kb, e o k multiplica TODOS os termos lá dentro. Um menos antes de parênteses troca o sinal de cada termo: −(x − 3) = −x + 3.',
    'O valor numérico obtém-se trocando a letra pelo número, sempre entre parênteses quando é negativo: para x = −2, x² = (−2)² = 4. E atenção: x² + x² = 2x², não x⁴; somar não mexe nos expoentes.',
  ],
  rule: 'Só se juntam termos semelhantes (a mesma letra com o mesmo expoente) · k(a + b) = ka + kb · −(a − b) = −a + b · ao substituir, o número negativo vai entre parênteses.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '4x + 3 − x + 5 = 3x + 8', note: 'Os x com os x, os números com os números.' },
        { text: '3(2x − 5) = 6x − 15', note: 'O 3 multiplica os dois termos.' },
        { text: '5x − (2x − 4) = 5x − 2x + 4 = 3x + 4', note: 'O menos troca o sinal do −4.' },
        { text: 'Para x = −2: x² − 3x = 4 + 6 = 10', note: 'Substituir com parênteses: (−2)² − 3(−2).' },
        { text: '2(x + 3) ≠ 2x + 3', note: 'Erro comum: multiplicar só o primeiro termo.' },
      ],
    },
  ],
  points: [
    'Termos semelhantes: a mesma letra com o mesmo expoente.',
    'Somar termos semelhantes soma os coeficientes; os expoentes ficam.',
    'A distributiva multiplica todos os termos dentro dos parênteses.',
    'Um menos antes de parênteses troca todos os sinais lá dentro.',
  ],
  quiz: [
    { prompt: 'Quanto é 3x + 2x?', options: ['5x²', '5x', '6x'], answer: 1 },
    { prompt: 'Quanto é −(x − 4)?', options: ['−x − 4', 'x + 4', '−x + 4'], answer: 2 },
    { prompt: 'Qual é o valor de 2x + 1 para x = −3?', options: ['−5', '7', '−7'], answer: 0 },
  ],
  exercises: [
    (c) => {
      const [a, b, v] = [c.int(2, 9), c.int(-10, 10), c.int(-6, 6)]
      return c.num(
        `Qual é o valor de ${poly([a, b])} para x = ${dec(v)}?`,
        a * v + b,
        `${a} × (${dec(v)})${b === 0 ? '' : ` ${b < 0 ? '−' : '+'} ${Math.abs(b)}`} = ${dec(a * v + b)}.`,
      )
    },
    (c) => {
      const [a, b, k, v] = [c.int(1, 4), c.int(-6, 6), c.int(-9, 9), -c.int(1, 5)]
      return c.num(
        `Qual é o valor de ${poly([a, b, k])} para x = ${dec(v)}?`,
        a * v * v + b * v + k,
        `Com parênteses: (${dec(v)})² = ${v * v}, por isso ${a * v * v} ${b * v < 0 ? '−' : '+'} ${Math.abs(b * v)} ${k < 0 ? '−' : '+'} ${Math.abs(k)} = ${dec(a * v * v + b * v + k)}.`,
      )
    },
    (c) => {
      const [a, b, k, d] = [c.int(2, 9), c.int(1, 9), -c.int(1, 9), c.int(-9, 9)]
      return c.ask(
        `Simplifica ${poly([a, b])} ${k < 0 ? '−' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}x ${d < 0 ? '−' : '+'} ${Math.abs(d)}.`,
        poly([a + k, b + d]),
        [poly([a - k, b + d]), poly([a + k, b - d]), poly([a + k + b + d, 0])],
        `Os x: ${a} ${k < 0 ? '−' : '+'} ${Math.abs(k)} = ${dec(a + k)}; os números: ${b} ${d < 0 ? '−' : '+'} ${Math.abs(d)} = ${dec(b + d)}.`,
      )
    },
    (c) => {
      const [k, a, b] = [c.int(2, 9), c.int(1, 9), c.int(-9, 9) || 4]
      return c.ask(
        `Desenvolve ${k}(${poly([a, b])}).`,
        poly([k * a, k * b]),
        [poly([k * a, b]), poly([a, k * b]), poly([k + a, k + b])],
        `O ${k} multiplica os dois termos: ${k} × ${poly([a, 0])} e ${k} × (${dec(b)}).`,
      )
    },
    (c) => {
      const [k, a, b] = [c.int(3, 9), c.int(1, 6), c.int(1, 9)]
      return c.ask(
        `Simplifica ${poly([k, 0])} − (${poly([a, -b])}).`,
        poly([k - a, b]),
        [poly([k - a, -b]), poly([k + a, -b]), poly([k - a, 0])],
        `O menos troca os sinais: ${poly([k, 0])} − ${poly([a, 0])} + ${b} = ${poly([k - a, b])}.`,
      )
    },
    (c) => {
      const [k, m, a, b] = [c.int(2, 6), c.int(2, 6), c.int(1, 6), c.int(1, 6)]
      return c.ask(
        `Simplifica ${k}(${poly([1, a])}) − ${m}(${poly([1, -b])}).`,
        poly([k - m, k * a + m * b]),
        [poly([k - m, k * a - m * b]), poly([k + m, k * a + m * b]), poly([k - m, a + b])],
        `Distribui: ${poly([k, k * a])} − ${poly([m, 0])} + ${m * b}; depois junta os termos semelhantes.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(2, 8), c.int(2, 8)]
      return c.ask(
        `Simplifica ${a}x² + ${b}x².`,
        poly([a + b, 0, 0]),
        [`${a + b}x${sup(4)}`, poly([a * b, 0, 0]), poly([a + b, 0])],
        'Somar termos semelhantes soma os coeficientes; o expoente fica 2.',
      )
    },
    (c) => {
      const [[k, words], m] = [c.pick(TIMES), c.int(2, 12)]
      return c.ask(
        `${words} de um número x, menos ${m}, escreve-se…`,
        `${k}x − ${m}`,
        [`${k}(x − ${m})`, `x${sup(k)} − ${m}`, `${m} − ${k}x`],
        `Primeiro ${words.toLowerCase()} (${k}x), depois tira-se ${m}.`,
      )
    },
    (c) => {
      const [a, b] = [c.int(1, 9), c.int(2, 5)]
      return c.ask(
        `Um retângulo tem lados x + ${a} e ${b}x. Qual é o perímetro?`,
        poly([2 + 2 * b, 2 * a]),
        [poly([1 + b, a]), poly([2 + 2 * b, a]), poly([b, a * b])],
        `2(x + ${a}) + 2(${b}x) = ${poly([2, 2 * a])} + ${poly([2 * b, 0])} = ${poly([2 + 2 * b, 2 * a])}.`,
      )
    },
  ],
})
