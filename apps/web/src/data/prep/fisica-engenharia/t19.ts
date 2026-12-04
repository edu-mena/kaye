import { dec } from '../kit'
import { projectileDiagram } from '../figures'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 19: the horizontal launch (g = 10 m/s²). Theme from OpenStax College Physics 2e (CC BY 4.0), section 3.4;
// written from scratch.

export default topic({
  id: 't19',
  intro: [
    'Um corpo lançado na horizontal, de uma altura h, com velocidade v₀, faz dois movimentos ao mesmo tempo: na horizontal, um MRU com v₀ (sem ar, nada o trava); na vertical, uma queda livre que parte do repouso. Por isso cai no mesmo tempo que uma pedra largada da mesma altura.',
    'Com x para a frente e y a medir a queda: x = v₀ t e y = 5t². O tempo de queda é t = √(2h/g) e o alcance, a distância horizontal até onde cai, é A = v₀ t. Ao chegar ao chão, vₓ = v₀ e v_y = g t, e o módulo da velocidade é √(v₀² + v_y²).',
    'A trajetória é um arco de parábola. Erro comum: achar que uma bala disparada na horizontal demora mais a cair do que uma largada da mesma altura; caem ao mesmo tempo, e a velocidade horizontal só muda o sítio onde cai.',
  ],
  rule: 'Horizontal: x = v₀ t (MRU) · vertical: y = 5t², v_y = g t (queda livre) · t = √(2h/g), não depende de v₀ · alcance A = v₀ t · |v| = √(v₀² + v_y²).',
  extra: [
    projectileDiagram(
      'Um lançamento horizontal de 45 m de altura a 10 m/s',
      'Uma bola lançada na horizontal com velocidade v0 do alto de uma altura h descreve um arco de parábola até ao chão. A distância horizontal até onde cai é o alcance: 30 m, ao fim de 3 s.',
      { height: 45, vx: 10, vy: 0 },
    ),
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'h = 45 m: 45 = 5t², t = 3 s', note: 'Como se fosse largada.' },
        { text: 'v₀ = 10 m/s: alcance 10 × 3 = 30 m', note: 'O desenho acima.' },
        { text: 'Ao chegar: vₓ = 10 m/s e v_y = 10 × 3 = 30 m/s', note: 'v_y = g t.' },
        { text: 'v₀ = 15 m/s, t = 2 s: |v| = √(225 + 400) = 25 m/s', note: 'Pitágoras.' },
        { text: 'Mais rápida, cai mais tarde?', note: 'Erro comum: o tempo de queda só depende da altura.' },
      ],
    },
  ],
  points: ['x = v₀ t.', 'y = 5t².', 't = √(2h/g), não depende de v₀.', 'A = v₀ t.'],
  quiz: [
    {
      prompt:
        'Uma bola sai a 10 m/s, na horizontal, de 20 m de altura. Quanto tempo leva a cair? (g = 10 m/s²)',
      options: ['2 s', '4 s', '1 s'],
      answer: 0,
    },
    {
      prompt: 'Duas bolas saem da mesma mesa, na horizontal, a 1 m/s e a 3 m/s. Qual chega primeiro ao chão?',
      options: ['a mais rápida', 'chegam ao mesmo tempo', 'a mais lenta'],
      answer: 1,
    },
    {
      prompt: 'No lançamento horizontal (sem ar), a componente horizontal da velocidade…',
      options: ['aumenta', 'diminui', 'mantém-se'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [t, v0] = [c.int(1, 6), c.int(2, 20)]
      return c.num(
        `Uma bola é lançada na horizontal a ${v0} m/s do alto de um prédio com ${5 * t * t} m. Quanto tempo leva a chegar ao chão? (g = 10 m/s², s)`,
        t,
        `Na vertical é uma queda livre: ${5 * t * t} = 5t² ⇔ t = ${t} s (o v₀ não conta).`,
      )
    },
    (c) => {
      const [t, v0] = [c.int(1, 6), c.int(2, 20)]
      return c.num(
        `Uma pedra é atirada na horizontal a ${v0} m/s de uma falésia com ${5 * t * t} m de altura. A que distância da base da falésia cai? (g = 10 m/s², m)`,
        v0 * t,
        `t = √(2 × ${5 * t * t} / 10) = ${t} s; A = ${v0} × ${t} = ${v0 * t} m.`,
      )
    },
    (c) => {
      const [t, v0] = [c.int(1, 6), c.int(2, 20)]
      return c.num(
        `Um objeto sai a ${v0} m/s, na horizontal, de ${5 * t * t} m de altura. Qual é a componente vertical da velocidade quando chega ao chão? (g = 10 m/s², m/s)`,
        10 * t,
        `t = ${t} s; v_y = g t = 10 × ${t} = ${10 * t} m/s.`,
      )
    },
    (c) => {
      const k = c.int(1, 3)
      const [t, v0] = [2 * k, 15 * k]
      return c.num(
        `Uma bola sai a ${v0} m/s, na horizontal, de ${5 * t * t} m de altura. Com que velocidade (módulo) chega ao chão? (g = 10 m/s², m/s)`,
        25 * k,
        `t = ${t} s, v_y = ${10 * t} m/s; |v| = √(${v0}² + ${10 * t}²) = √${625 * k * k} = ${25 * k} m/s.`,
      )
    },
    (c) => {
      const [t, v0] = [c.int(1, 5), c.int(2, 20)]
      return c.num(
        `De uma mesa com ${5 * t * t} m de altura, com que velocidade horizontal tem de sair uma bola para cair a ${v0 * t} m da mesa? (g = 10 m/s², m/s)`,
        v0,
        `Cai em t = ${t} s: v₀ = ${v0 * t} ÷ ${t} = ${v0} m/s.`,
      )
    },
    (c) => {
      const [slow, fast] = [c.int(1, 5), c.int(6, 15)]
      return c.ask(
        `Do mesmo terraço saem duas bolas na horizontal, uma a ${slow} m/s e outra a ${fast} m/s. Qual chega primeiro ao chão? (sem ar)`,
        'chegam ao mesmo tempo',
        [`a de ${fast} m/s`, `a de ${slow} m/s`, 'depende da massa'],
        'O tempo de queda é t = √(2h/g): só depende da altura. A mais rápida apenas cai mais longe.',
      )
    },
    (c) => {
      const [t, v0] = [c.int(1, 6), c.int(2, 20)]
      return c.num(
        `Uma bola rola de uma mesa a ${v0} m/s e cai no chão a ${v0 * t} m da mesa. Qual é a altura da mesa? (g = 10 m/s², m)`,
        5 * t * t,
        `t = ${v0 * t} ÷ ${v0} = ${t} s; h = 5 × ${t}² = ${5 * t * t} m.`,
      )
    },
    (c) => {
      const [v0, t] = [c.pick([5, 10, 20] as const), c.pick([0.5, 1, 1.5, 2] as const)]
      const drop = 5 * t * t
      return c.num(
        `Um avião voa na horizontal a ${v0} m/s e larga um pacote. Quantos metros desceu o pacote quando já avançou ${dec(v0 * t)} m na horizontal? (g = 10 m/s², arredonda às décimas)`,
        tenth(drop),
        `t = ${dec(v0 * t)} ÷ ${v0} = ${dec(t)} s; y = 5 × ${dec(t)}² = ${dec(drop)} m.`,
        0.051,
      )
    },
    (c) => {
      const [t, v0] = [c.int(1, 5), c.int(2, 20)]
      return c.ask(
        `Uma bola sai a ${v0} m/s, na horizontal, de ${5 * t * t} m de altura. Com que componente horizontal da velocidade chega ao chão?`,
        `${v0} m/s`,
        [`${10 * t} m/s`, `${v0 + 10 * t} m/s`, '0 m/s'],
        `Na horizontal é um MRU: vₓ = v₀ = ${v0} m/s do princípio ao fim.`,
      )
    },
  ],
})
