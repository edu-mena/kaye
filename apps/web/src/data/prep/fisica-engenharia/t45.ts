import { dec, factor } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 45: elastic collisions in a line and the coefficient of restitution. Theme from OpenStax College Physics 2e
// (CC BY 4.0), sections 8.4 and 8.5; written from scratch.

const RESTITUTION = [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9] as const

const KINDS = [
  { e: 1, kind: 'elástica' },
  { e: 0, kind: 'perfeitamente inelástica (ficam juntos)' },
  { e: 0.5, kind: 'inelástica' },
  { e: 0.8, kind: 'inelástica' },
] as const

export default topic({
  id: 't45',
  intro: [
    'Numa colisão elástica conservam-se a quantidade de movimento e a energia cinética: os corpos ressaltam sem perder energia. Bolas de bilhar e de aço andam perto disso; entre átomos é comum.',
    'Em linha reta, com m₂ parado e m₁ a chegar a v: v₁′ = (m₁ − m₂) v / (m₁ + m₂) e v₂′ = 2 m₁ v / (m₁ + m₂). Massas iguais trocam de velocidade (o primeiro para, o segundo sai a v); uma bola leve contra uma parede volta com a mesma rapidez; uma bola pesada contra uma leve quase não abranda e lança a leve a quase 2v.',
    'Numa colisão elástica a velocidade relativa inverte-se: v₂′ − v₁′ = v₁ − v₂. O coeficiente de restituição, e = velocidade de afastamento ÷ velocidade de aproximação, vale 1 na elástica, 0 quando os corpos ficam juntos, e fica entre os dois nas outras. Erro comum: achar que, entre bolas iguais, as duas param; só a primeira para.',
  ],
  rule: 'Elástica: conservam-se p e E_c · m₂ parado: v₁′ = (m₁ − m₂) v / (m₁ + m₂), v₂′ = 2 m₁ v / (m₁ + m₂) · massas iguais trocam de velocidade · e = afastamento / aproximação: 1 elástica, 0 juntos.',
  extra: [
    {
      type: 'table',
      caption: 'Colisão elástica: m₁ a 6 m/s contra m₂ parado',
      head: ['m₁ : m₂', 'v₁′ (m/s)', 'v₂′ (m/s)'],
      rows: [
        ['1 : 1', '0', '6'],
        ['2 : 1', '2', '8'],
        ['1 : 2', '−2', '4'],
        ['1 : 5', '−4', '2'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: 'Bilhar: uma bola a 3 m/s bate noutra igual, parada: a primeira para e a segunda sai a 3 m/s',
          note: 'Trocam.',
        },
        { text: '2 kg a 6 m/s contra 1 kg parado: 2 m/s e 8 m/s', note: 'p: 12 = 4 + 8; E_c: 36 = 4 + 32.' },
        { text: 'Bola contra uma parede (massa enorme): volta com a mesma rapidez', note: 'v₁′ ≈ −v.' },
        { text: 'Aproxima-se a 5 m/s e afasta-se a 3 m/s: e = 0,6', note: 'Nem elástica nem juntos.' },
        { text: 'Bolas iguais: param as duas?', note: 'Erro comum: trocam de velocidade.' },
      ],
    },
  ],
  points: [
    'Elástica: p e E_c.',
    'Iguais trocam de velocidade.',
    'v₂′ − v₁′ = v₁ − v₂.',
    'e: 1 elástica, 0 juntos.',
  ],
  quiz: [
    { prompt: 'Numa colisão elástica conservam-se…', options: ['p e E_c', 'só p', 'só E_c'], answer: 0 },
    {
      prompt: 'Uma bola de bilhar bate de frente noutra igual, parada, numa colisão elástica. A primeira…',
      options: ['volta para trás', 'para', 'segue a metade da velocidade'],
      answer: 1,
    },
    {
      prompt: 'O coeficiente de restituição de uma colisão em que os corpos ficam juntos é…',
      options: ['1', '0,5', '0'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m1, m2, v] = [c.int(1, 10), c.int(1, 10), c.int(2, 12)]
      const answer = tenth((2 * m1 * v) / (m1 + m2))
      return c.num(
        `Numa colisão elástica, uma bola de ${m1} kg a ${v} m/s bate de frente noutra de ${m2} kg, parada. Com que velocidade sai a segunda? (m/s, arredonda às décimas)`,
        answer,
        `v₂′ = 2 m₁ v / (m₁ + m₂) = 2 × ${m1} × ${v} ÷ ${m1 + m2} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [m1, m2, v] = [c.int(1, 10), c.int(1, 10), c.int(2, 12)]
      const answer = tenth(((m1 - m2) * v) / (m1 + m2))
      return c.num(
        `Numa colisão elástica, uma bola de ${m1} kg a ${v} m/s bate de frente noutra de ${m2} kg, parada. Com que velocidade fica a primeira? (m/s, com sinal, positivo no sentido inicial, arredonda às décimas)`,
        answer,
        `v₁′ = (m₁ − m₂) v / (m₁ + m₂) = ${dec(m1 - m2)} × ${v} ÷ ${m1 + m2} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [m, v] = [c.int(1, 5) / 10, c.int(1, 10)]
      return c.num(
        `Uma bola de bilhar de ${dec(m)} kg a ${v} m/s bate de frente noutra igual, parada, numa colisão elástica. Com que velocidade sai a segunda? (m/s)`,
        v,
        `Massas iguais trocam de velocidade: a primeira para e a segunda sai a ${v} m/s.`,
      )
    },
    (c) => {
      const [approach, e] = [c.int(2, 20), c.pick(RESTITUTION)]
      const away = approach * e
      return c.num(
        `Dois corpos aproximam-se um do outro a ${approach} m/s e, depois do choque, afastam-se a ${dec(away)} m/s. Qual é o coeficiente de restituição?`,
        e,
        `e = afastamento ÷ aproximação = ${dec(away)} ÷ ${approach} = ${dec(e)}.`,
        1e-9,
      )
    },
    (c) => {
      const [top, e] = [c.int(1, 10) * 20, c.pick(RESTITUTION)]
      return c.num(
        `Uma bola é largada de ${top} cm sobre um chão com coeficiente de restituição ${dec(e)}. Até que altura volta a subir? (cm)`,
        e * e * top,
        `Chega com v e sai com e v; a altura é proporcional a v²: h = e² × ${top} = ${dec(e * e)} × ${top} = ${dec(e * e * top)} cm.`,
        1e-9,
      )
    },
    (c) => {
      const pick = c.pick(KINDS)
      return c.ask(
        `Uma colisão tem coeficiente de restituição ${dec(pick.e)}. Que tipo de colisão é?`,
        pick.kind,
        ['elástica', 'perfeitamente inelástica (ficam juntos)', 'inelástica'],
        'e = 1: elástica (não perde E_c); e = 0: ficam juntos; entre 0 e 1: inelástica, perde parte da E_c.',
      )
    },
    (c) => {
      const [m1, m2, v, slow] = [c.int(1, 10), c.int(1, 10), c.int(6, 15), c.int(0, 5)]
      const v2 = (m1 * (v - slow)) / m2
      return c.num(
        `Um carrinho de ${m1} kg a ${v} m/s bate noutro de ${m2} kg, parado, e fica a ${slow} m/s no mesmo sentido. Com que velocidade sai o segundo? (m/s)`,
        v2,
        `p conserva-se: ${m1} × ${v} = ${m1} × ${slow} + ${m2} v ⇔ v = ${m1 * (v - slow)} ÷ ${m2} = ${dec(v2)} m/s.`,
        1e-9,
      )
    },
    (c) => {
      const v = c.int(2, 15)
      return c.ask(
        `Um camião a ${v} m/s bate de frente, numa colisão elástica, numa bola de ténis parada. Com que velocidade, mais ou menos, sai a bola?`,
        `cerca de ${2 * v} m/s`,
        [`cerca de ${v} m/s`, 'cerca de 0 m/s', `cerca de ${dec(v / 2)} m/s`],
        `v₂′ = 2 m₁ v / (m₁ + m₂) ≈ 2v quando m₁ é muito maior: ${2 * v} m/s.`,
      )
    },
    (c) => {
      const [v1, v2, after] = [c.int(4, 12), c.int(-6, 3), c.int(-8, 2)]
      const answer = after + v1 - v2
      return c.num(
        `Numa colisão elástica em linha reta, os corpos tinham v₁ = ${dec(v1)} m/s e v₂ = ${dec(v2)} m/s, e depois v₁′ = ${dec(after)} m/s. Quanto é v₂′? (m/s, com sinal)`,
        answer,
        `A velocidade relativa inverte-se: v₂′ − v₁′ = v₁ − v₂ ⇔ v₂′ = ${dec(after)} + ${dec(v1)} − ${factor(v2)} = ${dec(answer)} m/s.`,
      )
    },
  ],
})
