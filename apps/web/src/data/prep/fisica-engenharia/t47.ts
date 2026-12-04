import { dec, factor, vector } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 47: the centre of mass and its velocity. Theme from OpenStax College Physics 2e (CC BY 4.0), sections 8.7 and
// 9.5; written from scratch.

const SHAPES = [
  { body: 'um anel fino e homogéneo', where: 'no centro do anel, onde não há matéria' },
  { body: 'uma régua homogénea', where: 'a meio da régua' },
  { body: 'um disco homogéneo', where: 'no centro do disco' },
] as const

export default topic({
  id: 't47',
  intro: [
    'O centro de massa de um sistema é o ponto que se move como se toda a massa lá estivesse e todas as forças externas lá atuassem. Para corpos ao longo de um eixo: x_cm = (m₁x₁ + m₂x₂ + …) / (m₁ + m₂ + …), uma média das posições pesada pelas massas.',
    'No plano faz-se o mesmo para y. Num corpo homogéneo e simétrico (uma régua, um disco, uma esfera), o centro de massa está no centro geométrico; pode até ficar fora da matéria, como no centro de um anel.',
    'A velocidade do centro de massa é v_cm = p_total / M. Num sistema isolado, p_total conserva-se, logo o centro de massa segue com velocidade constante, por muito que as partes se mexam; um projétil que explode no ar tem o centro de massa a seguir a mesma parábola. Erro comum: fazer a média simples das posições, sem as massas.',
  ],
  rule: 'x_cm = Σ m x / Σ m (o mesmo para y) · corpo homogéneo e simétrico: no centro · v_cm = p_total / M · sistema isolado: v_cm constante.',
  extra: [
    {
      type: 'diagram',
      caption: 'O centro de massa de 3 kg e 1 kg a 4 m um do outro',
      alt: 'Uma barra leve com uma massa de 3 kg na ponta esquerda, em x = 0, e uma de 1 kg na ponta direita, em x = 4 m. O centro de massa, marcado cm, fica em x = 1 m, mais perto da massa maior.',
      width: 260,
      height: 140,
      shapes: [
        { kind: 'line', from: [30, 70], to: [230, 70], tone: 'faint' },
        { kind: 'circle', at: [30, 70], r: 16, filled: true },
        { kind: 'text', at: [30, 110], text: '3 kg' },
        { kind: 'circle', at: [230, 70], r: 9, filled: true, tone: 'alt' },
        { kind: 'text', at: [230, 110], text: '1 kg', tone: 'alt' },
        { kind: 'circle', at: [80, 70], r: 5, filled: true, tone: 'accent' },
        { kind: 'line', from: [80, 40], to: [80, 62], arrow: true, tone: 'accent' },
        { kind: 'text', at: [80, 30], text: 'cm (x = 1 m)', tone: 'accent' },
        { kind: 'text', at: [30, 130], text: 'x = 0', tone: 'faint' },
        { kind: 'text', at: [230, 130], text: 'x = 4 m', tone: 'faint' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '3 kg em x = 0 e 1 kg em x = 4 m: x_cm = (0 + 4) ÷ 4 = 1 m', note: 'O desenho acima.' },
        { text: 'Massas iguais: o centro de massa fica a meio', note: 'Média simples só aqui.' },
        {
          text: 'Terra e Lua (81 vezes mais leve), a 384 000 km: x_cm ≈ 384 000 ÷ 82 ≈ 4700 km do centro da Terra',
          note: 'Dentro da Terra.',
        },
        { text: '2 kg a 3 m/s e 1 kg parado: v_cm = 6 ÷ 3 = 2 m/s', note: 'p_total / M.' },
        { text: 'x_cm = (0 + 4) ÷ 2 = 2 m?', note: 'Erro comum: pesa-se com as massas.' },
      ],
    },
  ],
  points: [
    'x_cm = Σ m x / Σ m.',
    'Mais perto do mais pesado.',
    'v_cm = p_total / M.',
    'Isolado: v_cm constante.',
  ],
  quiz: [
    {
      prompt: 'Duas massas iguais estão em x = 2 m e x = 8 m. Onde está o centro de massa?',
      options: ['5 m', '6 m', '4 m'],
      answer: 0,
    },
    {
      prompt: 'Num sistema isolado, a velocidade do centro de massa…',
      options: ['aumenta', 'é constante', 'é sempre zero'],
      answer: 1,
    },
    {
      prompt: 'O centro de massa de dois corpos fica mais perto…',
      options: ['do mais leve', 'do que estiver à esquerda', 'do mais pesado'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m1, x1, m2, x2] = [c.int(1, 10), c.int(-5, 5), c.int(1, 10), c.int(6, 20)]
      const answer = tenth((m1 * x1 + m2 * x2) / (m1 + m2))
      return c.num(
        `Um corpo de ${m1} kg está em x = ${dec(x1)} m e outro de ${m2} kg em x = ${x2} m. Onde está o centro de massa? (m, arredonda às décimas)`,
        answer,
        `x_cm = (${m1} × ${factor(x1)} + ${m2} × ${x2}) ÷ ${m1 + m2} = ${dec(m1 * x1 + m2 * x2)} ÷ ${m1 + m2} ≈ ${dec(answer)} m.`,
        0.051,
      )
    },
    (c) => {
      const [m1, m2, m3, x2, x3] = [c.int(1, 6), c.int(1, 6), c.int(1, 6), c.int(1, 5), c.int(6, 10)]
      const answer = tenth((m2 * x2 + m3 * x3) / (m1 + m2 + m3))
      return c.num(
        `Numa régua leve estão ${m1} kg em x = 0, ${m2} kg em x = ${x2} m e ${m3} kg em x = ${x3} m. Onde está o centro de massa? (m, arredonda às décimas)`,
        answer,
        `x_cm = (0 + ${m2 * x2} + ${m3 * x3}) ÷ ${m1 + m2 + m3} ≈ ${dec(answer)} m.`,
        0.051,
      )
    },
    (c) => {
      const [m1, m2, d] = [c.int(1, 10), c.int(1, 10), c.int(2, 10) * 2]
      const x = (m2 * d) / (m1 + m2)
      return c.num(
        `Um corpo de ${m1} kg está em x = 0 e outro, de massa desconhecida, em x = ${d} m. O centro de massa está em x = ${dec(x)} m. Qual é a massa do segundo? (kg)`,
        m2,
        `${dec(x)} = ${d} m₂ / (${m1} + m₂) ⇔ ${dec(x)} × ${m1} = (${d} − ${dec(x)}) m₂ ⇔ m₂ = ${m2} kg.`,
        1e-6,
      )
    },
    (c) => {
      const [x1, y1, dx, dy] = [c.int(-5, 5), c.int(-5, 5), c.int(1, 5) * 2, c.int(1, 5) * 2]
      const [x2, y2] = [x1 + dx, y1 + dy]
      return c.ask(
        `Duas bolas iguais estão nos pontos ${vector(x1, y1)} m e ${vector(x2, y2)} m. Onde está o centro de massa? (m)`,
        vector(x1 + dx / 2, y1 + dy / 2),
        [vector(x1 + x2, y1 + y2), vector(dx / 2, dy / 2), vector(dx, dy)],
        `Massas iguais: o ponto médio, ((${dec(x1)} + ${dec(x2)}) / 2, (${dec(y1)} + ${dec(y2)}) / 2) = ${vector(x1 + dx / 2, y1 + dy / 2)}.`,
      )
    },
    (c) => {
      const [m1, v1, m2, v2] = [c.int(1, 10), c.int(1, 10), c.int(1, 10), c.int(1, 10)]
      const answer = tenth((m1 * v1 - m2 * v2) / (m1 + m2))
      return c.num(
        `Um carrinho de ${m1} kg anda a ${v1} m/s para a direita e outro de ${m2} kg a ${v2} m/s para a esquerda. Qual é a velocidade do centro de massa? (m/s, positiva para a direita, arredonda às décimas)`,
        answer,
        `v_cm = (${m1 * v1} − ${m2 * v2}) ÷ ${m1 + m2} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const thing = c.pick(['um foguete de fogo de artifício', 'uma granada', 'um projétil'])
      return c.ask(
        `Explode no ar, a meio da trajetória, ${thing}. Sem resistência do ar, por onde segue o centro de massa dos pedaços?`,
        'pela mesma parábola que seguia',
        ['cai na vertical', 'para no sítio da explosão', 'sobe em linha reta'],
        'As forças da explosão são internas; a única externa é o peso, como antes. O centro de massa não "sabe" que houve explosão.',
      )
    },
    (c) => {
      const [person, boat, length] = [c.int(40, 90), c.int(60, 200), c.int(2, 8)]
      const answer = tenth((person * length) / (person + boat))
      return c.num(
        `Uma pessoa de ${person} kg anda ${length} m, da popa à proa, num barco de ${boat} kg parado em água calma. Quanto anda o barco para trás? (m, sem atrito com a água, arredonda às décimas)`,
        answer,
        `O centro de massa não se mexe: ${person} × (${length} − d) = ${boat} d ⇔ d = ${person * length} ÷ ${person + boat} ≈ ${dec(answer)} m.`,
        0.051,
      )
    },
    (c) => {
      const pick = c.pick(SHAPES)
      return c.ask(
        `Onde fica o centro de massa de ${pick.body}?`,
        pick.where,
        [...SHAPES.map((other) => other.where), 'numa das pontas'],
        'Num corpo homogéneo e simétrico, o centro de massa está no centro geométrico, mesmo que lá não haja matéria.',
      )
    },
    (c) => {
      const [k, d] = [c.int(2, 20), c.int(1, 10) * 10]
      const answer = tenth(d / (k + 1))
      return c.num(
        `Dois corpos estão a ${d} m um do outro, e um tem ${k} vezes a massa do outro. A que distância do mais pesado fica o centro de massa? (m, arredonda às décimas)`,
        answer,
        `Com m e ${k}m: x_cm = m × ${d} ÷ (${k + 1} m) = ${d} ÷ ${k + 1} ≈ ${dec(answer)} m.`,
        0.051,
      )
    },
  ],
})
