import { dec, factor, vector } from '../kit'
import { vectorDiagram } from '../figures'
import { tenth, TRIPLES } from './measures'
import { topic } from './topic'

// Topic 17: position, displacement and velocity in the plane. Theme from OpenStax College Physics 2e (CC BY 4.0),
// sections 3.1 and 3.2; written from scratch.

const CURVES = [
  'um carro numa rotunda',
  'uma bola atirada ao ar',
  'um ciclista numa curva',
  'a Lua à volta da Terra',
]

export default topic({
  id: 't17',
  intro: [
    'No plano, a posição de um corpo é um vetor r = (x, y), medido a partir de uma origem fixa. O deslocamento é Δr = r₂ − r₁ = (x₂ − x₁, y₂ − y₁), e o seu módulo, |Δr| = √(Δx² + Δy²), é a distância em linha reta entre o início e o fim, que pode ser bem menor do que o caminho percorrido.',
    'A velocidade média também é um vetor: vₘ = Δr / Δt, com componentes Δx/Δt e Δy/Δt. A velocidade instantânea é sempre tangente à trajetória. A rapidez média (caminho ÷ tempo) nunca é menor do que o módulo da velocidade média; só são iguais num caminho em linha reta, sem voltar atrás.',
    'Exemplo típico: um táxi anda 3 km para leste e depois 4 km para norte. Percorreu 7 km, mas o deslocamento é de 5 km, para nordeste. Erro comum: somar os módulos dos deslocamentos como se fossem números, sem ver as direções.',
  ],
  rule: 'r = (x, y) · Δr = r₂ − r₁ · |Δr| = √(Δx² + Δy²) · vₘ = Δr / Δt (vetor) · velocidade tangente à trajetória · rapidez média = caminho / Δt ≥ |vₘ|.',
  extra: [
    vectorDiagram(
      'Duas posições e o deslocamento entre elas',
      'Dois vetores posição a partir da origem: r1 até ao ponto (2, 1) e r2 até ao ponto (5, 5). O deslocamento Δr vai da ponta de r1 à ponta de r2 e vale (3, 4).',
      [
        { x: 2, y: 1, label: 'r₁', tone: 'ink' },
        { x: 5, y: 5, label: 'r₂', tone: 'ink' },
        { x: 3, y: 4, label: 'Δr', from: [2, 1] },
      ],
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'r₁ = (2, 1) m e r₂ = (5, 5) m: Δr = (3, 4) m e |Δr| = 5 m', note: 'O desenho acima.' },
        {
          text: 'Se demorou 2 s: vₘ = (1,5; 2) m/s, de módulo 2,5 m/s',
          note: 'Δr / Δt, componente a componente.',
        },
        { text: '3 km para leste e 4 km para norte: caminho 7 km, |Δr| = 5 km', note: 'Pitágoras.' },
        { text: 'Uma volta completa a uma pista: Δr = 0 e vₘ = 0', note: 'Voltou ao ponto de partida.' },
        { text: 'Andou 7 km, logo |Δr| = 7 km?', note: 'Erro comum: só se fosse sempre em linha reta.' },
      ],
    },
  ],
  points: ['Posição e deslocamento são vetores.', '|Δr| = √(Δx² + Δy²).', 'vₘ = Δr / Δt.', 'Caminho ≥ |Δr|.'],
  quiz: [
    {
      prompt: 'Um corpo vai de (0, 0) m a (6, 8) m. Qual é o módulo do deslocamento?',
      options: ['10 m', '14 m', '2 m'],
      answer: 0,
    },
    {
      prompt: 'Uma volta completa a uma pista circular dá um deslocamento…',
      options: ['igual ao perímetro', 'nulo', 'igual ao diâmetro'],
      answer: 1,
    },
    {
      prompt: 'A velocidade instantânea num ponto da trajetória é…',
      options: ['perpendicular à trajetória', 'sempre horizontal', 'tangente à trajetória'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      const [x1, y1] = [c.int(-10, 10), c.int(-10, 10)]
      const [dx, dy] = [a * c.pick([1, -1] as const), b * c.pick([1, -1] as const)]
      const [x2, y2] = [x1 + dx, y1 + dy]
      return c.num(
        `Um corpo passa do ponto ${vector(x1, y1)} m para o ponto ${vector(x2, y2)} m. Qual é o módulo do deslocamento? (m)`,
        h,
        `Δr = (${dec(x2)} − ${factor(x1)}, ${dec(y2)} − ${factor(y1)}) = ${vector(dx, dy)}; |Δr| = √(${a * a} + ${b * b}) = ${h} m.`,
      )
    },
    (c) => {
      const [x1, y1] = [c.int(-10, 10), c.int(-10, 10)]
      const [dx, dy] = [c.int(1, 9) * c.pick([1, -1] as const), c.int(-9, 9)]
      const [x2, y2] = [x1 + dx, y1 + dy]
      return c.ask(
        `Um drone passa de r₁ = ${vector(x1, y1)} m para r₂ = ${vector(x2, y2)} m. Qual é o vetor deslocamento? (m)`,
        vector(dx, dy),
        [vector(-dx, -dy), vector(x1 + x2, y1 + y2), vector(dy, dx)],
        `Δr = r₂ − r₁ = (${dec(x2)} − ${factor(x1)}, ${dec(y2)} − ${factor(y1)}) = ${vector(dx, dy)} m.`,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      const k = c.int(1, 3)
      return c.num(
        `Um táxi anda ${a * k} km para leste e depois ${b * k} km para norte. Qual é o módulo do deslocamento? (km)`,
        h * k,
        `As duas partes são perpendiculares: |Δr| = √(${a * k}² + ${b * k}²) = ${h * k} km (o caminho foi ${(a + b) * k} km).`,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      const minutes = c.pick([15, 30, 60] as const)
      const speed = (h * 60) / minutes
      return c.num(
        `Um barco anda ${a} km para sul e depois ${b} km para oeste, em ${minutes} min ao todo. Qual é o módulo da velocidade média? (km/h)`,
        speed,
        `|Δr| = √(${a}² + ${b}²) = ${h} km em ${dec(minutes / 60)} h: |vₘ| = ${h} ÷ ${dec(minutes / 60)} = ${dec(speed)} km/h.`,
        1e-9,
      )
    },
    (c) => {
      const [vx, vy, t] = [c.int(1, 6) * c.pick([1, -1] as const), c.int(-6, 6), c.int(2, 6)]
      return c.ask(
        `Em ${t} s, um corpo desloca-se Δr = ${vector(vx * t, vy * t)} m. Qual é a velocidade média? (m/s)`,
        vector(vx, vy),
        [vector(vx * t, vy * t), vector(vy, vx), vector(vx + t, vy + t)],
        `vₘ = Δr / Δt: cada componente a dividir por ${t}, ${vector(vx, vy)} m/s.`,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      const [k, time] = [c.int(10, 30), c.int(10, 60)]
      const [path, straight] = [(a + b) * k, h * k]
      const answer = tenth((path - straight) / time)
      return c.num(
        `Uma pessoa anda ${a * k} m para norte e depois ${b * k} m para leste, em ${time} s. Qual é a diferença entre a rapidez média e o módulo da velocidade média? (m/s, arredonda às décimas)`,
        answer,
        `Rapidez ${path} ÷ ${time}; |vₘ| = ${straight} ÷ ${time} (|Δr| = ${straight} m). A diferença é ${path - straight} ÷ ${time} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const r = c.int(5, 60) * 2
      return c.num(
        `Um atleta dá meia volta a uma pista circular com ${r} m de raio. Qual é o módulo do deslocamento? (m)`,
        2 * r,
        `De um ponto ao ponto oposto da circunferência: o diâmetro, 2 × ${r} = ${2 * r} m (o caminho foi π × ${r} ≈ ${dec(tenth(Math.PI * r))} m).`,
      )
    },
    (c) => {
      const curve = c.pick(CURVES)
      return c.ask(
        `Em cada instante, a velocidade de ${curve} é…`,
        'tangente à trajetória',
        ['perpendicular à trajetória', 'dirigida para o ponto de partida', 'sempre horizontal'],
        'A velocidade instantânea aponta para onde o corpo vai nesse instante: é tangente à trajetória.',
      )
    },
    (c) => {
      const [x0, y0] = [c.int(1, 20) * c.pick([1, -1] as const), c.int(-20, 20)]
      const [vx, vy, t] = [c.int(1, 5) * c.pick([1, -1] as const), c.int(-5, 5), c.int(2, 8)]
      return c.ask(
        `Um drone parte de ${vector(x0, y0)} m com velocidade constante ${vector(vx, vy)} m/s. Onde está ao fim de ${t} s? (m)`,
        vector(x0 + vx * t, y0 + vy * t),
        [vector(vx * t, vy * t), vector(x0 + vx, y0 + vy), vector(x0 * t + vx, y0 * t + vy)],
        `r = r₀ + v t = (${dec(x0)} + ${factor(vx)} × ${t}, ${dec(y0)} + ${factor(vy)} × ${t}) = ${vector(x0 + vx * t, y0 + vy * t)} m.`,
      )
    },
  ],
})
