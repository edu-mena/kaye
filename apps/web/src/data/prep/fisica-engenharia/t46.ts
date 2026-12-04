import { dec, thousands, vector } from '../kit'
import { vectorDiagram } from '../figures'
import { cos, tenth, TRIPLES } from './measures'
import { topic } from './topic'

// Topic 46: collisions in the plane: each component of the momentum is conserved. Theme from OpenStax College
// Physics 2e (CC BY 4.0), section 8.6; written from scratch.

const CARS = [800, 1000, 1200, 1500, 2000] as const

export default topic({
  id: 't46',
  intro: [
    'No plano, a quantidade de movimento conserva-se como vetor: conserva-se a componente x e, à parte, a componente y. Escreve-se Σp_x antes = Σp_x depois e Σp_y antes = Σp_y depois.',
    'Caso típico: dois carros chocam num cruzamento, um vinha para leste e o outro para norte, e ficam presos. Depois do choque, p total = (m₁v₁, m₂v₂): o módulo é √((m₁v₁)² + (m₂v₂)²) e a direção faz com o leste um ângulo θ com tg θ = m₂v₂ / (m₁v₁). Os destroços seguem a V = |p| / (m₁ + m₂).',
    'No bilhar, quando uma bola bate noutra igual, parada, numa colisão elástica que não é de frente, as duas saem a 90° uma da outra. Erro comum: somar como números quantidades de movimento perpendiculares; somam-se como vetores (Pitágoras).',
  ],
  rule: 'Conservam-se Σp_x e Σp_y · perpendiculares: |p| = √(p₁² + p₂²) · direção: tg θ = p_y / p_x · ficam juntos: V = |p| / (m₁ + m₂) · bilhar elástico com massas iguais: saem a 90°.',
  extra: [
    vectorDiagram(
      'Choque num cruzamento: as quantidades de movimento somam-se como vetores',
      'A quantidade de movimento p1 do carro que vinha para leste aponta para a direita; a do carro que vinha para norte, p2, desenhada a partir da ponta de p1, aponta para cima. A soma, p, vai da origem à ponta de p2: é a quantidade de movimento dos destroços.',
      [
        { x: 4, y: 0, label: 'p₁' },
        { x: 0, y: 3, label: 'p₂', from: [4, 0], tone: 'alt' },
        { x: 4, y: 3, label: 'p', tone: 'ink' },
      ],
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '1000 kg a 12 m/s para leste: p₁ = 12 000 kg·m/s', note: 'Componente x.' },
        { text: '1600 kg a 10 m/s para norte: p₂ = 16 000 kg·m/s', note: 'Componente y.' },
        { text: 'Presos: |p| = √(12 000² + 16 000²) = 20 000 kg·m/s', note: 'Pitágoras.' },
        { text: 'V = 20 000 ÷ 2600 ≈ 7,7 m/s, a tg θ = 16/12 (θ ≈ 53° do leste)', note: 'Para nordeste.' },
        { text: 'p = 12 000 + 16 000?', note: 'Erro comum: perpendiculares somam-se como vetores.' },
      ],
    },
  ],
  points: [
    'Conserva-se cada componente.',
    'Perpendiculares: Pitágoras.',
    'tg θ = p_y / p_x.',
    'Bilhar: saem a 90°.',
  ],
  quiz: [
    {
      prompt: 'Num choque no plano conserva-se…',
      options: ['cada componente da quantidade de movimento', 'só o módulo de p', 'só a componente x'],
      answer: 0,
    },
    {
      prompt:
        'Antes de um choque, p₁ = 3 kg·m/s para leste e p₂ = 4 kg·m/s para norte. Qual é o módulo de p total?',
      options: ['7 kg·m/s', '5 kg·m/s', '1 kg·m/s'],
      answer: 1,
    },
    {
      prompt: 'Duas bolas de bilhar iguais, uma parada, chocam de forma elástica e não de frente. Saem…',
      options: ['na mesma direção', 'em sentidos opostos', 'a 90° uma da outra'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      const k = c.int(1, 5) * 1000
      return c.num(
        `Antes de um choque, um carro tem ${thousands(a * k)} kg·m/s para leste e outro ${thousands(b * k)} kg·m/s para norte. Qual é o módulo da quantidade de movimento total? (kg·m/s)`,
        h * k,
        `√(${thousands(a * k)}² + ${thousands(b * k)}²) = ${thousands(h * k)} kg·m/s.`,
      )
    },
    (c) => {
      const [m1, v1, m2, v2] = [c.pick(CARS), c.int(5, 25), c.pick(CARS), c.int(5, 25)]
      const p = Math.hypot(m1 * v1, m2 * v2)
      const answer = tenth(p / (m1 + m2))
      return c.num(
        `Num cruzamento, um carro de ${m1} kg a ${v1} m/s para leste bate noutro de ${m2} kg a ${v2} m/s para norte, e ficam presos. A que velocidade seguem os destroços? (m/s, arredonda às décimas)`,
        answer,
        `p = (${thousands(m1 * v1)}; ${thousands(m2 * v2)}), |p| ≈ ${thousands(Math.round(p))} kg·m/s; V = |p| ÷ ${thousands(m1 + m2)} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [m1, v1, m2, v2] = [c.pick(CARS), c.int(5, 25), c.pick(CARS), c.int(5, 25)]
      const angle = tenth((Math.atan2(m2 * v2, m1 * v1) * 180) / Math.PI)
      return c.num(
        `Um carro de ${m1} kg a ${v1} m/s para leste e outro de ${m2} kg a ${v2} m/s para norte chocam e ficam presos. Que ângulo faz com o leste a direção dos destroços? (graus, arredonda às décimas)`,
        angle,
        `tg θ = ${thousands(m2 * v2)} ÷ ${thousands(m1 * v1)} ⇔ θ ≈ ${dec(angle)}°.`,
        0.051,
      )
    },
    (c) => {
      const [v, vx, vy] = [c.int(4, 10), c.int(1, 3), c.int(1, 3) * c.pick([1, -1] as const)]
      return c.ask(
        `Um disco a ${vector(v, 0)} m/s bate noutro igual, parado. Depois, o primeiro fica a ${vector(vx, vy)} m/s. Qual é a velocidade do segundo? (m/s)`,
        vector(v - vx, -vy),
        [vector(vx, vy), vector(v - vx, vy), vector(v + vx, -vy)],
        `Massas iguais: as componentes da velocidade somam o mesmo antes e depois. x: ${v} − ${vx} = ${v - vx}; y: 0 − (${dec(vy)}) = ${dec(-vy)}.`,
      )
    },
    (c) => {
      const color = c.pick(['branca', 'amarela', 'vermelha'])
      return c.ask(
        `A bola ${color} de bilhar bate de raspão noutra igual, parada, num choque elástico. Que ângulo fazem as direções das duas bolas depois?`,
        '90°',
        ['0°', '45°', '180°'],
        'Com massas iguais conservam-se p (vetor) e E_c: v² = v₁′² + v₂′², o que só acontece com v₁′ ⊥ v₂′ (Pitágoras).',
      )
    },
    (c) => {
      const [m1, v1, m2, v2, m3] = [c.int(1, 5), c.int(5, 20), c.int(1, 5), c.int(5, 20), c.int(1, 5)]
      const answer = tenth(Math.hypot(m1 * v1, m2 * v2) / m3)
      return c.num(
        `Um objeto parado explode em três pedaços: um de ${m1} kg sai a ${v1} m/s para leste, outro de ${m2} kg a ${v2} m/s para norte, e o terceiro tem ${m3} kg. A que velocidade sai o terceiro? (m/s, arredonda às décimas)`,
        answer,
        `O terceiro equilibra os outros dois: p₃ = √(${m1 * v1}² + ${m2 * v2}²) ≈ ${dec(tenth(Math.hypot(m1 * v1, m2 * v2)))}; v₃ = p₃ ÷ ${m3} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [m1, v1, m2, v2] = [c.int(1, 5), c.int(2, 10), c.int(1, 5), c.int(2, 10)]
      const px = m1 * v1 + m2 * v2 * cos(60)
      return c.num(
        `Dois discos deslizam no gelo: um de ${m1} kg a ${v1} m/s ao longo do eixo x, outro de ${m2} kg a ${v2} m/s a 60° do eixo x. Qual é a componente x da quantidade de movimento total? (kg·m/s)`,
        px,
        `p_x = ${m1} × ${v1} + ${m2} × ${v2} × cos 60° = ${m1 * v1} + ${dec(m2 * v2 * 0.5)} = ${dec(px)} kg·m/s (conserva-se no choque).`,
        1e-9,
      )
    },
    (c) => {
      const [first, second] = c.pick([
        ['leste', 'norte'],
        ['oeste', 'sul'],
      ] as const)
      return c.ask(
        `Um objeto parado explode em três pedaços iguais: um sai para ${first}, outro para ${second}, com a mesma rapidez. Para onde sai o terceiro?`,
        first === 'leste' ? 'para sudoeste' : 'para nordeste',
        ['para sudoeste', 'para nordeste', `para ${first}`, 'fica parado'],
        'A soma dos três tem de ser zero: o terceiro equilibra os outros dois, no sentido oposto à soma deles.',
      )
    },
    (c) => {
      const [m1, v1, m2, v2] = [c.int(1, 10), c.int(2, 10), c.int(1, 10), c.int(2, 10)]
      const before = (m1 * v1 * v1 + m2 * v2 * v2) / 2
      const after = ((m1 * v1) ** 2 + (m2 * v2) ** 2) / (2 * (m1 + m2))
      const answer = tenth(before - after)
      return c.num(
        `Um carrinho de ${m1} kg a ${v1} m/s para leste e outro de ${m2} kg a ${v2} m/s para norte chocam e ficam presos. Quanta energia cinética se perde? (J, arredonda às décimas)`,
        answer,
        `Antes: ${dec(before)} J. Depois: |p|² / (2 × ${m1 + m2}) = (${(m1 * v1) ** 2} + ${(m2 * v2) ** 2}) ÷ ${2 * (m1 + m2)} ≈ ${dec(tenth(after))} J. Perde-se ≈ ${dec(answer)} J.`,
        0.051,
      )
    },
  ],
})
