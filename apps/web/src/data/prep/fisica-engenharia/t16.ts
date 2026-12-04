import { dec } from '../kit'
import { topic } from './topic'

// Topic 16: relative velocity, meetings and chases. Theme from OpenStax College Physics 2e (CC BY 4.0), sections 2.3,
// 2.5 and 3.5; written from scratch.

export default topic({
  id: 't16',
  intro: [
    'Problemas de encontro resolvem-se escrevendo a lei do movimento de cada corpo no mesmo referencial (a mesma origem e o mesmo sentido positivo) e igualando as posições: x_A(t) = x_B(t). O t que sai é o instante do encontro; pondo-o numa das leis, sai o lugar.',
    'Há um atalho, a velocidade relativa. Dois corpos que se aproximam em sentidos opostos fecham a distância entre eles à razão v_A + v_B; no mesmo sentido, o mais rápido ganha v_A − v_B. Assim, t = d / (v_A + v_B) para se cruzarem e t = d / (v_A − v_B) para um apanhar o outro.',
    'Se um parte do repouso a acelerar e o outro vai a velocidade constante (o polícia e o carro em excesso de velocidade), iguala-se ½ a t² = v t: além de t = 0, dá t = 2v/a, e nesse instante o polícia vai a 2v. Erro comum: somar as velocidades quando os dois vão no mesmo sentido.',
  ],
  rule: 'Mesmo referencial e x_A(t) = x_B(t) · cruzar: t = d / (v_A + v_B) · apanhar: t = d / (v_A − v_B) · do repouso a acelerar contra v constante: t = 2v / a.',
  extra: [
    {
      type: 'diagram',
      caption: 'Dois carros em sentidos opostos',
      alt: 'Uma estrada com o carro A à esquerda, a andar para a direita com velocidade vA, e o carro B à direita, a andar para a esquerda com velocidade vB. A distância entre eles é d.',
      width: 260,
      height: 120,
      shapes: [
        { kind: 'line', from: [10, 70], to: [250, 70], tone: 'faint' },
        { kind: 'rect', at: [20, 46], size: [36, 20], filled: true },
        { kind: 'text', at: [38, 56], text: 'A' },
        { kind: 'line', from: [60, 34], to: [100, 34], arrow: true },
        { kind: 'text', at: [80, 22], text: 'vA' },
        { kind: 'rect', at: [204, 46], size: [36, 20], filled: true, tone: 'alt' },
        { kind: 'text', at: [222, 56], text: 'B', tone: 'alt' },
        { kind: 'line', from: [200, 34], to: [160, 34], arrow: true, tone: 'alt' },
        { kind: 'text', at: [180, 22], text: 'vB', tone: 'alt' },
        { kind: 'line', from: [38, 92], to: [222, 92], tone: 'ink', dashed: true },
        { kind: 'text', at: [130, 106], text: 'd' },
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'd = 300 km, 60 e 90 km/h em sentidos opostos: t = 300/150 = 2 h', note: 'Somam-se.' },
        { text: 'Cruzam-se a 60 × 2 = 120 km da partida de A', note: 'Lugar do encontro.' },
        {
          text: '100 m de avanço, 8 m/s contra 6 m/s: t = 100/2 = 50 s',
          note: 'Mesmo sentido: subtraem-se.',
        },
        {
          text: 'Polícia com a = 2 m/s² atrás de um carro a 20 m/s: t = 20 s',
          note: 't = 2v/a; vai a 40 m/s.',
        },
        {
          text: 'Mesmo sentido, 8 e 6 m/s: aproximam-se a 14 m/s?',
          note: 'Erro comum: aproximam-se a 2 m/s.',
        },
      ],
    },
  ],
  points: [
    'Mesmo referencial, igualar as posições.',
    'Opostos: v_A + v_B.',
    'Mesmo sentido: v_A − v_B.',
    'Polícia: t = 2v/a.',
  ],
  quiz: [
    {
      prompt: 'Dois carros a 50 km/h e 70 km/h vão em sentidos opostos. A que velocidade se aproximam?',
      options: ['120 km/h', '20 km/h', '60 km/h'],
      answer: 0,
    },
    {
      prompt: 'Um carro a 90 km/h persegue outro a 70 km/h. A que velocidade se aproxima?',
      options: ['160 km/h', '20 km/h', '80 km/h'],
      answer: 1,
    },
    {
      prompt: 'Para achar o instante de um encontro, iguala-se…',
      options: ['as velocidades', 'as acelerações', 'as posições'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [va, vb, t] = [c.int(3, 12) * 10, c.int(3, 12) * 10, c.int(1, 4)]
      const d = (va + vb) * t
      return c.num(
        `Duas cidades estão a ${d} km. Um carro sai de cada uma, ao mesmo tempo, um em direção ao outro, a ${va} km/h e ${vb} km/h. Ao fim de quantas horas se cruzam?`,
        t,
        `Aproximam-se a ${va} + ${vb} = ${va + vb} km/h: t = ${d} ÷ ${va + vb} = ${t} h.`,
      )
    },
    (c) => {
      const [va, vb, t] = [c.int(3, 12) * 10, c.int(3, 12) * 10, c.int(1, 4)]
      const d = (va + vb) * t
      return c.num(
        `Duas cidades A e B estão a ${d} km. Um carro sai de A a ${va} km/h e outro sai de B a ${vb} km/h, ao mesmo tempo e um em direção ao outro. A que distância de A se cruzam? (km)`,
        va * t,
        `t = ${d} ÷ (${va} + ${vb}) = ${t} h; o carro de A andou ${va} × ${t} = ${va * t} km.`,
      )
    },
    (c) => {
      const [vb, gain, t] = [c.int(2, 15), c.int(1, 5), c.int(5, 40)]
      const d = gain * t
      return c.num(
        `Um ciclista a ${vb + gain} m/s persegue outro que vai ${d} m à frente, a ${vb} m/s, no mesmo sentido. Quanto tempo leva a apanhá-lo? (s)`,
        t,
        `Ganha ${vb + gain} − ${vb} = ${gain} m/s: t = ${d} ÷ ${gain} = ${t} s.`,
      )
    },
    (c) => {
      const [va, vb, same] = [c.int(4, 12) * 10, c.int(4, 12) * 10, c.int(0, 1) === 1]
      const right = same ? Math.abs(va - vb) : va + vb
      return c.ask(
        `Dois carros vão a ${va} km/h e ${vb} km/h na mesma estrada, ${same ? 'no mesmo sentido' : 'em sentidos opostos'}. Qual é a velocidade de um em relação ao outro?`,
        `${right} km/h`,
        [`${same ? va + vb : Math.abs(va - vb)} km/h`, `${Math.max(va, vb)} km/h`, `${right + 10} km/h`],
        same
          ? `No mesmo sentido subtraem-se: |${va} − ${vb}| = ${right} km/h.`
          : `Em sentidos opostos somam-se: ${va} + ${vb} = ${right} km/h.`,
      )
    },
    (c) => {
      const [va, vb, t] = [c.int(3, 12) * 10, c.int(3, 12) * 10, c.int(1, 5)]
      return c.num(
        `Dois carros partem do mesmo ponto ao mesmo tempo, em sentidos opostos, a ${va} km/h e ${vb} km/h. A que distância estão ao fim de ${t} h? (km)`,
        (va + vb) * t,
        `Afastam-se a ${va + vb} km/h: ${va + vb} × ${t} = ${(va + vb) * t} km.`,
      )
    },
    (c) => {
      const [a, k] = [c.pick([1, 2, 4, 5] as const), c.int(2, 8)]
      const v = (a * k * 5) / 2
      const t = (2 * v) / a
      return c.num(
        `Um carro passa a ${dec(v)} m/s, constantes, por um polícia parado. No mesmo instante o polícia arranca com aceleração de ${a} m/s². Ao fim de quanto tempo o apanha? (s)`,
        t,
        `½ × ${a} × t² = ${dec(v)} t ⇔ t = 2 × ${dec(v)} / ${a} = ${dec(t)} s.`,
        1e-9,
      )
    },
    (c) => {
      const [a, k] = [c.pick([1, 2, 4, 5] as const), c.int(2, 8)]
      const v = (a * k * 5) / 2
      return c.num(
        `Um carro passa a ${dec(v)} m/s, constantes, por um polícia parado, que arranca nesse instante com aceleração de ${a} m/s². A que velocidade vai o polícia quando o apanha? (m/s)`,
        2 * v,
        `Apanha-o em t = 2v/a = ${dec((2 * v) / a)} s, a ${a} × ${dec((2 * v) / a)} = ${dec(2 * v)} m/s (o dobro da do carro).`,
        1e-9,
      )
    },
    (c) => {
      const [train, walk, along] = [c.int(5, 25), c.int(1, 2), c.int(0, 1) === 1]
      return c.num(
        `Um comboio segue a ${train} m/s e um passageiro anda dentro dele a ${walk} m/s, ${along ? 'para a frente' : 'para trás'}. Qual é a velocidade do passageiro em relação à linha? (m/s)`,
        along ? train + walk : train - walk,
        along
          ? `No mesmo sentido somam-se: ${train} + ${walk} = ${train + walk} m/s.`
          : `Em sentido oposto subtraem-se: ${train} − ${walk} = ${train - walk} m/s.`,
      )
    },
    (c) => {
      const [m, j, delay] = [c.int(2, 4), c.int(2, 6) * 10, c.int(1, 2)]
      const [va, vb, t] = [(m - 1) * j, m * j, m * delay]
      return c.num(
        `Um camião sai de Luanda a ${va} km/h. ${delay} h depois, um carro sai do mesmo sítio, pela mesma estrada, a ${vb} km/h. Quanto tempo depois da partida do camião o carro o apanha? (h)`,
        t,
        `${va} t = ${vb} (t − ${delay}) ⇔ ${vb - va} t = ${vb * delay} ⇔ t = ${t} h.`,
      )
    },
  ],
})
