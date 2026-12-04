import { dec } from '../kit'
import { sin, tenth } from './measures'
import { topic } from './topic'

// Topic 51: static equilibrium of a rigid body: zero net force and zero net torque; seesaws, beams and levers.
// Theme from OpenStax College Physics 2e (CC BY 4.0), sections 9.1 to 9.6; written from scratch.

const FOREARMS = [30, 35, 40] as const
const ROPES = [30, 45, 60] as const

const STRUCTURES = [
  'uma ponte parada',
  'uma prateleira carregada',
  'uma escada encostada à parede',
  'uma grua parada',
]

const TIPPING = [
  'um camião com carga alta no tejadilho',
  'um autocarro com malas no tejadilho',
  'uma estante com os livros pesados nas prateleiras de cima',
] as const

export default topic({
  id: 't51',
  intro: [
    'Um corpo rígido está em equilíbrio estático quando não se desloca nem começa a rodar. Para isso são precisas duas condições: a resultante das forças é nula (ΣF = 0) e a soma dos momentos, em relação a qualquer ponto, também (Στ = 0).',
    'Na gangorra (ou numa balança de braços) só contam os momentos em relação ao apoio: m₁ g d₁ = m₂ g d₂, ou seja m₁ d₁ = m₂ d₂, e uma criança leve equilibra um adulto se ficar mais longe. Numa viga sobre dois apoios, escolhe-se um dos apoios como eixo: a força desse apoio desaparece da equação dos momentos e a outra sai logo; a primeira vem de ΣF = 0.',
    'O peso de um corpo atua no seu centro de gravidade. O corpo apoiado mantém-se de pé enquanto a vertical do centro de gravidade cai dentro da base; quanto mais alto o centro de gravidade, mais fácil é tombar. Erro comum: verificar só as forças; um corpo com ΣF = 0 pode ainda rodar.',
  ],
  rule: 'Equilíbrio: ΣF = 0 e Στ = 0 · gangorra: m₁ d₁ = m₂ d₂ · viga: momentos num apoio dão a outra reação, ΣF = 0 dá a primeira · tomba se a vertical do centro de gravidade sai da base.',
  extra: [
    {
      type: 'diagram',
      caption: 'Uma gangorra em equilíbrio: m₁ d₁ = m₂ d₂',
      alt: 'Uma tábua apoiada a meio num triângulo. À esquerda, a uma distância d1 do apoio, um bloco grande de massa m1 com o peso P1 para baixo. À direita, mais longe, a uma distância d2, um bloco pequeno de massa m2 com o peso P2 para baixo.',
      width: 260,
      height: 180,
      shapes: [
        {
          kind: 'path',
          points: [
            [110, 106],
            [96, 136],
            [124, 136],
          ],
          closed: true,
        },
        { kind: 'line', from: [10, 102], to: [250, 102], tone: 'ink' },
        { kind: 'rect', at: [44, 66], size: [36, 36], filled: true },
        { kind: 'text', at: [62, 58], text: 'm₁' },
        { kind: 'line', from: [62, 104], to: [62, 150], arrow: true, tone: 'alt' },
        { kind: 'text', at: [52, 154], text: 'P₁', anchor: 'end', tone: 'alt' },
        { kind: 'rect', at: [224, 82], size: [20, 20], filled: true },
        { kind: 'text', at: [234, 74], text: 'm₂' },
        { kind: 'line', from: [234, 104], to: [234, 134], arrow: true, tone: 'alt' },
        { kind: 'text', at: [224, 140], text: 'P₂', anchor: 'end', tone: 'alt' },
        { kind: 'line', from: [62, 172], to: [110, 172], tone: 'accent' },
        { kind: 'text', at: [86, 166], text: 'd₁', tone: 'accent' },
        { kind: 'line', from: [110, 172], to: [234, 172], tone: 'accent' },
        { kind: 'text', at: [172, 166], text: 'd₂', tone: 'accent' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: 'Adulto de 80 kg a 1 m do apoio; criança de 20 kg: d = 80 ÷ 20 = 4 m',
          note: 'm₁ d₁ = m₂ d₂.',
        },
        {
          text: 'Viga leve de 4 m com 1000 N a 1 m do apoio A: momentos em A, R_B × 4 = 1000 × 1, R_B = 250 N',
          note: 'Eixo num apoio.',
        },
        { text: 'E R_A = 1000 − 250 = 750 N', note: 'ΣF = 0.' },
        {
          text: 'Antebraço: 50 N na mão, a 35 cm; bíceps a 4 cm: F = 50 × 35 ÷ 4 ≈ 438 N',
          note: 'Braço curto, força grande.',
        },
        { text: 'ΣF = 0 chega?', note: 'Erro comum: falta Στ = 0.' },
      ],
    },
  ],
  points: [
    'ΣF = 0 e Στ = 0.',
    'Gangorra: m₁ d₁ = m₂ d₂.',
    'Eixo num apoio.',
    'Centro de gravidade baixo, estável.',
  ],
  quiz: [
    {
      prompt: 'Um corpo rígido está em equilíbrio estático quando…',
      options: ['ΣF = 0 e Στ = 0', 'só ΣF = 0', 'só Στ = 0'],
      answer: 0,
    },
    {
      prompt: 'Numa gangorra, uma criança de 30 kg a 2 m do apoio equilibra um adulto de 60 kg a…',
      options: ['4 m', '1 m', '2 m'],
      answer: 1,
    },
    {
      prompt: 'Um corpo apoiado tomba quando a vertical do seu centro de gravidade…',
      options: ['passa pelo centro da base', 'fica mais baixa', 'cai fora da base'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m1, d1, m2] = [c.int(20, 90), c.int(5, 20) / 10, c.int(15, 60)]
      const d2 = tenth((m1 * d1) / m2)
      return c.num(
        `Numa gangorra, uma pessoa de ${m1} kg está a ${dec(d1)} m do apoio. A que distância do apoio, do outro lado, tem de ficar outra de ${m2} kg para equilibrar? (m, arredonda às décimas)`,
        d2,
        `m₁ d₁ = m₂ d₂ ⇔ d₂ = ${m1} × ${dec(d1)} ÷ ${m2} ≈ ${dec(d2)} m.`,
        0.051,
      )
    },
    (c) => {
      const [m1, d1, d2] = [c.int(20, 90), c.int(5, 20) / 10, c.int(5, 25) / 10]
      const m2 = tenth((m1 * d1) / d2)
      return c.num(
        `Numa balança de braços, ${m1} kg ficam a ${dec(d1)} m do apoio. Que massa, a ${dec(d2)} m do outro lado, a equilibra? (kg, arredonda às décimas)`,
        m2,
        `m₂ = m₁ d₁ ÷ d₂ = ${m1} × ${dec(d1)} ÷ ${dec(d2)} ≈ ${dec(m2)} kg.`,
        0.051,
      )
    },
    (c) => {
      const length = c.int(2, 10)
      const [x, load] = [c.int(1, length - 1), c.int(1, 20) * 100]
      const reaction = tenth((load * (length - x)) / length)
      return c.num(
        `Uma viga de massa desprezável, com ${length} m, está apoiada nas pontas A e B. Uma carga de ${load} N fica a ${x} m de A. Que força faz o apoio A? (N, arredonda às décimas)`,
        reaction,
        `Momentos em B: R_A × ${length} = ${load} × ${length - x} ⇔ R_A ≈ ${dec(reaction)} N.`,
        0.051,
      )
    },
    (c) => {
      const length = c.int(2, 10)
      const [x, load, beam] = [c.int(1, length - 1), c.int(1, 20) * 100, c.int(1, 10) * 100]
      const reaction = tenth((beam * (length / 2) + load * x) / length)
      return c.num(
        `Uma viga homogénea de ${beam} N e ${length} m está apoiada nas pontas A e B. Uma carga de ${load} N fica a ${x} m de A. Que força faz o apoio B? (N, arredonda às décimas)`,
        reaction,
        `O peso da viga atua a meio, a ${dec(length / 2)} m de A. Momentos em A: R_B × ${length} = ${beam} × ${dec(length / 2)} + ${load} × ${x} ⇔ R_B ≈ ${dec(reaction)} N.`,
        0.051,
      )
    },
    (c) => {
      const structure = c.pick(STRUCTURES)
      return c.ask(
        `Para ${structure} estar em equilíbrio estático, o que tem de ser nulo?`,
        'a resultante das forças e a soma dos momentos',
        ['só a resultante das forças', 'só a soma dos momentos', 'cada uma das forças'],
        'Sem resultante, o corpo não se desloca; sem momento total, não começa a rodar. São precisas as duas.',
      )
    },
    (c) => {
      const [weight, angle] = [c.int(2, 30) * 10, c.pick(ROPES)]
      const tension = tenth(weight / (2 * sin(angle)))
      return c.num(
        `Um candeeiro de ${weight} N está pendurado por duas cordas iguais, cada uma a ${angle}° da horizontal. Qual é a tensão em cada corda? (N, arredonda às décimas)`,
        tension,
        `As componentes verticais seguram o peso: 2 T sen ${angle}° = ${weight} ⇔ T ≈ ${dec(tension)} N.`,
        0.051,
      )
    },
    (c) => {
      const [m1, d1, m2, d2, m3] = [c.int(10, 40), c.int(1, 3), c.int(10, 40), c.int(1, 3), c.int(30, 80)]
      const d3 = tenth((m1 * d1 + m2 * d2) / m3)
      return c.num(
        `Numa gangorra, de um lado estão ${m1} kg a ${d1} m do apoio e ${m2} kg a ${d2} m. Do outro lado senta-se uma pessoa de ${m3} kg. A que distância do apoio fica o equilíbrio? (m, arredonda às décimas)`,
        d3,
        `${m1} × ${d1} + ${m2} × ${d2} = ${m3} d ⇔ d = ${m1 * d1 + m2 * d2} ÷ ${m3} ≈ ${dec(d3)} m.`,
        0.051,
      )
    },
    (c) => {
      const what = c.pick(TIPPING)
      return c.ask(
        `Porque é que ${what} tomba com mais facilidade?`,
        'o centro de gravidade fica mais alto e a sua vertical sai da base com menos inclinação',
        ['o peso total diminui', 'a base fica mais larga', 'o centro de gravidade desce'],
        'O corpo tomba quando a vertical do centro de gravidade sai da base; quanto mais alto ele está, menor a inclinação que basta.',
      )
    },
    (c) => {
      const [load, hand] = [c.int(2, 10) * 10, c.pick(FOREARMS)]
      const force = tenth((load * hand) / 4)
      return c.num(
        `Seguras ${load} N na mão, a ${hand} cm do cotovelo, com o antebraço na horizontal. O bíceps puxa para cima a 4 cm do cotovelo. Que força faz o bíceps? (despreza o peso do antebraço, N, arredonda às décimas)`,
        force,
        `Momentos no cotovelo: F × 4 = ${load} × ${hand} ⇔ F = ${load * hand} ÷ 4 ≈ ${dec(force)} N.`,
        0.051,
      )
    },
  ],
})
