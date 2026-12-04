import { dec } from '../kit'
import { sin, tenth } from './measures'
import { topic } from './topic'

// Topic 50: torque, the lever arm and its sign. Theme from OpenStax College Physics 2e (CC BY 4.0), section 9.2;
// written from scratch.

const ARMS = [0.2, 0.25, 0.3, 0.4, 0.5, 0.8, 1.2] as const
const EXACT = [30, 90, 150] as const
const ROUNDED = [37, 45, 53, 60, 70] as const

const WHERE = [
  {
    object: 'abrir uma porta pesada',
    right: 'na maçaneta, longe das dobradiças, perpendicular à porta',
    wrong: ['junto às dobradiças', 'a meio da porta, a empurrar na direção das dobradiças'],
  },
  {
    object: 'desapertar a porca de uma roda com a chave de rodas',
    right: 'na ponta do cabo, perpendicular a ele',
    wrong: ['junto à porca', 'na ponta do cabo, a puxar na direção do próprio cabo'],
  },
  {
    object: 'levantar uma pedra com uma barra de ferro apoiada num calço',
    right: 'na ponta da barra mais afastada do calço',
    wrong: ['mesmo por cima do calço', 'no lado da pedra, junto a ela'],
  },
] as const

export default topic({
  id: 't50',
  intro: [
    'O momento de uma força (ou torque) mede quanto essa força faz rodar um corpo em torno de um eixo: τ = r F sen θ, em N·m, onde r é a distância do eixo ao ponto onde a força atua e θ o ângulo entre r e F. Com a força perpendicular (θ = 90°), τ = r F.',
    'O produto d = r sen θ é o braço da força: a distância do eixo à linha da força. Uma força que aponta para o eixo, ou se afasta dele, tem braço zero e não faz rodar. Por isso a maçaneta fica longe das dobradiças e uma chave comprida desaperta melhor.',
    'O momento tem sentido: por convenção, positivo se faz rodar no sentido contrário ao dos ponteiros do relógio, negativo no dos ponteiros. Os momentos de várias forças somam-se com o sinal. Erro comum: multiplicar F pela distância ao eixo sem ver o ângulo; conta só a componente perpendicular, F sen θ.',
  ],
  rule: 'τ = r F sen θ (N·m) · perpendicular: τ = r F · braço d = r sen θ, τ = F d · força dirigida ao eixo: τ = 0 · anti-horário +, horário − · somam-se com sinal.',
  extra: [
    {
      type: 'diagram',
      caption: 'Uma chave a rodar uma porca',
      alt: 'Uma chave horizontal presa a uma porca à esquerda, que é o eixo. Na ponta direita, a distância r do eixo, atua uma força F inclinada para cima, que faz um ângulo θ com a chave. A linha tracejada mostra a componente perpendicular de F, a que faz rodar.',
      width: 260,
      height: 170,
      shapes: [
        { kind: 'circle', at: [40, 120], r: 12, tone: 'ink' },
        { kind: 'circle', at: [40, 120], r: 3, filled: true },
        { kind: 'rect', at: [50, 114], size: [160, 12], filled: true },
        { kind: 'text', at: [125, 146], text: 'r' },
        { kind: 'line', from: [205, 120], to: [245, 40], arrow: true, tone: 'accent' },
        { kind: 'text', at: [236, 72], text: 'F', anchor: 'start', tone: 'accent' },
        { kind: 'line', from: [205, 120], to: [205, 40], dashed: true, tone: 'alt' },
        { kind: 'text', at: [196, 60], text: 'F sen θ', anchor: 'end', tone: 'alt' },
        { kind: 'text', at: [226, 108], text: 'θ', tone: 'faint' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: '40 N perpendiculares, a 0,3 m do eixo: τ = 0,3 × 40 = 12 N·m', note: 'θ = 90°.' },
        { text: 'A mesma força a 30° da chave: τ = 0,3 × 40 × 0,5 = 6 N·m', note: 'sen 30° = ½.' },
        { text: 'Puxar na direção da chave: τ = 0', note: 'Braço nulo.' },
        {
          text: '+12 N·m (anti-horário) e −5 N·m (horário): τ total = 7 N·m, anti-horário',
          note: 'Com sinal.',
        },
        { text: 'τ = r F sempre?', note: 'Erro comum: só com F perpendicular.' },
      ],
    },
  ],
  points: ['τ = r F sen θ.', 'Braço = r sen θ.', 'Força para o eixo: τ = 0.', 'Anti-horário +.'],
  quiz: [
    {
      prompt: 'Uma força de 10 N atua a 2 m do eixo, perpendicular. Qual é o momento?',
      options: ['20 N·m', '5 N·m', '12 N·m'],
      answer: 0,
    },
    {
      prompt: 'Uma força cuja linha passa pelo eixo de rotação tem momento…',
      options: ['máximo', 'nulo', 'negativo'],
      answer: 1,
    },
    {
      prompt: 'Para desapertar uma porca com menos força, usa-se…',
      options: ['uma chave mais curta', 'uma força para o eixo', 'uma chave mais comprida'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [r, force] = [c.pick(ARMS), c.int(5, 200)]
      return c.num(
        `Uma força de ${force} N atua a ${dec(r)} m do eixo, perpendicular à barra. Qual é o momento? (N·m)`,
        r * force,
        `τ = r F = ${dec(r)} × ${force} = ${dec(r * force)} N·m.`,
        1e-9,
      )
    },
    (c) => {
      const [r, force, angle] = [c.pick(ARMS), c.int(2, 50) * 2, c.pick(EXACT)]
      const torque = r * force * sin(angle)
      return c.num(
        `Uma força de ${force} N puxa a ponta de uma chave de ${dec(r)} m, fazendo ${angle}° com a chave. Qual é o momento? (N·m)`,
        torque,
        `τ = r F sen θ = ${dec(r)} × ${force} × ${dec(sin(angle))} = ${dec(torque)} N·m.`,
        1e-9,
      )
    },
    (c) => {
      const [r, force, angle] = [c.pick(ARMS), c.int(10, 200), c.pick(ROUNDED)]
      const torque = tenth(r * force * sin(angle))
      return c.num(
        `Uma força de ${force} N atua a ${dec(r)} m do eixo e faz ${angle}° com a barra. Qual é o momento? (N·m, arredonda às décimas)`,
        torque,
        `τ = ${dec(r)} × ${force} × sen ${angle}° ≈ ${dec(torque)} N·m.`,
        0.051,
      )
    },
    (c) => {
      const [force, r] = [c.int(10, 200), c.pick(ARMS)]
      return c.num(
        `Para desapertar uma porca é preciso um momento de ${dec(force * r)} N·m. A chave tem ${dec(r)} m. Que força, perpendicular, tem de se fazer na ponta? (N)`,
        force,
        `F = τ ÷ r = ${dec(force * r)} ÷ ${dec(r)} = ${force} N.`,
        1e-9,
      )
    },
    (c) => {
      const pick = c.pick(WHERE)
      return c.ask(
        `Para ${pick.object} com o mínimo de força, onde e como se deve fazer força?`,
        pick.right,
        [...pick.wrong],
        'O momento é F vezes o braço: quanto mais longe do eixo e mais perpendicular, maior o braço e menor a força precisa.',
      )
    },
    (c) => {
      const [force, r] = [c.int(10, 200), c.pick(ARMS)]
      return c.num(
        `Uma força de ${force} N puxa a ponta de uma chave de ${dec(r)} m na direção do próprio cabo, para fora da porca. Qual é o momento em relação à porca? (N·m)`,
        0,
        'A força aponta ao longo de r (θ = 0°): sen 0° = 0, o braço é nulo e o momento é 0.',
      )
    },
    (c) => {
      const [r1, f1, r2, f2] = [c.int(1, 4), c.int(5, 50), c.int(1, 4), c.int(5, 50)]
      const total = r1 * f1 - r2 * f2
      return c.num(
        `Numa barra com eixo a meio, uma força de ${f1} N a ${r1} m do eixo faz rodar no sentido anti-horário e outra de ${f2} N a ${r2} m, no sentido horário. Ambas são perpendiculares. Qual é o momento total? (N·m, positivo no sentido anti-horário)`,
        total,
        `τ = ${r1} × ${f1} − ${r2} × ${f2} = ${r1 * f1} − ${r2 * f2} = ${dec(total)} N·m.`,
      )
    },
    (c) => {
      const [r, angle] = [c.int(1, 20) / 10, c.pick(EXACT)]
      return c.num(
        `Uma força atua a ${dec(r)} m do eixo, fazendo ${angle}° com a barra. Qual é o braço da força? (m)`,
        r * sin(angle),
        `d = r sen θ = ${dec(r)} × ${dec(sin(angle))} = ${dec(r * sin(angle))} m.`,
        1e-9,
      )
    },
    (c) => {
      const [short, k] = [c.int(10, 30), c.pick([2, 3, 4] as const)]
      return c.num(
        `Com a mesma força perpendicular, troca-se uma chave de ${short} cm por outra de ${short * k} cm. Quantas vezes maior fica o momento?`,
        k,
        `τ = r F e F é a mesma: τ cresce como r, ${short * k} ÷ ${short} = ${k} vezes.`,
      )
    },
  ],
})
