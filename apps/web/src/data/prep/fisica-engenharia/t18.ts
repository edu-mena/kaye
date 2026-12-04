import { dec } from '../kit'
import { vectorDiagram } from '../figures'
import { tenth, TRIPLES } from './measures'
import { topic } from './topic'

// Topic 18: composition of motions (the boat across the river, the wind, the rain). Theme from OpenStax College
// Physics 2e (CC BY 4.0), section 3.5; written from scratch.

export default topic({
  id: 't18',
  intro: [
    'Um movimento no plano pode ser visto como dois movimentos independentes, um em cada eixo, a acontecer ao mesmo tempo. A velocidade resultante é a soma vetorial das velocidades: v = v₁ + v₂. Na mesma direção somam-se ou subtraem-se; perpendiculares, juntam-se por Pitágoras.',
    'O barco que atravessa um rio: apontado perpendicularmente à margem, a velocidade do barco em relação à água (v_b) leva-o à outra margem e a corrente (v_c) arrasta-o rio abaixo. O tempo de travessia é t = L / v_b e não depende da corrente; o arrastamento é v_c × t, e em relação à margem o barco anda a √(v_b² + v_c²).',
    'Para chegar ao ponto mesmo em frente, o barco aponta um pouco rio acima, de modo que parte da sua velocidade anule a corrente: atravessa então a √(v_b² − v_c²). Erro comum: achar que a corrente faz demorar mais a travessia quando o barco aponta direito à outra margem.',
  ],
  rule: 'Movimentos independentes: v = v₁ + v₂ · apontado à outra margem: t = L / v_b, arrastamento = v_c t, |v| = √(v_b² + v_c²) · chegar em frente: atravessa a √(v_b² − v_c²).',
  extra: [
    vectorDiagram(
      'Um barco a atravessar um rio',
      'A velocidade do barco, vb, aponta para a outra margem (para cima); a corrente, vc, aponta ao longo do rio (para a direita), desenhada a partir da ponta de vb. A velocidade em relação à margem, v, vai da origem à ponta de vc.',
      [
        { x: 0, y: 4, label: 'vb' },
        { x: 3, y: 0, label: 'vc', from: [0, 4], tone: 'alt' },
        { x: 3, y: 4, label: 'v', tone: 'ink' },
      ],
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'v_b = 4 m/s e corrente de 3 m/s: |v| = √(16 + 9) = 5 m/s', note: 'Perpendiculares.' },
        { text: 'Rio de 80 m de largura: t = 80 ÷ 4 = 20 s', note: 'Só conta v_b.' },
        { text: 'É arrastado 3 × 20 = 60 m rio abaixo', note: 'Corrente × tempo.' },
        {
          text: 'v_b = 5 m/s, corrente 3 m/s, chegar em frente: √(25 − 9) = 4 m/s',
          note: 'Aponta rio acima.',
        },
        {
          text: 'Com a corrente mais forte demora mais a atravessar?',
          note: 'Erro comum: apontado à outra margem, t = L / v_b.',
        },
      ],
    },
  ],
  points: [
    'Os eixos são independentes.',
    't = L / v_b.',
    'Arrastamento = v_c t.',
    'Em frente: √(v_b² − v_c²).',
  ],
  quiz: [
    {
      prompt:
        'Um barco a 4 m/s, apontado à outra margem, atravessa um rio com corrente de 3 m/s. A que velocidade se move em relação à margem?',
      options: ['5 m/s', '7 m/s', '1 m/s'],
      answer: 0,
    },
    {
      prompt: 'Se a corrente aumentar, o tempo de travessia de um barco apontado à outra margem…',
      options: ['aumenta', 'não muda', 'diminui'],
      answer: 1,
    },
    {
      prompt:
        'Um avião voa a 300 km/h em relação ao ar, com vento de frente de 50 km/h. A que velocidade anda em relação ao chão?',
      options: ['350 km/h', '300 km/h', '250 km/h'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      return c.num(
        `Um barco anda a ${b} m/s em relação à água, apontado à outra margem, num rio com corrente de ${a} m/s. A que velocidade se move em relação à margem? (m/s)`,
        h,
        `As duas velocidades são perpendiculares: √(${b}² + ${a}²) = √${h * h} = ${h} m/s.`,
      )
    },
    (c) => {
      const [vb, vc, t] = [c.int(2, 6), c.int(1, 5), c.int(10, 60)]
      return c.num(
        `Um rio tem ${vb * t} m de largura e corrente de ${vc} m/s. Um barco a ${vb} m/s em relação à água aponta sempre à outra margem. Quanto tempo leva a atravessar? (s)`,
        t,
        `Só a velocidade do barco o leva para a outra margem: t = ${vb * t} ÷ ${vb} = ${t} s (a corrente não conta).`,
      )
    },
    (c) => {
      const [vb, vc, t] = [c.int(2, 6), c.int(1, 5), c.int(10, 60)]
      return c.num(
        `Um barco a ${vb} m/s em relação à água atravessa um rio com ${vb * t} m de largura, apontado à outra margem. A corrente é de ${vc} m/s. Quantos metros é arrastado rio abaixo?`,
        vc * t,
        `t = ${vb * t} ÷ ${vb} = ${t} s; arrastamento = ${vc} × ${t} = ${vc * t} m.`,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      return c.num(
        `Um barco anda a ${h} m/s em relação à água e quer chegar ao ponto mesmo em frente, num rio com corrente de ${a} m/s. A que velocidade atravessa? (m/s)`,
        b,
        `Aponta rio acima para anular a corrente: √(${h}² − ${a}²) = √${b * b} = ${b} m/s.`,
      )
    },
    (c) => {
      const [plane, wind, against] = [c.int(15, 40) * 10, c.int(2, 10) * 10, c.int(0, 1) === 1]
      const right = against ? plane - wind : plane + wind
      return c.ask(
        `Um avião voa a ${plane} km/h em relação ao ar, com vento ${against ? 'de frente' : 'pelas costas'} de ${wind} km/h. A que velocidade anda em relação ao chão?`,
        `${right} km/h`,
        [`${against ? plane + wind : plane - wind} km/h`, `${plane} km/h`],
        against
          ? `Vento de frente subtrai-se: ${plane} − ${wind} = ${right} km/h.`
          : `Vento pelas costas soma-se: ${plane} + ${wind} = ${right} km/h.`,
      )
    },
    (c) => {
      const [stair, walk, length] = [
        c.pick([0.5, 0.75] as const),
        c.pick([0.5, 1, 1.5] as const),
        c.int(8, 20),
      ]
      const answer = tenth(length / (stair + walk))
      return c.num(
        `Uma escada rolante com ${length} m sobe a ${dec(stair)} m/s, e uma pessoa sobe nela a andar a ${dec(walk)} m/s em relação aos degraus. Quanto tempo leva a chegar ao cimo? (s, arredonda às décimas)`,
        answer,
        `As velocidades somam-se: ${dec(stair + walk)} m/s; t = ${length} ÷ ${dec(stair + walk)} ≈ ${dec(answer)} s.`,
        0.051,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      return c.num(
        `A chuva cai na vertical a ${b} m/s e um carro anda a ${a} m/s numa estrada horizontal. Com que velocidade vê o condutor as gotas? (m/s)`,
        h,
        `Em relação ao carro, a chuva tem ${a} m/s na horizontal (para trás) e ${b} m/s na vertical: √(${a}² + ${b}²) = ${h} m/s.`,
      )
    },
    (c) => {
      const change = c.pick(['duplicar', 'triplicar'] as const)
      return c.ask(
        `Um barco atravessa um rio apontado sempre à outra margem. Se a corrente ${change}, o que acontece?`,
        `o tempo não muda e o arrastamento passa a ${change === 'duplicar' ? 'o dobro' : 'o triplo'}`,
        [
          'o tempo aumenta e o arrastamento não muda',
          'o tempo e o arrastamento não mudam',
          'o tempo diminui e o arrastamento aumenta',
        ],
        't = L / v_b não depende da corrente; o arrastamento v_c t cresce na mesma proporção que v_c.',
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      const t = c.int(5, 40)
      return c.num(
        `Um barco a ${h} m/s em relação à água quer chegar ao ponto mesmo em frente, num rio com ${b * t} m de largura e corrente de ${a} m/s. Quanto tempo leva a travessia? (s)`,
        t,
        `Atravessa a √(${h}² − ${a}²) = ${b} m/s: t = ${b * t} ÷ ${b} = ${t} s.`,
      )
    },
  ],
})
