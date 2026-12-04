import { dec } from '../kit'
import { sin, tenth } from './measures'
import { topic } from './topic'

// Topic 21: the range of a projectile and the launch angle (g = 10 m/s², back to the same level). Theme from OpenStax
// College Physics 2e (CC BY 4.0), section 3.4; written from scratch.

export default topic({
  id: 't21',
  intro: [
    'Lançado do chão e de volta ao mesmo nível, o alcance é A = v₀ₓ × T = v₀ cos θ × 2v₀ sen θ / g. Como 2 sen θ cos θ = sen 2θ, fica A = v₀² sen 2θ / g.',
    'Para a mesma v₀, o alcance é máximo a 45° (sen 90° = 1): Aₘₐₓ = v₀² / g. Ângulos complementares, como 30° e 60° ou 20° e 70°, dão o mesmo alcance: o mais inclinado sobe mais e demora mais, mas cai no mesmo sítio.',
    'Duplicar v₀ multiplica o alcance (e a altura máxima) por 4, porque v₀ entra ao quadrado. Estas contas ignoram o ar; uma bola a sério vai menos longe, e o melhor ângulo fica um pouco abaixo de 45°. Erro comum: achar que um ângulo maior dá sempre mais alcance.',
  ],
  rule: 'A = v₀² sen 2θ / g (mesmo nível) · máximo a 45°: Aₘₐₓ = v₀² / g · θ e 90° − θ dão o mesmo alcance · v₀ × k ⇒ A × k².',
  extra: [
    {
      type: 'table',
      caption: 'Alcance com v₀ = 20 m/s (g = 10 m/s², sem ar)',
      head: ['θ', '15°', '30°', '45°', '60°', '75°'],
      rows: [
        ['sen 2θ', '0,5', '0,866', '1', '0,866', '0,5'],
        ['A (m)', '20', '34,6', '40', '34,6', '20'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'v₀ = 20 m/s a 45°: A = 400 × 1 ÷ 10 = 40 m', note: 'O máximo.' },
        { text: 'v₀ = 20 m/s a 15°: A = 400 × 0,5 ÷ 10 = 20 m', note: 'sen 30° = 0,5.' },
        { text: '15° e 75° dão os dois 20 m', note: 'Complementares.' },
        { text: 'De 20 para 40 m/s, a 45°: de 40 m para 160 m', note: 'v₀ ao quadrado.' },
        { text: 'A 60° vai mais longe do que a 45°?', note: 'Erro comum: sem ar, o máximo é a 45°.' },
      ],
    },
  ],
  points: [
    'A = v₀² sen 2θ / g.',
    'Máximo a 45°.',
    'θ e 90° − θ: o mesmo alcance.',
    'v₀ duplica, A quadruplica.',
  ],
  quiz: [
    { prompt: 'Sem ar, que ângulo dá o maior alcance?', options: ['45°', '60°', '30°'], answer: 0 },
    {
      prompt: 'Com a mesma velocidade, um lançamento a 25° tem o mesmo alcance que um a…',
      options: ['50°', '65°', '35°'],
      answer: 1,
    },
    {
      prompt: 'Se v₀ duplicar, com o mesmo ângulo, o alcance…',
      options: ['duplica', 'fica igual', 'quadruplica'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const v0 = c.int(5, 40)
      return c.num(
        `Qual é o alcance máximo de um projétil lançado do chão a ${v0} m/s? (g = 10 m/s², sem ar, m)`,
        (v0 * v0) / 10,
        `Máximo a 45°: Aₘₐₓ = v₀² / g = ${v0 * v0} ÷ 10 = ${dec((v0 * v0) / 10)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [v0, angle] = [c.int(5, 40), c.pick([15, 75] as const)]
      return c.num(
        `Uma bola é lançada do chão a ${v0} m/s, a ${angle}° da horizontal. Qual é o alcance? (g = 10 m/s², m)`,
        (v0 * v0) / 20,
        `A = ${v0}² × sen ${2 * angle}° ÷ 10 = ${v0 * v0} × 0,5 ÷ 10 = ${dec((v0 * v0) / 20)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [v0, angle] = [c.int(5, 40), c.pick([30, 60] as const)]
      const answer = tenth((v0 * v0 * sin(2 * angle)) / 10)
      return c.num(
        `Um projétil sai do chão a ${v0} m/s, a ${angle}° da horizontal. Qual é o alcance? (g = 10 m/s², m, arredonda às décimas)`,
        answer,
        `A = ${v0 * v0} × sen ${2 * angle}° ÷ 10 ≈ ${v0 * v0} × 0,866 ÷ 10 ≈ ${dec(answer)} m.`,
        0.051,
      )
    },
    (c) => {
      const angle = c.pick([10, 15, 20, 25, 30, 35, 40] as const)
      return c.ask(
        `Com a mesma velocidade, um lançamento a ${angle}° tem o mesmo alcance que um lançamento a…`,
        `${90 - angle}°`,
        [`${180 - angle}°`, `${2 * angle}°`, `${angle + 45}°`],
        `Ângulos complementares dão o mesmo alcance: sen (2 × ${angle}°) = sen (2 × ${90 - angle}°).`,
      )
    },
    (c) => {
      const k = c.pick([2, 3] as const)
      return c.ask(
        `Se a velocidade de lançamento for multiplicada por ${k}, com o mesmo ângulo, o alcance fica multiplicado por…`,
        `${k * k}`,
        [`${k}`, `${2 * k}`, `${k + 1}`],
        `A = v₀² sen 2θ / g: v₀ entra ao quadrado, ${k}² = ${k * k}.`,
      )
    },
    (c) => {
      const v0 = c.int(2, 8) * 5
      return c.num(
        `Um jogador quer chutar uma bola a ${dec((v0 * v0) / 10)} m, no máximo alcance possível. Com que velocidade tem de a chutar? (g = 10 m/s², sem ar, m/s)`,
        v0,
        `Aₘₐₓ = v₀² / 10 ⇔ v₀² = ${v0 * v0} ⇔ v₀ = ${v0} m/s (a 45°).`,
      )
    },
    (c) => {
      const v0 = c.int(2, 20) * 2
      return c.num(
        `Um projétil é lançado do chão a ${v0} m/s, a 45°. Qual é a altura máxima? (g = 10 m/s², m)`,
        (v0 * v0) / 40,
        `v₀ᵧ² = ${v0}² × (sen 45°)² = ${v0 * v0} × 0,5 = ${(v0 * v0) / 2}; hₘₐₓ = ${(v0 * v0) / 2} ÷ 20 = ${dec((v0 * v0) / 40)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [angle, range] = [c.pick([15, 20, 30, 35] as const), c.int(10, 90)]
      return c.num(
        `Lançada a ${angle}°, uma bola cai a ${range} m. A que distância cai lançada a ${90 - angle}°, com a mesma velocidade e do mesmo sítio? (m)`,
        range,
        `${angle}° e ${90 - angle}° são complementares: o mesmo alcance, ${range} m.`,
      )
    },
    (c) => {
      const v0 = c.int(5, 40)
      return c.num(
        `Um projétil sai do chão a ${v0} m/s, a 30° da horizontal. Quanto tempo fica no ar? (g = 10 m/s², s)`,
        v0 / 10,
        `v₀ᵧ = ${v0} × 0,5 = ${dec(v0 / 2)} m/s; T = 2 × ${dec(v0 / 2)} ÷ 10 = ${dec(v0 / 10)} s.`,
        1e-9,
      )
    },
  ],
})
