import { dec, thousands } from '../kit'
import { topic } from './topic'

// Topic 5: percentages. Theme from OpenStax Prealgebra 2e (CC BY 4.0), sections 6.1 and 6.2; written from scratch.

const kz = (value: number) => `${thousands(value)} Kz`

export default topic({
  id: 't05',
  intro: [
    'Percentagem quer dizer "por cem": 15% é 15/100 = 0,15. Para calcular p% de um valor, multiplica-se o valor por p/100. É a matemática dos preços, dos salários, das taxas de juro e dos rendimentos das máquinas.',
    'Um aumento de p% multiplica o valor por (1 + p/100); um desconto de p% multiplica por (1 − p/100). Assim, um preço de 10 000 Kz com IVA de 14% passa a 10 000 × 1,14 = 11 400 Kz. A variação percentual compara sempre com o valor antigo: (novo − antigo) / antigo × 100%.',
    'Aumentos seguidos multiplicam-se, não se somam: subir 10% e depois 20% é multiplicar por 1,10 × 1,20 = 1,32, ou seja, 32% e não 30%. E descer 10% depois de subir 10% não volta ao valor inicial.',
  ],
  rule: 'p% de x = x × p/100 · aumento de p%: × (1 + p/100) · desconto de p%: × (1 − p/100) · variação = (novo − antigo)/antigo × 100%.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '20% de 4 500 = 4 500 × 0,20 = 900', note: 'p% de x é x × p/100.' },
        { text: '8 000 Kz com 25% de desconto: 8 000 × 0,75 = 6 000 Kz', note: 'Desconto: × (1 − p/100).' },
        {
          text: 'De 2 000 para 2 600: (2 600 − 2 000)/2 000 = 0,30 = 30%',
          note: 'Compara-se com o valor antigo.',
        },
        {
          text: 'Com 14% de IVA custa 11 400 Kz: sem IVA, 11 400 ÷ 1,14 = 10 000 Kz',
          note: 'Para voltar atrás, divide-se.',
        },
        {
          text: '+10% e depois −10%: 1,10 × 0,90 = 0,99, ou seja, −1%',
          note: 'Erro comum: achar que fica igual.',
        },
      ],
    },
  ],
  points: [
    'p% = p/100.',
    'Aumentar p%: × (1 + p/100). Descontar p%: × (1 − p/100).',
    'A variação percentual divide pelo valor antigo.',
    'Aumentos e descontos seguidos multiplicam-se, não se somam.',
  ],
  quiz: [
    { prompt: 'Quanto é 15% de 200?', options: ['15', '30', '20'], answer: 1 },
    {
      prompt: 'Um preço sobe 50% e depois desce 50%. Como fica?',
      options: ['25% mais baixo', 'Igual', '25% mais alto'],
      answer: 0,
    },
    {
      prompt: 'O preço passou de 400 para 500. Qual foi o aumento?',
      options: ['20%', '100%', '25%'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [p, x] = [c.pick([5, 10, 15, 20, 25, 30, 40, 60, 75] as const), 20 * c.int(2, 50)]
      return c.num(`Quanto é ${p}% de ${x}?`, (x * p) / 100, `${x} × ${dec(p / 100)} = ${(x * p) / 100}.`)
    },
    (c) => {
      const [x, p] = [1000 * c.int(2, 50), c.pick([5, 10, 12, 15, 20, 25] as const)]
      return c.num(
        `Um produto custa ${kz(x)} e sobe ${p}%. Quanto passa a custar, em Kz?`,
        (x * (100 + p)) / 100,
        `${kz(x)} × ${dec(1 + p / 100)} = ${kz((x * (100 + p)) / 100)}.`,
      )
    },
    (c) => {
      const [x, p] = [1000 * c.int(2, 50), c.pick([10, 15, 20, 25, 30, 40, 50] as const)]
      return c.num(
        `Um telemóvel de ${kz(x)} tem ${p}% de desconto. Quanto custa, em Kz?`,
        (x * (100 - p)) / 100,
        `${kz(x)} × ${dec(1 - p / 100)} = ${kz((x * (100 - p)) / 100)}.`,
      )
    },
    (c) => {
      const old = 20 * c.int(5, 100)
      const p = c.pick([-40, -25, -20, -10, -5, 5, 10, 15, 20, 25, 50, 75] as const)
      const now = (old * (100 + p)) / 100
      return c.num(
        `Um valor passou de ${old} para ${now}. Qual foi a variação percentual? (Negativa se desceu.)`,
        p,
        `(${now} − ${old}) / ${old} = ${dec(p / 100)}, ou seja, ${dec(p)}%.`,
      )
    },
    (c) => {
      const [p, q] = [c.pick([10, 20, 30, 50] as const), c.pick([10, 20, 25, 50] as const)]
      const total = ((100 + p) * (100 + q)) / 100 - 100
      return c.ask(
        `Um preço sobe ${p}% e depois mais ${q}%. Qual é o aumento total?`,
        `${dec(total)}%`,
        [`${p + q}%`, `${dec((p + q) / 2)}%`, `${dec(total + 5)}%`],
        `Multiplica: ${dec(1 + p / 100)} × ${dec(1 + q / 100)} = ${dec(1 + total / 100)}, ou seja, +${dec(total)}%.`,
      )
    },
    (c) => {
      const p = c.pick([10, 20, 30, 40, 50] as const)
      const total = -(p * p) / 100
      return c.ask(
        `Um salário sobe ${p}% e depois desce ${p}%. Como fica em relação ao inicial?`,
        `${dec(total)}%`,
        ['Igual (0%)', `+${dec(-total)}%`, `${dec(-2 * p)}%`],
        `${dec(1 + p / 100)} × ${dec(1 - p / 100)} = ${dec(1 + total / 100)}: fica ${dec(-total)}% abaixo.`,
      )
    },
    (c) => {
      const [x, p] = [1000 * c.int(2, 40), c.pick([10, 20, 25, 50] as const)]
      const after = (x * (100 + p)) / 100
      return c.num(
        `Depois de um aumento de ${p}%, um bilhete custa ${kz(after)}. Quanto custava antes, em Kz?`,
        x,
        `Divide pelo fator do aumento: ${kz(after)} ÷ ${dec(1 + p / 100)} = ${kz(x)}. Tirar ${p}% de ${kz(after)} dava errado.`,
      )
    },
    (c) => {
      const [p, b] = [5 * c.int(1, 19), 20 * c.int(1, 20)]
      const a = (b * p) / 100
      return c.num(`${a} é que percentagem de ${b}?`, p, `${a} / ${b} = ${dec(p / 100)} = ${p}%.`)
    },
    (c) => {
      const x = 50 * c.int(10, 400)
      return c.num(
        `Um serviço custa ${kz(x)} sem IVA. Com IVA de 14%, quanto custa, em Kz?`,
        (x * 114) / 100,
        `${kz(x)} × 1,14 = ${kz((x * 114) / 100)}.`,
      )
    },
  ],
})
