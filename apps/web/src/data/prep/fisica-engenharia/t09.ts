import { dec, factor } from '../kit'
import { topic } from './topic'

// Topic 9: position, displacement and average velocity. Theme from OpenStax College Physics 2e (CC BY 4.0),
// sections 2.1 to 2.3; written from scratch.

/** Two speeds and their harmonic mean (half the way at each one), all whole. */
const HALVES = [
  [30, 60, 40],
  [40, 60, 48],
  [20, 60, 30],
  [60, 90, 72],
  [30, 70, 42],
  [36, 45, 40],
] as const

export default topic({
  id: 't09',
  intro: [
    'Para descrever um movimento escolhe-se um referencial: uma origem, um eixo e um sentido positivo. A posição x diz onde o corpo está nesse eixo, e pode ser negativa. O deslocamento é a variação da posição, Δx = x − x₀: tem sinal, e só depende do ponto de partida e do de chegada.',
    'A distância percorrida é o comprimento do caminho, sempre positiva. Quem vai 50 m para a frente e volta 50 m percorreu 100 m mas teve deslocamento nulo. Por isso a distância percorrida é sempre maior ou igual a |Δx|.',
    'A velocidade média é o deslocamento a dividir pelo tempo, vₘ = Δx / Δt, e o seu sinal diz o sentido. A rapidez média (o que o velocímetro faria em média) é a distância percorrida a dividir pelo tempo. Erro comum: a velocidade média não é a média das velocidades; numa viagem com metade do caminho a 30 km/h e metade a 60 km/h, a média é 40 km/h, porque se passa mais tempo devagar.',
  ],
  rule: 'Δx = x − x₀ (com sinal) · distância ≥ |Δx| · vₘ = Δx / Δt · rapidez média = distância / tempo · a velocidade média não é a média das velocidades.',
  extra: [
    {
      type: 'diagram',
      caption: 'Ir de A a B e voltar a C',
      alt: 'Um eixo com a origem O. O corpo parte de A, em x = 2 m, vai até B, em x = 8 m, e volta até C, em x = 5 m. O deslocamento é de 3 m e a distância percorrida de 9 m.',
      width: 260,
      height: 120,
      shapes: [
        { kind: 'line', from: [10, 80], to: [250, 80], tone: 'faint', arrow: true },
        { kind: 'text', at: [244, 96], text: 'x (m)', anchor: 'end', tone: 'faint' },
        { kind: 'line', from: [30, 74], to: [30, 86], tone: 'faint' },
        { kind: 'text', at: [30, 100], text: 'O', tone: 'faint' },
        { kind: 'circle', at: [80, 80], r: 4, filled: true },
        { kind: 'text', at: [80, 100], text: 'A (2)' },
        { kind: 'circle', at: [230, 80], r: 4, filled: true },
        { kind: 'text', at: [230, 100], text: 'B (8)' },
        { kind: 'circle', at: [155, 80], r: 4, filled: true },
        { kind: 'text', at: [155, 100], text: 'C (5)' },
        { kind: 'line', from: [80, 40], to: [226, 40], arrow: true, tone: 'ink' },
        { kind: 'line', from: [226, 56], to: [159, 56], arrow: true, tone: 'ink' },
        { kind: 'line', from: [80, 20], to: [155, 20], arrow: true },
        { kind: 'text', at: [118, 10], text: 'Δx = 3 m' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'x₀ = 2 m, x = −4 m: Δx = −6 m', note: 'O sinal diz que andou para trás.' },
        { text: 'De 2 a 8 e de volta a 5: distância 6 + 3 = 9 m, Δx = 3 m', note: 'O desenho acima.' },
        { text: '120 m em 8 s: vₘ = 15 m/s', note: 'Deslocamento a dividir pelo tempo.' },
        { text: 'Metade a 30 km/h e metade a 60 km/h: vₘ = 40 km/h', note: '2 × 30 × 60 / (30 + 60).' },
        { text: 'Metade a 30 e metade a 60: vₘ = 45 km/h?', note: 'Erro comum: não é a média das duas.' },
      ],
    },
  ],
  points: [
    'Δx = x − x₀, com sinal.',
    'Distância: o caminho todo.',
    'vₘ = Δx / Δt.',
    'Não se faz a média das velocidades.',
  ],
  quiz: [
    {
      prompt: 'Uma pessoa anda 30 m e volta ao ponto de partida. O deslocamento é…',
      options: ['0 m', '30 m', '60 m'],
      answer: 0,
    },
    {
      prompt: 'Um carro anda 200 m em 10 s. Qual é a velocidade média?',
      options: ['2 000 m/s', '20 m/s', '2 m/s'],
      answer: 1,
    },
    {
      prompt: 'A distância percorrida, comparada com o módulo do deslocamento, é…',
      options: ['sempre menor', 'sempre igual', 'maior ou igual'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [start, end] = [c.int(-20, 20), c.int(-20, 20)]
      return c.num(
        `Um corpo passa da posição ${dec(start)} m para a posição ${dec(end)} m. Qual é o deslocamento? (m, com sinal)`,
        end - start,
        `Δx = x − x₀ = ${dec(end)} − ${factor(start)} = ${dec(end - start)} m.`,
      )
    },
    (c) => {
      const [x0, x1, x2] = [c.int(-10, 10), c.int(-10, 10), c.int(-10, 10)]
      const distance = Math.abs(x1 - x0) + Math.abs(x2 - x1)
      return c.num(
        `Um corpo vai de x = ${dec(x0)} m até x = ${dec(x1)} m e depois até x = ${dec(x2)} m, sempre em linha reta. Que distância percorreu? (m)`,
        distance,
        `|${dec(x1)} − ${factor(x0)}| + |${dec(x2)} − ${factor(x1)}| = ${Math.abs(x1 - x0)} + ${Math.abs(x2 - x1)} = ${distance} m.`,
      )
    },
    (c) => {
      const [speed, time] = [c.int(2, 30), c.int(2, 20)]
      return c.num(
        `Um ciclista desloca-se ${speed * time} m em ${time} s. Qual é a velocidade média? (m/s)`,
        speed,
        `vₘ = ${speed * time} ÷ ${time} = ${speed} m/s.`,
      )
    },
    (c) => {
      const [v1, t1, v2, t2] = [c.int(4, 12) * 10, c.int(1, 4), c.int(4, 12) * 10, c.int(1, 4)]
      const total = v1 * t1 + v2 * t2
      const answer = Math.round((total / (t1 + t2)) * 10) / 10
      return c.num(
        `Um carro anda ${t1} h a ${v1} km/h e depois ${t2} h a ${v2} km/h. Qual é a velocidade média da viagem? (km/h, arredonda às décimas)`,
        answer,
        `Distância: ${v1 * t1} + ${v2 * t2} = ${total} km, em ${t1 + t2} h: ${total} ÷ ${t1 + t2} ≈ ${dec(answer)} km/h.`,
        0.051,
      )
    },
    (c) => {
      const [v1, v2, mean] = c.pick(HALVES)
      return c.num(
        `Um autocarro faz metade do caminho a ${v1} km/h e a outra metade a ${v2} km/h. Qual é a velocidade média? (km/h)`,
        mean,
        `Com d o caminho todo: t = (d/2)/${v1} + (d/2)/${v2}, e vₘ = d/t = 2 × ${v1} × ${v2} / (${v1} + ${v2}) = ${mean} km/h.`,
      )
    },
    (c) => {
      const [speed, minutes] = [c.int(4, 9) * 12, c.pick([15, 20, 30, 45] as const)]
      const distance = (speed * minutes) / 60
      return c.num(
        `Um táxi percorre ${distance} km em ${minutes} minutos. Qual é a velocidade média? (km/h)`,
        speed,
        `${minutes} min = ${dec(minutes / 60)} h; vₘ = ${distance} ÷ ${dec(minutes / 60)} = ${speed} km/h.`,
      )
    },
    (c) => {
      const start = c.int(-10, 10)
      const end = start + c.int(1, 10) * c.pick([1, -1] as const)
      const forward = end > start
      return c.ask(
        `Um corpo vai de x = ${dec(start)} m para x = ${dec(end)} m. Que sinal tem a velocidade média?`,
        forward ? 'positivo' : 'negativo',
        [forward ? 'negativo' : 'positivo', 'é nula'],
        `Δx = ${dec(end - start)} m: ${forward ? 'no sentido positivo' : 'no sentido negativo'}.`,
      )
    },
    (c) => {
      const [speed, time] = [c.int(2, 25), c.int(3, 40)]
      return c.num(
        `Quanto tempo leva a percorrer ${speed * time} m a ${speed} m/s, em média? (s)`,
        time,
        `Δt = Δx / vₘ = ${speed * time} ÷ ${speed} = ${time} s.`,
      )
    },
    (c) => {
      const way = c.int(5, 90) * 10
      return c.ask(
        `Uma pessoa anda ${way} m até à loja e volta a casa pelo mesmo caminho. Que distância percorreu e qual foi o deslocamento?`,
        `${2 * way} m e 0 m`,
        [`0 m e ${2 * way} m`, `${way} m e ${way} m`, `${2 * way} m e ${2 * way} m`],
        `Distância: ${way} + ${way} = ${2 * way} m. Voltou ao ponto de partida, por isso Δx = 0.`,
      )
    },
  ],
})
