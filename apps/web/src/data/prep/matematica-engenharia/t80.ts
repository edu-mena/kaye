import { dec, derive, evaluate, poly, thousands } from '../kit'
import { topic } from './topic'

// Topic 80: applications of derivatives (motion and optimisation). Written from scratch by Kayé.

export default topic({
  id: 't80',
  intro: [
    'Se s(t) é a posição de um corpo no instante t, a velocidade é v(t) = s′(t) e a aceleração é a(t) = v′(t) = s″(t). Um objeto lançado na vertical com velocidade v₀ (e g ≈ 10 m/s²) tem altura h(t) = v₀t − 5t²: sobe enquanto h′(t) > 0 e atinge a altura máxima quando h′(t) = 0.',
    'Otimizar é encontrar o melhor valor: a maior área, o menor custo, o maior lucro. O método é sempre o mesmo: escrever a grandeza a otimizar em função de uma só variável (usando a condição dada), derivar, igualar a zero e confirmar que é um máximo ou mínimo.',
    'Resultados que aparecem muito: com perímetro fixo, o retângulo de maior área é o quadrado; uma cerca de comprimento L junto a um rio (só três lados) dá área máxima L²/8; de uma folha quadrada de lado L, a caixa sem tampa de maior volume corta quadrados de lado L/6.',
  ],
  rule: 'v = s′, a = v′ = s″ · altura máxima: h′(t) = 0 · otimizar: escrever em função de uma variável, derivar, igualar a 0, confirmar · perímetro fixo: quadrado.',
  extra: [
    {
      type: 'examples',
      title: 'Exemplos resolvidos',
      items: [
        { text: 's(t) = 2t² + 3t: v(4) = 4 × 4 + 3 = 19 m/s', note: 'v(t) = 4t + 3.' },
        {
          text: 'h(t) = 20t − 5t²: h′ = 0 em t = 2 s, altura máxima 20 m',
          note: 'Sobe até a velocidade ser 0.',
        },
        { text: 'Perímetro 40 m: lados x e 20 − x, área máxima em x = 10, 100 m²', note: 'É um quadrado.' },
        { text: 'Custo C(q) = q² − 40q + 500: mínimo em q = 20', note: 'C′(q) = 2q − 40.' },
        {
          text: 'h′(t) = 0 dá a altura máxima',
          note: 'Erro comum: dá o instante; a altura é h nesse instante.',
        },
      ],
    },
  ],
  points: [
    'Velocidade s′, aceleração s″.',
    'Altura máxima: h′ = 0, depois calcula h.',
    'Otimizar: uma variável, derivar, igualar a 0.',
    'Confirma que é máximo ou mínimo.',
  ],
  quiz: [
    {
      prompt: 'Se s(t) é a posição, a velocidade é…',
      options: ['s′(t)', 's″(t)', 's(t)/t'],
      answer: 0,
    },
    {
      prompt: 'Com perímetro fixo, que retângulo tem a maior área?',
      options: ['O mais comprido', 'O quadrado', 'Todos têm a mesma'],
      answer: 1,
    },
    {
      prompt: 'h(t) = 30t − 5t². Em que instante atinge a altura máxima?',
      options: ['6 s', '30 s', '3 s'],
      answer: 2,
    },
  ],
  exercises: [
    (c) => {
      const [coefs, t0] = [[c.int(1, 5), c.int(-6, 9), c.int(0, 20)], c.int(1, 10)]
      return c.num(
        `Um corpo tem posição s(t) = ${poly(coefs, 't')} metros. Qual é a velocidade em t = ${t0} s? (m/s)`,
        evaluate(derive(coefs), t0),
        `v(t) = s′(t) = ${poly(derive(coefs), 't')}; v(${t0}) = ${dec(evaluate(derive(coefs), t0))} m/s.`,
      )
    },
    (c) => {
      const [coefs, t0] = [[1, c.int(-6, 6), c.int(-9, 9), c.int(0, 9)], c.int(0, 6)]
      const acceleration = derive(derive(coefs))
      return c.num(
        `Um corpo tem posição s(t) = ${poly(coefs, 't')} metros. Qual é a aceleração em t = ${t0} s? (m/s²)`,
        evaluate(acceleration, t0),
        `a(t) = s″(t) = ${poly(acceleration, 't')}; a(${t0}) = ${dec(evaluate(acceleration, t0))} m/s².`,
      )
    },
    (c) => {
      const v0 = c.int(5, 40)
      return c.num(
        `Uma bola é lançada na vertical com h(t) = ${v0}t − 5t² metros. Em que instante atinge a altura máxima? (s, decimal)`,
        v0 / 10,
        `h′(t) = ${v0} − 10t = 0 ⇔ t = ${dec(v0 / 10)} s.`,
        0.001,
      )
    },
    (c) => {
      const v0 = 2 * c.int(3, 20)
      return c.num(
        `Uma bola é lançada na vertical com h(t) = ${v0}t − 5t² metros. Qual é a altura máxima? (m, decimal)`,
        (v0 * v0) / 20,
        `t = ${dec(v0 / 10)} s; h(${dec(v0 / 10)}) = ${dec(v0 * (v0 / 10))} − 5 × ${dec((v0 / 10) ** 2)} = ${dec((v0 * v0) / 20)} m.`,
        0.001,
      )
    },
    (c) => {
      const perimeter = 4 * c.int(5, 50)
      return c.num(
        `Com ${perimeter} m de rede faz-se um terreno retangular. Qual é a maior área possível? (m²)`,
        (perimeter / 4) ** 2,
        `Lados x e ${perimeter / 2} − x: A(x) = ${perimeter / 2}x − x², A′(x) = 0 em x = ${perimeter / 4}; área ${(perimeter / 4) ** 2} m².`,
      )
    },
    (c) => {
      const fence = 4 * c.int(10, 60)
      return c.num(
        `Um terreno retangular encosta a um rio; os outros três lados levam ${fence} m de rede. Qual é a maior área possível? (m²)`,
        (fence * fence) / 8,
        `Dois lados x e um ${fence} − 2x: A(x) = ${fence}x − 2x², A′(x) = 0 em x = ${fence / 4}; área ${fence / 4} × ${fence / 2} = ${dec((fence * fence) / 8)} m².`,
      )
    },
    (c) => {
      const side = 6 * c.int(2, 10)
      const x = side / 6
      const volume = x * (side - 2 * x) ** 2
      return c.num(
        `De uma folha quadrada com ${side} cm de lado corta-se um quadrado de lado x em cada canto e dobra-se para fazer uma caixa sem tampa. Qual é o volume máximo? (cm³)`,
        volume,
        `V(x) = x(${side} − 2x)²; V′(x) = 0 em x = ${side}/6 = ${x}; V = ${x} × ${side - 2 * x}² = ${volume} cm³.`,
      )
    },
    (c) => {
      const [a, q0, k] = [c.int(1, 5), c.int(5, 60), c.int(100, 999)]
      const coefs = [a, -2 * a * q0, k + a * q0 * q0]
      return c.num(
        `O custo de produzir q peças é C(q) = ${poly(coefs, 'q')} kwanzas. Que quantidade dá o menor custo?`,
        q0,
        `C′(q) = ${poly(derive(coefs), 'q')} = 0 ⇔ q = ${q0}; C″ = ${2 * a} > 0, é mínimo.`,
      )
    },
    (c) => {
      const [k, q0] = [c.int(1, 5), c.int(10, 100)]
      const price = 2 * k * q0
      return c.num(
        `A receita de vender q unidades é R(q) = ${price}q − ${k === 1 ? '' : k}q² kwanzas. Qual é a receita máxima? (Kz)`,
        k * q0 * q0,
        `R′(q) = ${price} − ${2 * k}q = 0 ⇔ q = ${q0}; R(${q0}) = ${thousands(k * q0 * q0)} Kz.`,
      )
    },
  ],
})
