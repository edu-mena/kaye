import { dec, factor } from '../kit'
import { topic } from './topic'

// Topic 12: the equations of uniformly accelerated motion (position and Torricelli). Theme from OpenStax College
// Physics 2e (CC BY 4.0), section 2.5; written from scratch.

/** Accelerations that make v² / 2a a finite decimal. */
const NEAT = [1, 2, 4, 5] as const

export default topic({
  id: 't12',
  intro: [
    'Com aceleração constante a posição segue x = x₀ + v₀ t + ½ a t². O termo ½ a t² é o que a aceleração acrescenta ao que o corpo andaria a velocidade constante. Partindo do repouso e da origem fica só x = ½ a t²: em tempos 1, 2, 3, as distâncias crescem como 1, 4, 9.',
    'Quando não se sabe (nem se quer) o tempo, usa-se a equação de Torricelli: v² = v₀² + 2 a Δx. Dela sai a distância de travagem até parar, Δx = v₀² / (2|a|): ao dobro da velocidade, o carro precisa do quádruplo da distância para parar.',
    'Há ainda uma forma útil, com a velocidade média: no MRUV, vₘ = (v₀ + v)/2, logo Δx = (v₀ + v)/2 × t. Erro comum: usar x = v t com aceleração; essa lei é só do MRU.',
  ],
  rule: 'x = x₀ + v₀ t + ½ a t² · v² = v₀² + 2 a Δx · travagem: Δx = v₀² / (2|a|) · Δx = (v₀ + v)/2 × t.',
  extra: [
    {
      type: 'table',
      caption: 'Do repouso com a = 2 m/s²: x = t²',
      head: ['t (s)', '1', '2', '3', '4'],
      rows: [
        ['x (m)', '1', '4', '9', '16'],
        ['v (m/s)', '2', '4', '6', '8'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'Do repouso, a = 4 m/s², t = 3 s: Δx = ½ × 4 × 9 = 18 m', note: '½ a t².' },
        { text: 'v₀ = 5 m/s, a = 2 m/s², t = 4 s: Δx = 20 + 16 = 36 m', note: 'v₀ t + ½ a t².' },
        { text: 'v₀ = 20 m/s, a = −5 m/s²: trava em 400/10 = 40 m', note: 'Torricelli.' },
        { text: 'De 4 m/s a 10 m/s em 6 s: Δx = 7 × 6 = 42 m', note: 'Velocidade média.' },
        { text: 'v₀ = 5, a = 2, t = 4: Δx = 5 × 4 = 20 m?', note: 'Erro comum: falta o ½ a t².' },
      ],
    },
  ],
  points: [
    'x = x₀ + v₀ t + ½ a t².',
    'Sem tempo: v² = v₀² + 2 a Δx.',
    'Travagem: v₀² / 2|a|.',
    'Dobro da velocidade, quádruplo da travagem.',
  ],
  quiz: [
    {
      prompt: 'Do repouso com a = 2 m/s², quanto anda em 5 s?',
      options: ['25 m', '10 m', '50 m'],
      answer: 0,
    },
    {
      prompt: 'Se a velocidade inicial duplicar, a distância de travagem (mesma aceleração)…',
      options: ['duplica', 'quadruplica', 'fica igual'],
      answer: 1,
    },
    {
      prompt: 'Que equação liga v, v₀, a e Δx sem o tempo?',
      options: ['x = x₀ + v t', 'v = v₀ + a t', 'v² = v₀² + 2 a Δx'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [a, t] = [c.int(1, 8), c.int(1, 10)]
      return c.num(
        `Um carro parte do repouso com aceleração de ${a} m/s². Que distância percorre em ${t} s? (m)`,
        (a * t * t) / 2,
        `Δx = ½ × ${a} × ${t}² = ${dec((a * t * t) / 2)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [v0, a, t] = [c.int(1, 20), c.int(1, 6), c.int(1, 8)]
      const dx = v0 * t + (a * t * t) / 2
      return c.num(
        `Um corpo tem v₀ = ${v0} m/s e acelera a ${a} m/s². Quanto anda em ${t} s? (m)`,
        dx,
        `Δx = ${v0} × ${t} + ½ × ${a} × ${t}² = ${v0 * t} + ${dec((a * t * t) / 2)} = ${dec(dx)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [v0, gain, a] = [c.int(0, 15), c.int(1, 15), c.pick(NEAT)]
      const v = v0 + gain
      const dx = (v * v - v0 * v0) / (2 * a)
      return c.num(
        `Um corpo com v₀ = ${v0} m/s acelera a ${a} m/s² ao longo de ${dec(dx)} m. Com que velocidade fica? (m/s)`,
        v,
        `v² = ${v0}² + 2 × ${a} × ${dec(dx)} = ${v * v}, logo v = ${v} m/s.`,
      )
    },
    (c) => {
      const [v0, a] = [c.int(5, 30), c.pick(NEAT)]
      const dx = (v0 * v0) / (2 * a)
      return c.num(
        `Um carro a ${v0} m/s trava com aceleração de módulo ${a} m/s². Que distância precisa para parar? (m)`,
        dx,
        `0 = ${v0}² − 2 × ${a} × Δx ⇔ Δx = ${v0 * v0} ÷ ${2 * a} = ${dec(dx)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [v0, v, t] = [c.int(0, 20), c.int(0, 30), c.int(2, 10)]
      const dx = ((v0 + v) / 2) * t
      return c.num(
        `Com aceleração constante, a velocidade de um corpo passa de ${v0} m/s para ${v} m/s em ${t} s. Quanto andou? (m)`,
        dx,
        `vₘ = (${v0} + ${v}) / 2 = ${dec((v0 + v) / 2)} m/s; Δx = ${dec((v0 + v) / 2)} × ${t} = ${dec(dx)} m.`,
        1e-9,
      )
    },
    (c) => {
      const [a, t] = [c.pick([2, 4, 6, 8, 10] as const), c.int(1, 10)]
      const dx = (a * t * t) / 2
      return c.num(
        `Partindo do repouso com a = ${a} m/s², quanto tempo leva um corpo a percorrer ${dx} m? (s)`,
        t,
        `${dx} = ½ × ${a} × t² ⇔ t² = ${t * t} ⇔ t = ${t} s.`,
      )
    },
    (c) => {
      const [x0, v0, a, t] = [c.int(-20, 20), c.int(-10, 10), c.pick([-4, -2, 2, 4] as const), c.int(1, 6)]
      const x = x0 + v0 * t + (a * t * t) / 2
      return c.num(
        `Um corpo move-se com x₀ = ${dec(x0)} m, v₀ = ${dec(v0)} m/s e a = ${dec(a)} m/s². Onde está em t = ${t} s? (m)`,
        x,
        `x = ${dec(x0)} + ${factor(v0)} × ${t} + ½ × ${factor(a)} × ${t}² = ${dec(x)} m.`,
      )
    },
    (c) => {
      const k = c.int(2, 4)
      const word = ['duplica', 'triplica', 'quadruplica'][k - 2]
      return c.ask(
        `A velocidade de um carro ${word}. Com a mesma travagem, a distância para parar fica multiplicada por…`,
        String(k * k),
        [String(k), String(2 * k + 1), String(k * k * k)],
        `Δx = v₀² / (2|a|): a velocidade ${k} vezes maior dá ${k}² = ${k * k} vezes a distância.`,
      )
    },
    (c) => {
      const n = c.int(2, 8)
      const v0 = 5 * n
      return c.num(
        `Um carro a ${18 * n} km/h trava com aceleração de módulo 5 m/s². Que distância precisa para parar? (m)`,
        (v0 * v0) / 10,
        `${18 * n} km/h = ${v0} m/s; Δx = ${v0}² ÷ (2 × 5) = ${dec((v0 * v0) / 10)} m.`,
        1e-9,
      )
    },
  ],
})
