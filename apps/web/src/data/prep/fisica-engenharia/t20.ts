import { dec, trig } from '../kit'
import { projectileDiagram } from '../figures'
import { cos, sin, tenth, TRIPLES } from './measures'
import { topic } from './topic'

// Topic 20: the oblique launch (g = 10 m/s²): components, time to the top, maximum height and time of flight. Theme
// from OpenStax College Physics 2e (CC BY 4.0), section 3.4; written from scratch.

const THINGS = ['uma bola de futebol', 'uma pedra', 'um dardo', 'um jato de água'] as const

export default topic({
  id: 't20',
  intro: [
    'Lançado com velocidade v₀ a um ângulo θ acima da horizontal, o corpo começa com as componentes v₀ₓ = v₀ cos θ e v₀ᵧ = v₀ sen θ. Na horizontal faz um MRU com v₀ₓ; na vertical, um lançamento vertical com v₀ᵧ, travado pela gravidade.',
    'No ponto mais alto a componente vertical é zero, mas a horizontal não: lá em cima a velocidade é v₀ₓ. O tempo de subida é t_s = v₀ᵧ / g e a altura máxima é hₘₐₓ = v₀ᵧ² / (2g). Voltando ao mesmo nível, o tempo de voo é o dobro, T = 2v₀ᵧ / g.',
    'Em cada instante, x = v₀ₓ t e y = v₀ᵧ t − 5t² (g = 10 m/s²). Erro comum: achar que no ponto mais alto a velocidade é nula, ou que a aceleração lá é nula; só a componente vertical da velocidade se anula, e a aceleração é sempre g, para baixo.',
  ],
  rule: 'v₀ₓ = v₀ cos θ, v₀ᵧ = v₀ sen θ · x = v₀ₓ t · y = v₀ᵧ t − 5t² · no topo: v_y = 0, t_s = v₀ᵧ/g, hₘₐₓ = v₀ᵧ²/(2g) · voo até ao mesmo nível: T = 2v₀ᵧ/g.',
  extra: [
    projectileDiagram(
      'Um lançamento oblíquo com v₀ₓ = 15 m/s e v₀ᵧ = 20 m/s',
      'Uma bola lançada do chão com velocidade v0 inclinada para cima descreve uma parábola: sobe até à altura máxima, 20 m, ao fim de 2 s, e volta ao chão ao fim de 4 s, a 60 m do ponto de partida, o alcance.',
      { height: 0, vx: 15, vy: 20 },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'v₀ₓ = 15 m/s e v₀ᵧ = 20 m/s: sobe durante 20 ÷ 10 = 2 s', note: 'Até v_y = 0.' },
        { text: 'hₘₐₓ = 20² ÷ 20 = 20 m', note: 'v₀ᵧ² / (2g).' },
        { text: 'T = 4 s e alcance 15 × 4 = 60 m', note: 'O desenho acima.' },
        { text: 'v₀ = 20 m/s a 30°: v₀ᵧ = 10 m/s e hₘₐₓ = 5 m', note: 'sen 30° = 0,5.' },
        { text: 'No topo a velocidade é zero?', note: 'Erro comum: lá em cima ainda vai a v₀ₓ.' },
      ],
    },
  ],
  points: ['Decompor v₀ em v₀ₓ e v₀ᵧ.', 'No topo, v_y = 0.', 'hₘₐₓ = v₀ᵧ²/(2g).', 'T = 2v₀ᵧ/g.'],
  quiz: [
    {
      prompt: 'No ponto mais alto de um lançamento oblíquo, a velocidade…',
      options: ['é horizontal e vale v₀ cos θ', 'é nula', 'é vertical'],
      answer: 0,
    },
    {
      prompt: 'A componente vertical inicial é 30 m/s. Quanto tempo demora a subida? (g = 10 m/s²)',
      options: ['30 s', '3 s', '6 s'],
      answer: 1,
    },
    {
      prompt: 'v₀ᵧ = 10 m/s e v₀ₓ = 8 m/s. Qual é a altura máxima? (g = 10 m/s²)',
      options: ['10 m', '8 m', '5 m'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const v0 = c.int(5, 30) * 2
      return c.num(
        `Uma bola é chutada a ${v0} m/s, a 30° acima da horizontal. Qual é a componente vertical da velocidade inicial? (m/s)`,
        v0 / 2,
        `v₀ᵧ = v₀ sen 30° = ${v0} × 0,5 = ${v0 / 2} m/s.`,
      )
    },
    (c) => {
      const [v0, angle, horizontal] = [c.int(5, 40), c.pick([30, 45, 60] as const), c.int(0, 1) === 1]
      const answer = tenth(v0 * (horizontal ? cos(angle) : sin(angle)))
      const fn = horizontal ? 'cos' : 'sen'
      return c.num(
        `Um corpo é lançado a ${v0} m/s, a ${angle}° acima da horizontal. Qual é a componente ${horizontal ? 'horizontal' : 'vertical'} da velocidade inicial? (m/s, arredonda às décimas)`,
        answer,
        `v₀${horizontal ? 'ₓ' : 'ᵧ'} = ${v0} × ${fn} ${angle}° = ${v0} × ${trig(fn, angle)} ≈ ${dec(answer)} m/s.`,
        0.051,
      )
    },
    (c) => {
      const [vy, thing] = [c.int(5, 40), c.pick(THINGS)]
      return c.num(
        `Lança-se ${thing} com componente vertical inicial de ${vy} m/s. Quanto tempo demora a chegar ao ponto mais alto? (g = 10 m/s², s)`,
        vy / 10,
        `No topo v_y = 0: ${vy} − 10 t = 0 ⇔ t = ${dec(vy / 10)} s.`,
        1e-9,
      )
    },
    (c) => {
      const vy = c.int(2, 20) * 2
      return c.num(
        `Um corpo é lançado com v₀ᵧ = ${vy} m/s (e uma componente horizontal qualquer). Qual é a altura máxima? (g = 10 m/s², m)`,
        (vy * vy) / 20,
        `hₘₐₓ = v₀ᵧ² / (2g) = ${vy * vy} ÷ 20 = ${dec((vy * vy) / 20)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [vy, thing] = [c.int(5, 40), c.pick(THINGS)]
      return c.num(
        `Lança-se ${thing} do chão com componente vertical de ${vy} m/s. Quanto tempo fica no ar até voltar ao chão? (g = 10 m/s², s)`,
        vy / 5,
        `Sobe ${dec(vy / 10)} s e desce outro tanto: T = 2 × ${vy} ÷ 10 = ${dec(vy / 5)} s.`,
        1e-9,
      )
    },
    (c) => {
      const [vx, k] = [c.int(3, 20), c.int(1, 6)]
      return c.num(
        `Uma bola sai do chão com v₀ₓ = ${vx} m/s e v₀ᵧ = ${5 * k} m/s. A que distância volta a tocar no chão? (g = 10 m/s², m)`,
        vx * k,
        `T = 2 × ${5 * k} ÷ 10 = ${k} s; alcance = ${vx} × ${k} = ${vx * k} m.`,
      )
    },
    (c) => {
      const [a, b, h] = c.pick(TRIPLES)
      const k = c.int(1, 3)
      return c.num(
        `Um projétil sai a ${h * k} m/s com componente vertical de ${b * k} m/s. Com que velocidade passa no ponto mais alto? (m/s)`,
        a * k,
        `No topo só resta v₀ₓ = √(${h * k}² − ${b * k}²) = ${a * k} m/s.`,
      )
    },
    (c) => {
      const [vy, t] = [c.int(10, 40), c.int(1, 4)]
      const y = vy * t - 5 * t * t
      return c.num(
        `Um corpo é lançado do chão com v₀ᵧ = ${vy} m/s. A que altura está em t = ${t} s? (g = 10 m/s², m)`,
        y,
        `y = ${vy} × ${t} − 5 × ${t}² = ${vy * t} − ${5 * t * t} = ${dec(y)} m.`,
      )
    },
    (c) => {
      const thing = c.pick(THINGS)
      return c.ask(
        `No ponto mais alto da trajetória de ${thing} (sem ar), a aceleração é…`,
        'g, para baixo',
        ['nula', 'g, para cima', 'horizontal'],
        `A única força é o peso: a aceleração é sempre g = 10 m/s², para baixo, também no topo (a velocidade vertical é que é nula).`,
      )
    },
  ],
})
