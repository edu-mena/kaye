import { dec } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 52: moment of inertia and Newton's second law for rotation, τ = I α. Theme from OpenStax College Physics 2e
// (CC BY 4.0), section 10.3; written from scratch.

const RADII = [0.1, 0.2, 0.3, 0.4, 0.5, 1] as const

const PAIRS = [
  {
    ask: 'um anel fino ou um disco maciço',
    options: ['o anel fino', 'o disco maciço'],
    right: 'o anel fino',
  },
  {
    ask: 'uma esfera maciça ou um anel fino',
    options: ['a esfera maciça', 'o anel fino'],
    right: 'o anel fino',
  },
  {
    ask: 'um disco maciço ou uma esfera maciça',
    options: ['o disco maciço', 'a esfera maciça'],
    right: 'o disco maciço',
  },
] as const

export default topic({
  id: 't52',
  intro: [
    'O momento de inércia I mede a dificuldade em pôr um corpo a rodar (ou em pará-lo), como a massa mede a dificuldade em pô-lo em movimento. Para massas pequenas, I = Σ m r², em kg·m², com r a distância de cada massa ao eixo: a massa longe do eixo conta muito mais.',
    'Corpos com a mesma massa M e o mesmo raio R podem ter I diferentes: um anel fino tem I = M R² (toda a massa na borda), um disco ou cilindro maciço ½ M R², uma esfera maciça ⅖ M R². Uma barra de comprimento L tem ¹⁄₁₂ M L² em torno do meio e ⅓ M L² em torno de uma ponta: I depende do eixo.',
    'A 2.ª lei de Newton para a rotação é τ = I α: o momento resultante dá a aceleração angular, tal como F = m a. Uma corda enrolada num disco de raio R, puxada com F, dá τ = F R. Erro comum: tratar I como uma propriedade só do corpo; muda com o eixo e com a forma como a massa está distribuída.',
  ],
  rule: 'I = Σ m r² (kg·m²) · anel: M R² · disco: ½ M R² · esfera: ⅖ M R² · barra: ¹⁄₁₂ M L² (meio), ⅓ M L² (ponta) · τ = I α · corda num disco: τ = F R.',
  extra: [
    {
      type: 'table',
      caption: 'Momentos de inércia de corpos homogéneos de massa M',
      head: ['Corpo', 'Eixo', 'I'],
      rows: [
        ['Massa pontual a r do eixo', '—', 'M r²'],
        ['Anel fino de raio R', 'pelo centro', 'M R²'],
        ['Disco ou cilindro maciço', 'pelo centro', '½ M R²'],
        ['Esfera maciça', 'pelo centro', '⅖ M R²'],
        ['Barra de comprimento L', 'pelo meio', '¹⁄₁₂ M L²'],
        ['Barra de comprimento L', 'por uma ponta', '⅓ M L²'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Halteres: 2 kg a 0,5 m de cada lado: I = 2 × 2 × 0,25 = 1 kg·m²', note: 'Σ m r².' },
        { text: 'Disco de 4 kg e 0,5 m: I = ½ × 4 × 0,25 = 0,5 kg·m²', note: '½ M R².' },
        { text: 'Corda puxada com 10 N na borda: τ = 10 × 0,5 = 5 N·m', note: 'F R.' },
        { text: 'α = τ ÷ I = 5 ÷ 0,5 = 10 rad/s²', note: 'τ = I α.' },
        { text: 'O mesmo I para qualquer eixo?', note: 'Erro comum: I depende do eixo.' },
      ],
    },
  ],
  points: ['I = Σ m r².', 'Massa longe, I grande.', 'Anel M R², disco ½ M R².', 'τ = I α.'],
  quiz: [
    {
      prompt: 'Uma massa de 2 kg está a 3 m do eixo. Qual é o seu momento de inércia?',
      options: ['18 kg·m²', '6 kg·m²', '12 kg·m²'],
      answer: 0,
    },
    {
      prompt: 'A 2.ª lei de Newton para a rotação é…',
      options: ['F = m a', 'τ = I α', 'L = I ω'],
      answer: 1,
    },
    {
      prompt: 'Com a mesma massa e o mesmo raio, quem tem maior momento de inércia?',
      options: ['um disco maciço', 'uma esfera maciça', 'um anel fino'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [m, r] = [c.int(1, 10), c.pick(RADII)]
      return c.num(
        `Um haltere tem duas massas de ${m} kg, cada uma a ${dec(r)} m do eixo, ligadas por uma barra leve. Qual é o momento de inércia? (kg·m²)`,
        2 * m * r * r,
        `I = Σ m r² = 2 × ${m} × ${dec(r)}² = ${dec(2 * m * r * r)} kg·m².`,
        1e-9,
      )
    },
    (c) => {
      const [m, r] = [c.int(1, 20), c.pick(RADII)]
      return c.num(
        `Qual é o momento de inércia de um disco maciço de ${m} kg e raio ${dec(r)} m, em torno do seu eixo? (kg·m²)`,
        (m * r * r) / 2,
        `I = ½ M R² = ½ × ${m} × ${dec(r * r)} = ${dec((m * r * r) / 2)} kg·m².`,
        1e-9,
      )
    },
    (c) => {
      const [m, r, torque] = [c.int(1, 20), c.pick(RADII), c.int(1, 20)]
      const inertia = (m * r * r) / 2
      const alpha = tenth(torque / inertia)
      return c.num(
        `Um disco maciço de ${m} kg e raio ${dec(r)} m sofre um momento resultante de ${torque} N·m. Qual é a aceleração angular? (rad/s², arredonda às décimas)`,
        alpha,
        `I = ½ × ${m} × ${dec(r * r)} = ${dec(inertia)} kg·m²; α = τ ÷ I = ${torque} ÷ ${dec(inertia)} ≈ ${dec(alpha)} rad/s².`,
        0.051,
      )
    },
    (c) => {
      const [m, r, alpha] = [c.int(1, 10), c.pick(RADII), c.int(1, 20)]
      return c.num(
        `Que momento é preciso para dar ${alpha} rad/s² a um anel fino de ${m} kg e raio ${dec(r)} m? (N·m)`,
        m * r * r * alpha,
        `I = M R² = ${dec(m * r * r)} kg·m²; τ = I α = ${dec(m * r * r)} × ${alpha} = ${dec(m * r * r * alpha)} N·m.`,
        1e-9,
      )
    },
    (c) => {
      const [m, r, force] = [c.int(1, 20), c.pick(RADII), c.int(1, 50)]
      const alpha = tenth((2 * force) / (m * r))
      return c.num(
        `Uma corda enrolada num disco maciço de ${m} kg e raio ${dec(r)} m é puxada com ${force} N, tangente à borda. Qual é a aceleração angular? (rad/s², arredonda às décimas)`,
        alpha,
        `τ = F R = ${dec(force * r)} N·m; I = ½ M R² = ${dec((m * r * r) / 2)} kg·m²; α = τ ÷ I ≈ ${dec(alpha)} rad/s².`,
        0.051,
      )
    },
    (c) => {
      const pick = c.pick(PAIRS)
      return c.ask(
        `Com a mesma massa e o mesmo raio, quem tem maior momento de inércia em torno do centro: ${pick.ask}?`,
        pick.right,
        [...pick.options, 'têm o mesmo'],
        'Anel: M R²; disco: ½ M R²; esfera: ⅖ M R². Ganha quem tem a massa mais longe do eixo.',
      )
    },
    (c) => {
      const [m, length] = [c.int(1, 12), c.int(1, 4)]
      const inertia = tenth((m * length * length) / 3)
      return c.num(
        `Uma barra homogénea de ${m} kg e ${length} m roda em torno de uma das pontas. Qual é o momento de inércia? (kg·m², arredonda às décimas)`,
        inertia,
        `I = ⅓ M L² = ⅓ × ${m} × ${length * length} ≈ ${dec(inertia)} kg·m².`,
        0.051,
      )
    },
    (c) => {
      const [inertia, w0, torque] = [c.int(1, 20), c.int(5, 50), c.int(1, 10)]
      const time = tenth((inertia * w0) / torque)
      return c.num(
        `Uma roda com I = ${inertia} kg·m² gira a ${w0} rad/s. O atrito no eixo faz um momento de ${torque} N·m contra o movimento. Quanto tempo leva a parar? (s, arredonda às décimas)`,
        time,
        `α = τ ÷ I = ${torque} ÷ ${inertia}; t = ω₀ ÷ α = ${inertia} × ${w0} ÷ ${torque} ≈ ${dec(time)} s.`,
        0.051,
      )
    },
    (c) => {
      const k = c.pick([2, 3, 4] as const)
      return c.ask(
        `Uma pequena massa, presa a uma barra leve, passa para uma distância ${k} vezes maior do eixo. O seu momento de inércia fica…`,
        `${k * k} vezes maior`,
        [`${k} vezes maior`, 'igual', `${k * k} vezes menor`],
        `I = m r²: com r × ${k}, I × ${k}² = ${k * k}.`,
      )
    },
  ],
})
