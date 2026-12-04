import { arrange, sup, thousands } from '../kit'
import { topic } from './topic'

// Topic 81: the fundamental counting principle. Theme from OpenStax College Algebra 2e (CC BY 4.0), section 9.5;
// written from scratch.

export default topic({
  id: 't81',
  intro: [
    'Princípio da multiplicação: se uma escolha se faz em etapas, com m maneiras na primeira e n na segunda (seja qual for a primeira), há m × n maneiras ao todo. Com mais etapas, multiplica-se tudo: 3 camisas, 4 calças e 2 pares de sapatos dão 3 × 4 × 2 = 24 conjuntos.',
    'Princípio da adição: se a escolha é de um grupo OU de outro, sem sobreposição, somam-se as possibilidades: escolher um livro entre 5 romances ou 7 policiais dá 5 + 7 = 12 maneiras. A palavra «e» (etapas) leva a multiplicar; «ou» (alternativas) leva a somar.',
    'Atenção às restrições: num código de 4 algarismos há 10 × 10 × 10 × 10 = 10 000 hipóteses, mas com algarismos todos diferentes há 10 × 9 × 8 × 7 = 5040, porque cada algarismo usado deixa de estar disponível. Num número de 3 algarismos o primeiro não pode ser 0.',
  ],
  rule: 'Etapas («e»): multiplicar · alternativas («ou», sem sobreposição): somar · com repetição: n × n × … · sem repetição: n × (n − 1) × … · primeiro algarismo ≠ 0.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '3 entradas, 5 pratos, 2 sobremesas: 30 menus', note: '3 × 5 × 2.' },
        { text: 'Código de 4 algarismos: 10⁴ = 10 000', note: 'Pode repetir.' },
        { text: 'Números de 3 algarismos: 9 × 10 × 10 = 900', note: 'O primeiro não é 0.' },
        {
          text: 'Pares de 3 algarismos diferentes de {1, …, 5}: 2 × 4 × 3 = 24',
          note: 'Começar pela restrição (o último).',
        },
        { text: '5 romances ou 7 policiais: 35 escolhas?', note: 'Erro comum: é «ou», soma-se: 12.' },
      ],
    },
  ],
  points: [
    '«E» multiplica, «ou» soma.',
    'Sem repetição: cada etapa tem menos uma opção.',
    'Começa pela etapa com restrição.',
    'Números: o primeiro algarismo não é 0.',
  ],
  quiz: [
    { prompt: '3 camisas e 4 calças: quantos conjuntos?', options: ['12', '7', '34'], answer: 0 },
    { prompt: 'Quantos códigos de 3 algarismos (0 a 9) há?', options: ['30', '1000', '720'], answer: 1 },
    {
      prompt: 'Escolher um livro entre 4 de Física ou 6 de Química: quantas maneiras?',
      options: ['24', '4', '10'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, b, d] = [c.int(2, 9), c.int(2, 9), c.int(2, 6)]
      return c.num(
        `Uma jovem tem ${a} blusas, ${b} saias e ${d} pares de sapatos. Quantos conjuntos diferentes pode vestir?`,
        a * b * d,
        `Três etapas: ${a} × ${b} × ${d} = ${a * b * d}.`,
      )
    },
    (c) => {
      const k = c.int(3, 6)
      return c.num(
        `Quantos códigos de ${k} algarismos (de 0 a 9, podendo repetir) existem?`,
        10 ** k,
        `10 escolhas em cada posição: 10${sup(k)} = ${thousands(10 ** k)}.`,
      )
    },
    (c) => {
      const [p, q, r] = [c.int(2, 6), c.int(2, 6), c.int(2, 5)]
      return c.num(
        `Há ${p} estradas de Luanda a Dondo, ${q} de Dondo a Malanje e ${r} de Malanje a Saurimo. De quantas maneiras se vai de Luanda a Saurimo, passando por Dondo e Malanje?`,
        p * q * r,
        `${p} × ${q} × ${r} = ${p * q * r}.`,
      )
    },
    (c) => {
      const [p, q, r] = [c.int(3, 15), c.int(3, 15), c.int(2, 9)]
      return c.num(
        `Uma biblioteca tem ${p} livros de Física, ${q} de Química e ${r} de Biologia. De quantas maneiras se escolhe um só livro?`,
        p + q + r,
        `É um ou outro, sem sobreposição: ${p} + ${q} + ${r} = ${p + q + r}.`,
      )
    },
    (c) => {
      const [letters, digits] = [c.int(1, 3), c.int(2, 4)]
      const total = 26 ** letters * 10 ** digits
      return c.num(
        `Uma senha tem ${letters === 1 ? '1 letra' : `${letters} letras`} (26 possíveis, podendo repetir) seguidas de ${digits} algarismos. Quantas senhas há?`,
        total,
        `26${letters === 1 ? '' : sup(letters)} × 10${sup(digits)} = ${thousands(total)}.`,
      )
    },
    (c) => {
      const k = c.int(2, 6)
      const total = arrange(10, k)
      return c.num(
        `Quantos códigos de ${k} algarismos todos diferentes (de 0 a 9) existem?`,
        total,
        `${Array.from({ length: k }, (_, at) => 10 - at).join(' × ')} = ${thousands(total)}.`,
      )
    },
    (c) => {
      const [n, k] = [c.int(3, 9), c.int(2, 4)]
      return c.num(
        `Quantos números de ${k} algarismos se escrevem só com os algarismos 1 a ${n}, podendo repetir?`,
        n ** k,
        `${n} escolhas em cada uma das ${k} posições: ${n}${sup(k)} = ${thousands(n ** k)}.`,
      )
    },
    (c) => {
      const kind = c.pick(['all', 'even', 'distinct'] as const)
      const total = kind === 'all' ? 900 : kind === 'even' ? 450 : 648
      return c.num(
        `Quantos números de 3 algarismos ${kind === 'all' ? '(de 100 a 999)' : kind === 'even' ? 'são pares' : 'têm os algarismos todos diferentes'} existem?`,
        total,
        kind === 'all'
          ? '9 × 10 × 10 = 900 (o primeiro não pode ser 0).'
          : kind === 'even'
            ? '9 × 10 × 5 = 450 (o último é 0, 2, 4, 6 ou 8).'
            : '9 × 9 × 8 = 648 (o primeiro não é 0; os outros não repetem).',
      )
    },
    (c) => {
      const [n, k] = [c.int(5, 9), c.int(2, 4)]
      const evens = Math.floor(n / 2)
      const total = evens * arrange(n - 1, k - 1)
      return c.num(
        `Com os algarismos 1 a ${n}, sem repetir, quantos números pares de ${k} algarismos se podem formar?`,
        total,
        `O último tem de ser par: ${evens} hipóteses; depois ${Array.from({ length: k - 1 }, (_, at) => n - 1 - at).join(' × ')} para os outros: ${thousands(total)}.`,
      )
    },
  ],
})
