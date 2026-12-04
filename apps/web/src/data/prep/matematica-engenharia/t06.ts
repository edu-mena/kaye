import { dec, thousands } from '../kit'
import { topic } from './topic'

// Topic 6: ratios, proportions and the rule of three. Theme from OpenStax Prealgebra 2e (CC BY 4.0), sections 5.6 and
// 6.5; written from scratch.

export default topic({
  id: 't06',
  intro: [
    'Uma proporção é uma igualdade entre duas razões: a/b = c/d. Daqui sai a regra mais usada para a resolver: o produto dos extremos é igual ao produto dos meios, a × d = b × c.',
    'Duas grandezas são diretamente proporcionais quando, se uma duplica, a outra também duplica: o quociente é constante (o preço e a quantidade comprada). São inversamente proporcionais quando, se uma duplica, a outra passa a metade: o produto é constante (o número de trabalhadores e os dias de uma obra, a velocidade e o tempo de uma viagem).',
    'A regra de três é só isto: decidir primeiro se a relação é direta ou inversa, e depois escrever a proporção certa. O erro mais comum é fazer sempre a conta "direta", mesmo quando mais trabalhadores significam menos dias.',
  ],
  rule: 'a/b = c/d ⇔ a × d = b × c · diretas: y/x constante · inversas: x × y constante. Primeiro decide se é direta ou inversa.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'x/6 = 10/15 → 15x = 60 → x = 4', note: 'Produto dos extremos = produto dos meios.' },
        {
          text: '3 kg custam 1 200 Kz → 5 kg custam 1 200 × 5/3 = 2 000 Kz',
          note: 'Direta: mais quilos, mais caro.',
        },
        {
          text: '4 pedreiros em 12 dias → 6 pedreiros em 4 × 12 / 6 = 8 dias',
          note: 'Inversa: o produto 48 fica.',
        },
        {
          text: '1 : 50 000 → 3 cm no mapa = 150 000 cm = 1,5 km',
          note: 'Uma escala é uma proporção direta.',
        },
        {
          text: '4 pedreiros em 12 dias → 6 pedreiros em 18 dias?',
          note: 'Erro comum: tratar como direta uma relação inversa.',
        },
      ],
    },
  ],
  points: [
    'Numa proporção, o produto dos extremos é igual ao produto dos meios.',
    'Direta: o quociente é constante. Inversa: o produto é constante.',
    'Antes da conta, pergunta: se uma sobe, a outra sobe ou desce?',
    'Nas escalas, converte as unidades no fim (100 000 cm = 1 km).',
  ],
  quiz: [
    { prompt: 'Em x/4 = 6/8, quanto vale x?', options: ['3', '12', '2'], answer: 0 },
    {
      prompt: '2 máquinas fazem um trabalho em 6 horas. Quanto levam 3 máquinas iguais?',
      options: ['9 horas', '4 horas', '3 horas'],
      answer: 1,
    },
    {
      prompt: 'A velocidade e o tempo de uma mesma viagem são grandezas…',
      options: ['diretamente proporcionais', 'sem relação', 'inversamente proporcionais'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [u, a, n] = [50 * c.int(2, 20), c.int(2, 9), c.int(2, 15)]
      return c.num(
        `${a} cadernos custam ${a * u} Kz. Quanto custam ${n} cadernos iguais, em Kz?`,
        n * u,
        `Direta: cada um custa ${a * u} ÷ ${a} = ${u} Kz, e ${n} × ${u} = ${n * u}.`,
      )
    },
    (c) => {
      const w = c.int(2, 6)
      const picked = c.int(2, 8)
      const w2 = picked === w ? picked + 1 : picked
      const d = w2 * c.int(1, 5)
      return c.num(
        `${w} pedreiros fazem um muro em ${d} dias. Quantos dias levam ${w2} pedreiros ao mesmo ritmo?`,
        (w * d) / w2,
        `Inversa: o trabalho é ${w} × ${d} = ${w * d} dias-pedreiro, e ${w * d} ÷ ${w2} = ${(w * d) / w2}.`,
      )
    },
    (c) => {
      const [p, q] = c.pick([
        [1, 2],
        [2, 3],
        [3, 4],
        [2, 5],
        [3, 5],
        [4, 7],
      ] as const)
      const [m, n] = [c.int(2, 6), c.int(2, 9)]
      return c.num(
        `Em x/${q * m} = ${p * n}/${q * n}, quanto vale x?`,
        p * m,
        `Produto cruzado: x × ${q * n} = ${q * m} × ${p * n}, logo x = ${q * m * p * n} ÷ ${q * n} = ${p * m}.`,
      )
    },
    (c) => {
      const x1 = c.int(2, 6)
      const picked = c.int(2, 6)
      const second = picked === x1 ? picked + 1 : picked
      const y1 = second * c.int(2, 9)
      return c.num(
        `y é inversamente proporcional a x, e y = ${y1} quando x = ${x1}. Quanto vale y quando x = ${second}?`,
        (x1 * y1) / second,
        `O produto é constante: ${x1} × ${y1} = ${x1 * y1}, e ${x1 * y1} ÷ ${second} = ${(x1 * y1) / second}.`,
      )
    },
    (c) => {
      const [v1, t1] = [60 * c.int(1, 2), 6 * c.int(1, 2)]
      const [f, g] = c.pick([
        [2, 1],
        [1, 2],
        [3, 2],
        [2, 3],
      ] as const)
      const v2 = (v1 * f) / g
      return c.num(
        `A ${v1} km/h, uma viagem leva ${t1} horas. Quantas horas leva a ${v2} km/h?`,
        (t1 * g) / f,
        `Inversa: a distância é ${v1} × ${t1} = ${v1 * t1} km, e ${v1 * t1} ÷ ${v2} = ${dec((t1 * g) / f)}.`,
        0.01,
      )
    },
    (c) => {
      const [s, cm] = [c.pick([25_000, 50_000, 100_000, 250_000] as const), c.int(2, 20)]
      return c.num(
        `Num mapa à escala 1 : ${thousands(s)}, duas cidades estão a ${cm} cm. Qual é a distância real, em km?`,
        (cm * s) / 100_000,
        `${cm} × ${thousands(s)} = ${thousands(cm * s)} cm; 100 000 cm = 1 km, logo ${dec((cm * s) / 100_000)} km.`,
        0.001,
      )
    },
    (c) => {
      const [a, b, k] = [c.int(1, 5), c.int(2, 7), c.int(1, 20)]
      const total = (a + b) * k * 1000
      return c.num(
        `Dois sócios dividem ${total} Kz na razão ${a} : ${b}. Quanto recebe o que tem a parte ${b}, em Kz?`,
        b * k * 1000,
        `São ${a} + ${b} = ${a + b} partes de ${total / (a + b)} Kz; ${b} partes são ${b * k * 1000} Kz.`,
      )
    },
    (c) => {
      const [u, kg, g] = [400 * c.int(1, 8), c.int(2, 5), c.pick([250, 500, 750, 1500] as const)]
      return c.num(
        `${kg} kg de feijão custam ${kg * u} Kz. Quanto custam ${g} g, em Kz?`,
        (u * g) / 1000,
        `1 kg custa ${u} Kz e ${g} g são ${dec(g / 1000)} kg: ${u} × ${dec(g / 1000)} = ${(u * g) / 1000}.`,
      )
    },
    (c) => {
      const [w, m] = [c.int(2, 5), c.int(2, 3)]
      const d = m * w * c.int(2, 6)
      const w2 = w * m
      return c.ask(
        `${w} máquinas iguais fazem uma encomenda em ${d} dias. Em quantos dias a fazem ${w2} máquinas?`,
        `${d / m} dias`,
        [`${d * m} dias`, `${d - w2 + w} dias`, `${d + m} dias`],
        `Mais máquinas, menos dias (inversa): ${w} × ${d} ÷ ${w2} = ${d / m}.`,
      )
    },
  ],
})
