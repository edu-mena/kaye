import { dec } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 54: angular momentum and its conservation: skaters, divers, rotational collisions and comets. Theme from
// OpenStax College Physics 2e (CC BY 4.0), sections 10.5 and 10.6; written from scratch.

const SPINS = [
  { who: 'uma patinadora fecha os braços', faster: true },
  { who: 'um mergulhador encolhe-se a meio do salto', faster: true },
  { who: 'uma bailarina abre os braços', faster: false },
  { who: 'um ginasta estica o corpo no ar', faster: false },
] as const

export default topic({
  id: 't54',
  intro: [
    'O momento angular de um corpo que roda é L = I ω, em kg·m²/s; uma partícula de massa m a v, a uma distância r do eixo e perpendicular a ele, tem L = m v r. É a versão rotativa da quantidade de movimento.',
    'Tal como F = Δp / Δt, o momento resultante é τ = ΔL / Δt. Se não há momento externo, L conserva-se: I₁ ω₁ = I₂ ω₂. A patinadora que fecha os braços diminui I e roda mais depressa; o mergulhador encolhe-se para dar mais voltas e estica-se para entrar na água devagar.',
    'Também se conserva quando dois corpos que rodam no mesmo eixo se juntam: I₁ ω₁ + I₂ ω₂ = (I₁ + I₂) ω. Um planeta ou um cometa que se aproxima do Sol anda mais depressa, porque m v r fica igual. Erro comum: achar que, como L se conserva, também se conserva a energia de rotação; a patinadora faz trabalho com os braços e a energia aumenta.',
  ],
  rule: 'L = I ω (kg·m²/s) · partícula: L = m v r · τ = ΔL / Δt · sem momento externo: I₁ ω₁ = I₂ ω₂ · juntar dois discos: I₁ ω₁ + I₂ ω₂ = (I₁ + I₂) ω · órbita: v r constante.',
  extra: [
    {
      type: 'diagram',
      caption: 'A patinadora: braços abertos, I grande e ω pequeno; braços fechados, I pequeno e ω grande',
      alt: 'Duas figuras de uma patinadora a rodar sobre si própria. À esquerda, com os braços abertos na horizontal, marcada ω pequeno. À direita, com os braços junto ao corpo, marcada ω grande. O momento angular é o mesmo nas duas.',
      width: 260,
      height: 170,
      shapes: [
        { kind: 'circle', at: [70, 40], r: 10 },
        { kind: 'line', from: [70, 50], to: [70, 110], tone: 'ink' },
        { kind: 'line', from: [20, 66], to: [120, 66], tone: 'accent' },
        { kind: 'line', from: [70, 110], to: [62, 146], tone: 'ink' },
        { kind: 'line', from: [70, 110], to: [78, 146], tone: 'ink' },
        { kind: 'text', at: [70, 164], text: 'ω pequeno', tone: 'faint' },
        { kind: 'circle', at: [190, 40], r: 10 },
        { kind: 'line', from: [190, 50], to: [190, 110], tone: 'ink' },
        { kind: 'line', from: [184, 66], to: [196, 66], tone: 'accent' },
        { kind: 'line', from: [190, 110], to: [182, 146], tone: 'ink' },
        { kind: 'line', from: [190, 110], to: [198, 146], tone: 'ink' },
        { kind: 'text', at: [190, 164], text: 'ω grande', tone: 'alt' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'I = 3 kg·m² a 4 rad/s: L = 12 kg·m²/s', note: 'I ω.' },
        { text: 'A patinadora passa de I = 3 a 1 kg·m²: ω = 12 ÷ 1 = 12 rad/s', note: 'L igual.' },
        {
          text: 'Disco de 2 kg·m² a 6 rad/s; cai-lhe em cima outro de 1 kg·m², parado: ω = 12 ÷ 3 = 4 rad/s',
          note: 'Choque de rotação.',
        },
        { text: 'Cometa: a 1 UA anda 3 vezes mais depressa do que a 3 UA', note: 'v r constante.' },
        { text: 'A energia da patinadora fica igual?', note: 'Erro comum: aumenta 3 vezes.' },
      ],
    },
  ],
  points: ['L = I ω.', 'τ = ΔL / Δt.', 'Sem τ externo, L conserva-se.', 'I menor, ω maior.'],
  quiz: [
    {
      prompt: 'Uma roda com I = 2 kg·m² gira a 5 rad/s. Qual é o momento angular?',
      options: ['10 kg·m²/s', '25 kg·m²/s', '2,5 kg·m²/s'],
      answer: 0,
    },
    {
      prompt: 'Uma patinadora a rodar fecha os braços. A sua velocidade angular…',
      options: ['diminui', 'aumenta', 'fica igual'],
      answer: 1,
    },
    {
      prompt: 'O momento angular de um corpo conserva-se quando…',
      options: ['a energia se conserva', 'a velocidade é constante', 'não há momento externo'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [inertia, w] = [c.int(1, 20) / 2, c.int(1, 20)]
      return c.num(
        `Um corpo com I = ${dec(inertia)} kg·m² gira a ${w} rad/s. Qual é o seu momento angular? (kg·m²/s)`,
        inertia * w,
        `L = I ω = ${dec(inertia)} × ${w} = ${dec(inertia * w)} kg·m²/s.`,
        1e-9,
      )
    },
    (c) => {
      const [m, v, r] = [c.int(1, 10), c.int(1, 20), c.int(1, 20) / 10]
      return c.num(
        `Uma pedra de ${m} kg, presa a um fio de ${dec(r)} m, roda a ${v} m/s numa circunferência. Qual é o seu momento angular em relação ao centro? (kg·m²/s)`,
        m * v * r,
        `L = m v r = ${m} × ${v} × ${dec(r)} = ${dec(m * v * r)} kg·m²/s.`,
        1e-9,
      )
    },
    (c) => {
      const [i1, w1, i2] = [c.int(3, 8), c.int(1, 10), c.int(1, 2)]
      const w2 = tenth((i1 * w1) / i2)
      return c.num(
        `Uma patinadora roda a ${w1} rad/s com I = ${i1} kg·m², de braços abertos. Fecha os braços e I passa a ${i2} kg·m². Com que velocidade angular fica? (rad/s, arredonda às décimas)`,
        w2,
        `I₁ ω₁ = I₂ ω₂ ⇔ ω₂ = ${i1} × ${w1} ÷ ${i2} ≈ ${dec(w2)} rad/s.`,
        0.051,
      )
    },
    (c) => {
      const [i2, k, f1] = [c.int(2, 8), c.pick([2, 3, 4] as const), c.int(1, 4) / 2]
      return c.num(
        `Um mergulhador roda a ${dec(f1)} voltas por segundo com I = ${i2 * k} kg·m². Encolhe-se e I passa a ${i2} kg·m². Quantas voltas por segundo dá agora?`,
        k * f1,
        `I₁ f₁ = I₂ f₂ ⇔ f₂ = ${i2 * k} × ${dec(f1)} ÷ ${i2} = ${dec(k * f1)} voltas por segundo.`,
        1e-9,
      )
    },
    (c) => {
      const k = c.pick([2, 3, 4] as const)
      return c.num(
        `Uma patinadora fecha os braços e o seu momento de inércia fica ${k} vezes menor. Quantas vezes maior fica a sua energia de rotação?`,
        k,
        `L = I ω igual; E = L² / (2 I): com I ÷ ${k}, E × ${k}. A energia a mais vem do trabalho dos braços.`,
      )
    },
    (c) => {
      const [i1, w1, i2] = [c.int(1, 10), c.int(2, 20), c.int(1, 10)]
      const w = tenth((i1 * w1) / (i1 + i2))
      return c.num(
        `Um disco com I = ${i1} kg·m² gira a ${w1} rad/s. Cai-lhe em cima, no mesmo eixo, outro com I = ${i2} kg·m², parado, e passam a rodar juntos. Com que velocidade angular? (rad/s, arredonda às décimas)`,
        w,
        `${i1} × ${w1} = (${i1} + ${i2}) ω ⇔ ω = ${i1 * w1} ÷ ${i1 + i2} ≈ ${dec(w)} rad/s.`,
        0.051,
      )
    },
    (c) => {
      const pick = c.pick(SPINS)
      return c.ask(
        `Quando ${pick.who}, a rodar sem momentos externos, o que acontece à rotação?`,
        pick.faster ? 'roda mais depressa' : 'roda mais devagar',
        ['roda mais depressa', 'roda mais devagar', 'roda à mesma velocidade'],
        'L = I ω conserva-se: massa mais perto do eixo, I menor e ω maior; massa mais longe, I maior e ω menor.',
      )
    },
    (c) => {
      const [near, k, slow] = [c.int(1, 5) / 10, c.int(2, 30), c.int(1, 20)]
      const far = near * k
      return c.num(
        `Um cometa passa a ${dec(near)} UA do Sol, no ponto mais próximo, e a ${dec(far)} UA no mais afastado, onde anda a ${slow} km/s. Com que velocidade passa no ponto mais próximo? (km/s)`,
        slow * k,
        `Nesses dois pontos v é perpendicular a r e m v r conserva-se: v = ${slow} × ${dec(far)} ÷ ${dec(near)} = ${slow * k} km/s.`,
        1e-9,
      )
    },
    (c) => {
      const [inertia, w, t] = [c.int(1, 20), c.int(5, 40), c.int(2, 20)]
      const torque = tenth((inertia * w) / t)
      return c.num(
        `Uma roda com I = ${inertia} kg·m² gira a ${w} rad/s e é travada até parar em ${t} s. Que momento médio fez o travão? (N·m, arredonda às décimas)`,
        torque,
        `τ = ΔL / Δt = ${inertia} × ${w} ÷ ${t} ≈ ${dec(torque)} N·m.`,
        0.051,
      )
    },
  ],
})
