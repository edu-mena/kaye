import { dec, thousands } from '../kit'
import { tenth } from './measures'
import { topic } from './topic'

// Topic 37: energy with friction: the mechanical energy dissipated as heat. Theme from OpenStax College Physics 2e
// (CC BY 4.0), sections 7.5 and 7.6; written from scratch.

const FORMS = [
  'energia térmica (as superfícies aquecem)',
  'energia potencial gravítica',
  'massa',
  'energia elástica',
]

export default topic({
  id: 't37',
  intro: [
    'Com atrito ou resistência do ar, a energia mecânica não se conserva: parte passa a energia térmica (as superfícies aquecem) e a som. A energia total conserva-se sempre; a mecânica é que diminui.',
    'A energia dissipada é igual ao módulo do trabalho do atrito: E_dissipada = f d. O balanço fica E_m inicial − f d = E_m final, ou seja, ½ m v₁² + m g h₁ = ½ m v₂² + m g h₂ + f d.',
    'Para saber quanto se perdeu, compara-se: E_dissipada = E_m inicial − E_m final; e a força de atrito média tira-se de f = E_dissipada / d. Erro comum: dizer que a energia "desapareceu"; passou a energia térmica.',
  ],
  rule: 'E_m final = E_m inicial − f d · E_dissipada = f d = E_m inicial − E_m final · f média = E_dissipada / d · a energia total conserva-se (vira energia térmica).',
  extra: [
    {
      type: 'table',
      caption: 'Uma criança de 30 kg num escorrega de 5 m de altura',
      head: ['', 'No cimo', 'Cá em baixo'],
      rows: [
        ['E_p (J)', '1500', '0'],
        ['E_c (J)', '0', '960 (8 m/s)'],
        ['Dissipada (J)', '0', '540'],
      ],
    },
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 'A criança chega a 8 m/s: E_c = ½ × 30 × 64 = 960 J', note: 'Menos do que 1500 J.' },
        { text: 'Dissipou 1500 − 960 = 540 J', note: 'Virou energia térmica.' },
        { text: 'Se o escorrega tem 9 m de comprido: f = 540 ÷ 9 = 60 N', note: 'f = E / d.' },
        { text: 'Caixote de 10 kg a 6 m/s para com f = 30 N em 6 m', note: '180 J = 30 × 6.' },
        { text: 'A energia desapareceu?', note: 'Erro comum: passou a energia térmica.' },
      ],
    },
  ],
  points: [
    'Com atrito, E_m diminui.',
    'E_dissipada = f d.',
    '= E_m inicial − E_m final.',
    'A total conserva-se.',
  ],
  quiz: [
    {
      prompt: 'Um corpo tem 500 J de energia mecânica no início e 350 J no fim. Quanto se dissipou?',
      options: ['150 J', '850 J', '350 J'],
      answer: 0,
    },
    {
      prompt: 'A energia dissipada pelo atrito passa sobretudo a…',
      options: ['energia potencial', 'energia térmica', 'massa'],
      answer: 1,
    },
    {
      prompt: 'Um atrito de 20 N ao longo de 5 m dissipa…',
      options: ['4 J', '25 J', '100 J'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [start, lost] = [c.int(20, 90) * 10, c.int(1, 19) * 10]
      return c.num(
        `Um corpo tem ${start} J de energia mecânica no início e ${start - lost} J no fim. Quanta energia foi dissipada? (J)`,
        lost,
        `E_dissipada = ${start} − ${start - lost} = ${lost} J.`,
      )
    },
    (c) => {
      const [f, d] = [c.int(5, 80), c.int(2, 40)]
      return c.num(
        `Um trenó é arrastado ${d} m na areia, com um atrito de ${f} N. Quanta energia é dissipada? (J)`,
        f * d,
        `E_dissipada = f d = ${f} × ${d} = ${f * d} J.`,
      )
    },
    (c) => {
      const [m, h] = [c.int(20, 60), c.int(2, 10)]
      const v = c.int(1, Math.ceil(Math.sqrt(20 * h)) - 1)
      const lost = 10 * m * h - (m * v * v) / 2
      return c.num(
        `Uma criança de ${m} kg desce do repouso um escorrega com ${h} m de altura e chega lá abaixo a ${v} m/s. Quanta energia foi dissipada? (g = 10 m/s², J)`,
        lost,
        `Início: E_p = ${10 * m * h} J; fim: E_c = ½ × ${m} × ${v * v} = ${dec((m * v * v) / 2)} J; dissipada = ${dec(lost)} J.`,
        1e-9,
      )
    },
    (c) => {
      const [m, h, length] = [c.int(20, 60), c.int(2, 8), c.int(9, 20)]
      const v = c.int(1, Math.ceil(Math.sqrt(20 * h)) - 1)
      const lost = 10 * m * h - (m * v * v) / 2
      const answer = tenth(lost / length)
      return c.num(
        `Um rapaz de ${m} kg desce do repouso uma rampa com ${length} m de comprimento e ${h} m de altura, e chega a ${v} m/s. Qual é a força de atrito média? (g = 10 m/s², N, arredonda às décimas)`,
        answer,
        `Dissipou ${10 * m * h} − ${dec((m * v * v) / 2)} = ${dec(lost)} J; f = ${dec(lost)} ÷ ${length} ≈ ${dec(answer)} N.`,
        0.051,
      )
    },
    (c) => {
      const [m, v2, gain, f] = [c.int(2, 10), c.int(1, 8), c.int(1, 6), c.pick([5, 10, 20] as const)]
      const v1 = v2 + gain
      const d = (m * (v1 * v1 - v2 * v2)) / (2 * f)
      return c.num(
        `Um caixote de ${m} kg desliza a ${v1} m/s num chão horizontal e o atrito, de ${f} N, trava-o ao longo de ${dec(d)} m. Com que velocidade fica? (m/s)`,
        v2,
        `½ × ${m} × ${v1 * v1} − ${f} × ${dec(d)} = ${dec((m * v1 * v1) / 2)} − ${dec(f * d)} = ${dec((m * v2 * v2) / 2)} J = ½ × ${m} × v² ⇔ v = ${v2} m/s.`,
        1e-9,
      )
    },
    (c) => {
      const what = c.pick([
        'as travagens de um carro',
        'um caixote a deslizar no chão',
        'as mãos esfregadas uma na outra',
      ])
      return c.ask(
        `Em ${what}, a energia mecânica perdida pelo atrito passa sobretudo a…`,
        FORMS[0],
        FORMS.slice(1),
        'O atrito aquece as superfícies: a energia mecânica passa a energia térmica (e um pouco a som).',
      )
    },
    (c) => {
      const [top, kept] = [c.int(1, 4) * 50, c.pick([40, 50, 60, 75, 80] as const)]
      const bounce = (top * kept) / 100
      return c.num(
        `Uma bola é largada de ${top} cm e, depois de bater no chão, sobe só até ${dec(bounce)} cm. Que percentagem da energia mecânica se perdeu? (%)`,
        100 - kept,
        `A energia é proporcional à altura (no topo, só E_p): ficou ${dec(bounce)} ÷ ${top} = ${kept}%; perdeu-se ${100 - kept}%.`,
        1e-9,
      )
    },
    (c) => {
      const [m, v] = [c.int(8, 15) * 100, c.pick([10, 15, 20, 25, 30] as const)]
      return c.num(
        `Um carro de ${m} kg a ${v} m/s trava até parar. Quanta energia passa a energia térmica nos travões e nos pneus? (kJ)`,
        (m * v * v) / 2000,
        `Toda a energia cinética: ½ × ${m} × ${v * v} = ${thousands((m * v * v) / 2)} J = ${dec((m * v * v) / 2000)} kJ.`,
        1e-9,
      )
    },
    (c) => {
      const [m, h] = [c.int(60, 100), c.int(5, 40) * 10]
      return c.num(
        `Um paraquedista de ${m} kg (com o equipamento) desce ${h} m sempre à mesma velocidade. Quanta energia dissipa a resistência do ar nesse percurso? (g = 10 m/s², kJ)`,
        (10 * m * h) / 1000,
        `A E_c não muda; toda a E_p perdida é dissipada: ${m} × 10 × ${h} = ${thousands(10 * m * h)} J = ${dec((10 * m * h) / 1000)} kJ.`,
        1e-9,
      )
    },
  ],
})
