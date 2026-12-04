import type { PrepModule } from '../types'

// The modules of Física para Engenharia, in order (ADR 0033; the list is in docs/prompts-ranking-e-preparacao.md).
// Each module gets its topics when it is written, one module per prompt; topic ids run through the subject.

export const MODULES: PrepModule[] = [
  {
    id: 'm01',
    title: 'Grandezas, unidades e vetores',
    topics: [
      {
        id: 't01',
        title: 'Grandezas e unidades do SI',
        summary: 'As unidades de base, as derivadas e os prefixos.',
      },
      { id: 't02', title: 'Conversão de unidades', summary: 'km/h e m/s, áreas, volumes e litros.' },
      {
        id: 't03',
        title: 'Algarismos significativos',
        summary: 'Quantos contam, arredondar e a ordem de grandeza.',
      },
      { id: 't04', title: 'Análise dimensional', summary: 'M, L e T: verificar fórmulas e achar expoentes.' },
      {
        id: 't05',
        title: 'Escalares e vetores',
        summary: 'Somar vetores na mesma direção e perpendiculares.',
      },
      { id: 't06', title: 'Componentes de um vetor', summary: 'F cos θ, F sen θ e o plano inclinado.' },
      { id: 't07', title: 'A resultante de várias forças', summary: 'Somar componente a componente.' },
      { id: 't08', title: 'Equilíbrio de um ponto', summary: 'Resultante nula, a equilibrante e a tensão.' },
    ],
    diagnostic: [
      { prompt: 'Quanto é 72 km/h em m/s?', options: ['20 m/s', '72 m/s', '7,2 m/s'], answer: 0 },
      {
        prompt:
          'Duas forças perpendiculares de 3 N e 4 N atuam num ponto. Qual é a intensidade da resultante?',
        options: ['7 N', '5 N', '1 N'],
        answer: 1,
      },
    ],
  },
  {
    id: 'm02',
    title: 'Movimento retilíneo',
    topics: [
      {
        id: 't09',
        title: 'Posição, deslocamento e velocidade média',
        summary: 'O referencial, Δx e vₘ = Δx/Δt.',
      },
      { id: 't10', title: 'Movimento retilíneo uniforme', summary: 'x = x₀ + v t e o gráfico x(t).' },
      { id: 't11', title: 'Aceleração', summary: 'a = Δv/Δt, v = v₀ + a t, acelerar e travar.' },
      {
        id: 't12',
        title: 'Equações do movimento acelerado',
        summary: '½ a t², Torricelli e a distância de travagem.',
      },
      { id: 't13', title: 'Gráficos do movimento', summary: 'Inclinação e área nos gráficos x(t) e v(t).' },
      { id: 't14', title: 'Queda livre', summary: 'v = g t, h = 5t² e a massa que não conta.' },
      { id: 't15', title: 'Lançamento vertical', summary: 'Subida, altura máxima e tempo de voo.' },
      {
        id: 't16',
        title: 'Encontros e velocidade relativa',
        summary: 'Cruzar, apanhar e o polícia que arranca.',
      },
    ],
    diagnostic: [
      {
        prompt: 'Um carro parte do repouso com aceleração de 2 m/s². Que velocidade tem ao fim de 5 s?',
        options: ['10 m/s', '2,5 m/s', '25 m/s'],
        answer: 0,
      },
      {
        prompt: 'Uma pedra é largada do repouso e cai durante 2 s. Que distância cai? (g = 10 m/s²)',
        options: ['10 m', '20 m', '40 m'],
        answer: 1,
      },
    ],
  },
  {
    id: 'm03',
    title: 'Movimento no plano',
    topics: [
      {
        id: 't17',
        title: 'Posição e velocidade no plano',
        summary: 'O vetor deslocamento, vₘ = Δr/Δt e o caminho.',
      },
      { id: 't18', title: 'Composição de movimentos', summary: 'O barco no rio, o vento e a chuva.' },
      { id: 't19', title: 'Lançamento horizontal', summary: 'Queda livre mais MRU: tempo e alcance.' },
      {
        id: 't20',
        title: 'Lançamento oblíquo',
        summary: 'As componentes de v₀, a altura máxima e o tempo de voo.',
      },
      { id: 't21', title: 'Alcance e ângulo', summary: 'v₀² sen 2θ / g, os 45° e os complementares.' },
      { id: 't22', title: 'Movimento circular uniforme', summary: 'Período, frequência, ω e v = ω r.' },
      { id: 't23', title: 'Aceleração centrípeta', summary: 'v²/r para o centro e a força que a dá.' },
      {
        id: 't24',
        title: 'Transmissão de movimento',
        summary: 'Correias, engrenagens, a bicicleta e o mesmo eixo.',
      },
    ],
    diagnostic: [
      {
        prompt:
          'Uma bola sai a 5 m/s, na horizontal, de uma mesa com 5 m de altura. A que distância da mesa cai? (g = 10 m/s²)',
        options: ['5 m', '1 m', '25 m'],
        answer: 0,
      },
      {
        prompt: 'Um carro anda a 10 m/s numa rotunda com 20 m de raio. Qual é a aceleração centrípeta?',
        options: ['2 m/s²', '5 m/s²', '0,5 m/s²'],
        answer: 1,
      },
    ],
  },
  {
    id: 'm04',
    title: 'Leis de Newton',
    topics: [
      {
        id: 't25',
        title: 'Forças e a lei da inércia',
        summary: 'A resultante, a 1.ª lei e a massa como inércia.',
      },
      { id: 't26', title: 'A 2.ª lei: F = m a', summary: 'Resultante, aceleração e a cinemática.' },
      { id: 't27', title: 'Peso e massa', summary: 'P = m g na Terra, na Lua e em Marte.' },
      { id: 't28', title: 'Ação e reação', summary: 'A 3.ª lei: pares de forças em corpos diferentes.' },
      { id: 't29', title: 'Reação normal e o elevador', summary: 'N = m g, m(g + a) e m(g − a).' },
      { id: 't30', title: 'Atrito', summary: 'Estático e cinético, μ N e a travagem.' },
      { id: 't31', title: 'Plano inclinado', summary: 'm g sen θ, N = m g cos θ e o atrito.' },
      { id: 't32', title: 'Sistemas de corpos', summary: 'Blocos ligados, a tensão e a máquina de Atwood.' },
    ],
    diagnostic: [
      {
        prompt: 'Uma resultante de 30 N atua num corpo de 6 kg. Qual é a aceleração?',
        options: ['5 m/s²', '180 m/s²', '0,2 m/s²'],
        answer: 0,
      },
      {
        prompt:
          'Uma caixa de 10 kg escorrega num chão horizontal com μ_c = 0,3. Qual é o atrito? (g = 10 m/s²)',
        options: ['3 N', '30 N', '100 N'],
        answer: 1,
      },
    ],
  },
  {
    id: 'm05',
    title: 'Trabalho, energia e potência',
    topics: [
      { id: 't33', title: 'Trabalho de uma força', summary: 'W = F d cos θ, o sinal e o trabalho do peso.' },
      {
        id: 't34',
        title: 'Energia cinética',
        summary: '½ m v², o teorema do trabalho-energia e a travagem.',
      },
      {
        id: 't35',
        title: 'Energia potencial gravítica',
        summary: 'm g h, a referência e o caminho que não conta.',
      },
      {
        id: 't36',
        title: 'Conservação da energia mecânica',
        summary: 'v = √(2gh), escorregas e montanhas-russas.',
      },
      { id: 't37', title: 'Energia e atrito', summary: 'A energia dissipada, f d e o calor.' },
      { id: 't38', title: 'Molas e energia elástica', summary: 'A lei de Hooke e ½ k x².' },
      { id: 't39', title: 'Potência', summary: 'P = W/t, P = F v, kW e cavalos.' },
      { id: 't40', title: 'Rendimento e consumo elétrico', summary: 'η, o kWh e a conta da luz.' },
    ],
    diagnostic: [
      {
        prompt: 'Qual é a energia cinética de um corpo de 2 kg a 10 m/s?',
        options: ['100 J', '20 J', '200 J'],
        answer: 0,
      },
      {
        prompt: 'Um aparelho de 500 W fica ligado 4 h. Quanta energia gasta?',
        options: ['2000 kWh', '2 kWh', '125 kWh'],
        answer: 1,
      },
    ],
  },
  {
    id: 'm06',
    title: 'Quantidade de movimento e colisões',
    topics: [
      { id: 't41', title: 'Quantidade de movimento', summary: 'p = m v, o sinal e a soma de um sistema.' },
      { id: 't42', title: 'Impulso', summary: 'I = F Δt = Δp, a força média e o airbag.' },
      {
        id: 't43',
        title: 'Conservação da quantidade de movimento',
        summary: 'Sistemas isolados, recuos e explosões.',
      },
      {
        id: 't44',
        title: 'Colisões em que os corpos ficam juntos',
        summary: 'A velocidade comum e a energia perdida.',
      },
      {
        id: 't45',
        title: 'Colisões elásticas',
        summary: 'Trocar de velocidade e o coeficiente de restituição.',
      },
      { id: 't46', title: 'Colisões no plano', summary: 'Componentes, cruzamentos e o bilhar a 90°.' },
      { id: 't47', title: 'Centro de massa', summary: 'A média pesada e o movimento do centro de massa.' },
      { id: 't48', title: 'Propulsão de foguetes', summary: 'O empuxo, descolar e a massa que diminui.' },
    ],
    diagnostic: [
      {
        prompt: 'Qual é a quantidade de movimento de um corpo de 3 kg a 4 m/s?',
        options: ['12 kg·m/s', '7 kg·m/s', '0,75 kg·m/s'],
        answer: 0,
      },
      {
        prompt:
          'Um carrinho de 2 kg a 3 m/s choca com outro de 1 kg parado e ficam juntos. A que velocidade seguem?',
        options: ['3 m/s', '2 m/s', '1,5 m/s'],
        answer: 1,
      },
    ],
  },
  {
    id: 'm07',
    title: 'Rotação, gravitação e equilíbrio',
    topics: [
      {
        id: 't49',
        title: 'Cinemática da rotação',
        summary: 'Radianos, aceleração angular e as voltas de uma roda.',
      },
      {
        id: 't50',
        title: 'Momento de uma força',
        summary: 'τ = r F sen θ, o braço e porque a maçaneta fica longe.',
      },
      {
        id: 't51',
        title: 'Equilíbrio de um corpo rígido',
        summary: 'Forças e momentos nulos, a gangorra e as vigas.',
      },
      { id: 't52', title: 'Momento de inércia', summary: 'I = Σ m r², anéis e discos, e τ = I α.' },
      {
        id: 't53',
        title: 'Energia cinética de rotação',
        summary: '½ I ω², rolar sem escorregar e a corrida no plano.',
      },
      { id: 't54', title: 'Momento angular', summary: 'L = I ω, a patinadora e os cometas.' },
      {
        id: 't55',
        title: 'Lei da gravitação universal',
        summary: 'F = G m₁ m₂ / r², o inverso do quadrado e o g dos planetas.',
      },
      { id: 't56', title: 'Satélites e órbitas', summary: 'A velocidade orbital, Kepler e o AngoSat-2.' },
    ],
    diagnostic: [
      {
        prompt:
          'Uma força de 20 N é aplicada na ponta de uma chave de 0,5 m, perpendicular a ela. Qual é o momento?',
        options: ['10 N·m', '40 N·m', '20,5 N·m'],
        answer: 0,
      },
      {
        prompt: 'Se a distância entre dois corpos duplica, a força gravítica entre eles…',
        options: ['duplica', 'fica 4 vezes menor', 'fica 2 vezes menor'],
        answer: 1,
      },
    ],
  },
  { id: 'm08', title: 'Fluidos', topics: [] },
  { id: 'm09', title: 'Calor e termodinâmica', topics: [] },
  { id: 'm10', title: 'Oscilações, ondas e ótica', topics: [] },
  { id: 'm11', title: 'Eletrostática', topics: [] },
  { id: 'm12', title: 'Corrente elétrica e magnetismo', topics: [] },
]

export const TOPICS = MODULES.flatMap((module) => module.topics)
