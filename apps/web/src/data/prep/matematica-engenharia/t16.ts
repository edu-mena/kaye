import { dec, thousands } from '../kit'
import { topic } from './topic'

// Topic 16: solving a formula for one of its letters. Theme from College Algebra 2e (CC BY 4.0), section 2.3; written
// from scratch.

/** Formulas of the form y = p + q·z, to solve for z: [y, p, q, z]. */
const LINEAR = [
  ['v', 'v₀', 'a', 't'],
  ['L', 'L₀', 'k', 'T'],
  ['y', 'b', 'm', 'x'],
  ['C', 'F', 'c', 'n'],
] as const

export default topic({
  id: 't16',
  intro: [
    'As fórmulas da Física e da Engenharia são equações com várias letras: v = d/t, F = m × a, U = R × I. Muitas vezes conhece-se o resultado e falta uma das letras de dentro. Isolar essa letra é resolver a equação em ordem a ela, com as mesmas regras de sempre: o que se faz a um membro faz-se ao outro.',
    'Faz-se ao contrário da ordem das operações: primeiro desfaz-se o que soma ou subtrai, depois o que multiplica ou divide. Em v = v₀ + a·t, para isolar t: v − v₀ = a·t, logo t = (v − v₀)/a.',
    'Duas boas práticas: isola a letra antes de pôr os números (a fórmula serve para todos os casos) e confirma as unidades no fim. Se a resposta para um tempo der em metros, alguma coisa ficou trocada.',
  ],
  rule: 'Desfaz por ordem inversa: primeiro + e −, depois × e ÷ · em a = b × c, b = a/c · em a = b/c, b = a × c e c = b/a · confirma as unidades.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        {
          text: 'v = d/t ⇔ t = d/v: 150 km a 60 km/h → 2,5 h',
          note: 'Multiplicar por t, depois dividir por v.',
        },
        { text: 'U = R × I ⇔ R = U/I: 12 V e 3 A → 4 Ω', note: 'Divide-se pelo fator que sobra.' },
        { text: 'F = 1,8C + 32 ⇔ C = (F − 32)/1,8: 77 °F → 25 °C', note: 'Primeiro o −32, depois o ÷1,8.' },
        { text: 'P = 2(c + l) ⇔ l = P/2 − c', note: 'Divide por 2 antes de tirar c.' },
        { text: 'v = v₀ + a·t ⇔ t = v/a − v₀?', note: 'Erro comum: dividir antes de tirar o v₀.' },
      ],
    },
  ],
  points: [
    'Isolar uma letra é resolver a equação em ordem a ela.',
    'Primeiro + e −, depois × e ÷.',
    'Isola antes de pôr os números.',
    'Confirma as unidades do resultado.',
  ],
  quiz: [
    { prompt: 'Em d = v × t, t é igual a…', options: ['v/d', 'd × v', 'd/v'], answer: 2 },
    { prompt: 'Em P = 2(c + l), l é igual a…', options: ['P/2 − c', 'P − 2c', '(P − c)/2'], answer: 0 },
    {
      prompt: 'Em F = m × a, com F = 20 N e m = 4 kg, a vale…',
      options: ['5 m/s²', '80 m/s²', '16 m/s²'],
      answer: 0,
    },
  ],
  exercises: [
    (c) => {
      const [v, t] = [10 * c.int(4, 12), c.int(1, 6)]
      return c.num(
        `Um camião anda a ${v} km/h. Quantas horas leva a fazer ${v * t} km? (v = d/t)`,
        t,
        `t = d/v = ${v * t} ÷ ${v} = ${t} h.`,
      )
    },
    (c) => {
      const [m, a] = [c.int(2, 50), c.int(1, 10)]
      return c.num(
        `Uma força de ${m * a} N atua num corpo de ${m} kg. Qual é a aceleração, em m/s²? (F = m × a)`,
        a,
        `a = F/m = ${m * a} ÷ ${m} = ${a} m/s².`,
      )
    },
    (c) => {
      const [u, i] = [c.pick([12, 24, 220, 230] as const), c.int(1, 10)]
      return c.num(
        `Um aparelho de ${u * i} W liga-se a ${u} V. Que corrente passa, em A? (P = U × I)`,
        i,
        `I = P/U = ${u * i} ÷ ${u} = ${i} A.`,
      )
    },
    (c) => {
      const [r, i] = [c.int(2, 100), c.pick([0.5, 1, 2, 4] as const)]
      return c.num(
        `Numa resistência, a tensão é ${dec(r * i)} V e a corrente ${dec(i)} A. Qual é a resistência, em Ω? (U = R × I)`,
        r,
        `R = U/I = ${dec(r * i)} ÷ ${dec(i)} = ${r} Ω.`,
        0.01,
      )
    },
    (c) => {
      const big = c.int(6, 20)
      const [small, h] = [c.int(2, big - 1), 2 * c.int(1, 6)]
      return c.num(
        `Um trapézio tem bases ${big} m e ${small} m e área ${((big + small) * h) / 2} m². Qual é a altura? (A = (B + b) × h / 2)`,
        h,
        `h = 2A/(B + b) = ${(big + small) * h} ÷ ${big + small} = ${h} m.`,
      )
    },
    (c) => {
      const celsius = 5 * c.int(-4, 8)
      const fahrenheit = (9 * celsius) / 5 + 32
      return c.num(
        `Um termómetro marca ${dec(fahrenheit)} °F. Quantos °C são? (F = 1,8C + 32)`,
        celsius,
        `C = (F − 32)/1,8 = ${dec(fahrenheit - 32)} ÷ 1,8 = ${dec(celsius)} °C.`,
      )
    },
    (c) => {
      const [length, width] = [c.int(5, 40), c.int(2, 30)]
      return c.num(
        `Um terreno retangular tem ${2 * (length + width)} m de perímetro e ${length} m de comprimento. Qual é a largura? (P = 2(c + l))`,
        width,
        `l = P/2 − c = ${length + width} − ${length} = ${width} m.`,
      )
    },
    (c) => {
      const [capital, rate, years] = [10_000 * c.int(1, 50), c.int(2, 20), c.int(1, 5)]
      const interest = (capital * rate * years) / 100
      return c.num(
        `Um empréstimo de ${thousands(capital)} Kz rendeu ${thousands(interest)} Kz de juros simples em ${years} ano${years > 1 ? 's' : ''}. Qual é a taxa anual, em %? (J = C × i × t)`,
        rate,
        `i = J/(C × t) = ${thousands(interest)} ÷ ${thousands(capital * years)} = ${dec(rate / 100)} = ${rate}%.`,
      )
    },
    (c) => {
      const [y, p, q, z] = c.pick(LINEAR)
      return c.ask(
        `Em ${y} = ${p} + ${q}·${z}, isolando ${z} fica…`,
        `${z} = (${y} − ${p})/${q}`,
        [`${z} = ${y}/${q} − ${p}`, `${z} = (${y} + ${p})/${q}`, `${z} = ${q}(${y} − ${p})`],
        `Primeiro tira ${p}: ${y} − ${p} = ${q}·${z}; depois divide por ${q}.`,
      )
    },
    (c) => {
      const [r, h] = [c.int(1, 5), c.int(2, 10)]
      const volume = 3.14 * r * r * h
      return c.num(
        `Um depósito cilíndrico tem raio ${r} m e volume ${dec(volume)} m³. Qual é a altura? (V = π × r² × h, com π ≈ 3,14)`,
        h,
        `h = V/(π × r²) = ${dec(volume)} ÷ (3,14 × ${r * r}) = ${h} m.`,
        0.01,
      )
    },
  ],
})
