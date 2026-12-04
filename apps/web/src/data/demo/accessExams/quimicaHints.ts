import type { ExamHints } from './types'

// Química: a clue and the method for each question, by id (ADR 0033). The explanation is the solution, so
// neither gives the final answer.

export const QUIMICA_HINTS: ExamHints = {
  // ---------- Estrutura atómica e tabela periódica ----------
  'qui-estrutura-1': [
    'Os eletrões andam à volta do núcleo.',
    'Que partículas sobram para estar dentro dele?',
  ],
  'qui-estrutura-2': [
    'Z identifica o elemento.',
    'Que partícula do núcleo é igual em todos os átomos do mesmo elemento?',
  ],
  'qui-estrutura-3': ['A conta protões e neutrões juntos.', 'Neutrões = A − Z.'],
  'qui-estrutura-4': ['O átomo é neutro: as cargas anulam-se.', 'Eletrões = protões = Z.'],
  'qui-estrutura-5': ['A carga −1 diz que ganhou alguma coisa.', 'Parte de Z e soma os eletrões ganhos.'],
  'qui-estrutura-6': ['A carga +2 diz que perdeu alguma coisa.', 'Parte de Z e tira os eletrões perdidos.'],
  'qui-estrutura-7': [
    'Os isótopos são o mesmo elemento.',
    'Se são o mesmo elemento, o que têm igual? E o que muda a massa?',
  ],
  'qui-estrutura-8': [
    'O 1.º nível leva 2 eletrões e o 2.º leva 8.',
    'Preenche por ordem e vê quantos sobram para o 3.º.',
  ],
  'qui-estrutura-9': [
    'Um subnível s leva no máximo 2 eletrões; um p leva 6.',
    'Preenche 1s, depois 2s, depois 2p até somares 8.',
  ],
  'qui-estrutura-10': [
    'Pensa no sódio e no potássio, do mesmo grupo.',
    'O que têm de igual no último nível?',
  ],
  'qui-estrutura-11': ['O período é a linha da tabela.', 'O que aumenta de uma linha para a seguinte?'],
  'qui-estrutura-12': ['Pensa na regra do octeto.', 'Como está o último nível de um gás nobre?'],
  'qui-estrutura-13': [
    'Os metais alcalinos têm 1 eletrão de valência.',
    'Em que coluna estão os elementos com 1 eletrão de valência?',
  ],
  'qui-estrutura-14': [
    'Falta-lhes um eletrão para o octeto.',
    'Têm 7 eletrões de valência: que grupo é esse?',
  ],
  'qui-estrutura-15': [
    'No mesmo período, o número de níveis não muda, mas o número de protões aumenta.',
    'Um núcleo com mais carga puxa os eletrões para mais perto ou mais longe?',
  ],
  'qui-estrutura-16': [
    'Ao descer, os eletrões de valência ficam em níveis mais afastados.',
    'Eletrões mais longe do núcleo são mais fáceis ou mais difíceis de arrancar?',
  ],
  'qui-estrutura-17': [
    'A eletronegatividade cresce para a direita e para cima.',
    'Procura o elemento no canto superior direito, sem os gases nobres.',
  ],
  'qui-estrutura-18': ['A conta só o que está no núcleo.', 'Que partículas estão no núcleo?'],
  'qui-estrutura-19': ['O protão é positivo.', 'Das partículas do átomo, qual tem a carga contrária?'],
  'qui-estrutura-20': [
    'O número de níveis ocupados dá o período.',
    'Os eletrões do último nível dão o grupo (somando 10 nos grupos 13 a 18).',
  ],
  // ---------- Ligações químicas ----------
  'qui-ligacoes-1': [
    'O sódio é um metal e o cloro um não metal.',
    'Metal com não metal: há partilha ou transferência de eletrões?',
  ],
  'qui-ligacoes-2': [
    'O hidrogénio e o oxigénio são não metais.',
    'Dois não metais partilham ou transferem eletrões?',
  ],
  'qui-ligacoes-3': ['Na ligação iónica formam-se iões.', 'Como é que um átomo fica com carga?'],
  'qui-ligacoes-4': [
    'Pensa na molécula de H₂.',
    'Os dois átomos ficam com os eletrões a meias: como se chama isso?',
  ],
  'qui-ligacoes-5': [
    'Os eletrões dos metais não estão presos a um átomo.',
    'Cargas que se movem livremente permitem o quê?',
  ],
  'qui-ligacoes-6': [
    'O oxigénio tem 6 eletrões de valência.',
    'Quantos pares tem de partilhar para chegar a 8?',
  ],
  'qui-ligacoes-7': [
    'O azoto tem 5 eletrões de valência.',
    'Quantos pares tem de partilhar para chegar a 8?',
  ],
  'qui-ligacoes-8': [
    'O oxigénio da água tem pares de eletrões que não partilha.',
    'Esses pares empurram as ligações: a molécula fica reta ou dobrada?',
  ],
  'qui-ligacoes-9': [
    'O carbono do CO₂ não tem pares de eletrões livres.',
    'Duas ligações sem pares livres afastam-se o mais possível: que ângulo fazem?',
  ],
  'qui-ligacoes-10': [
    'Há quatro ligações à volta do carbono.',
    'Quatro ligações afastadas ao máximo apontam para que figura?',
  ],
  'qui-ligacoes-11': [
    'Moléculas de átomos iguais não são polares.',
    'Das que sobram, qual tem uma forma que não anula as ligações polares?',
  ],
  'qui-ligacoes-12': [
    'As pontes de hidrogénio são forças entre moléculas.',
    'Forças fortes entre moléculas tornam mais difícil fazer o quê?',
  ],
  'qui-ligacoes-13': [
    'Para conduzir é preciso que haja cargas a mover-se.',
    'No sólido, os iões podem mover-se?',
  ],
  'qui-ligacoes-14': ['As cargas são +1 e −1.', 'Quantos de cada são precisos para a carga total ser zero?'],
  'qui-ligacoes-15': ['As cargas são +2 e −1.', 'Quantos cloretos anulam um cálcio?'],
  'qui-ligacoes-16': ['As cargas são +3 e −2.', 'Procura o menor múltiplo comum de 3 e 2.'],
  'qui-ligacoes-17': ['Faz a distribuição eletrónica com Z = 6.', 'Conta os eletrões do último nível.'],
  'qui-ligacoes-18': ['Os gases nobres são estáveis.', 'Quantos eletrões têm no último nível?'],
  'qui-ligacoes-19': [
    'Os dois são não metais, mas não são iguais.',
    'Um puxa mais os eletrões do que o outro: que tipo de ligação covalente é?',
  ],
  'qui-ligacoes-20': [
    'A grafite é o «bico» dos lápis.',
    'Que elemento forma os dois, ligado de maneiras diferentes?',
  ],
  // ---------- Mole e estequiometria ----------
  'qui-estequiometria-1': ['Soma as massas de todos os átomos.', 'São dois hidrogénios e um oxigénio.'],
  'qui-estequiometria-2': ['É o número de partículas numa mole.', 'É um número enorme, com expoente 23.'],
  'qui-estequiometria-3': ['n = m ÷ M.', 'Divide a massa pela massa molar.'],
  'qui-estequiometria-4': ['Primeiro calcula a massa molar do CO₂.', 'm = n × M.'],
  'qui-estequiometria-5': ['Soma as massas dos átomos.', 'Há um sódio e um cloro.'],
  'qui-estequiometria-6': ['Conta os oxigénios: há 2 à esquerda.', 'Acerta o O com a água e depois o H.'],
  'qui-estequiometria-7': [
    'Começa pelo hidrogénio: há 4 no metano.',
    'Depois conta os oxigénios à direita e acerta o O₂.',
  ],
  'qui-estequiometria-8': ['Pensa em «nada se perde».', 'O que acontece à massa total num sistema fechado?'],
  'qui-estequiometria-9': [
    'Não há sobras e só se forma um produto.',
    'Usa a lei de Lavoisier: soma as massas dos reagentes.',
  ],
  'qui-estequiometria-10': ['Vê os coeficientes do H₂ e da H₂O.', 'Que proporção há entre eles?'],
  'qui-estequiometria-11': ['Vê os coeficientes do H₂ e do O₂.', 'A proporção é 2 : 1.'],
  'qui-estequiometria-12': [
    'Primeiro passa de moles de H₂ a moles de NH₃ (3 : 2).',
    'Depois multiplica pela massa molar do NH₃.',
  ],
  'qui-estequiometria-13': ['É o volume molar dos gases.', 'Em PTN é o mesmo para todos os gases.'],
  'qui-estequiometria-14': ['Em PTN, 1 mol de gás ocupa 22,4 L.', 'Multiplica pelo número de moles.'],
  'qui-estequiometria-15': ['N = n × 6,02 × 10²³.', 'Multiplica e escreve em notação científica.'],
  'qui-estequiometria-16': [
    'Cada molécula de água tem 2 átomos de H.',
    'Quantas moles de H há em 1 mol de água? Multiplica pelo número de Avogadro.',
  ],
  'qui-estequiometria-17': [
    'Vê de quanto O₂ precisam 2 mol de H₂.',
    'O reagente que acaba primeiro é o limitante.',
  ],
  'qui-estequiometria-18': [
    'Divide a massa do oxigénio pela massa da molécula.',
    'Em 18 g de água, quantos gramas são de oxigénio?',
  ],
  'qui-estequiometria-19': ['É a unidade de quantidade de matéria.', 'Quantas partículas tem?'],
  'qui-estequiometria-20': ['Rendimento = obtido ÷ esperado.', 'Divide e passa a percentagem.'],
  // ---------- Soluções ----------
  'qui-solucoes-1': ['O soluto é o que se dissolve.', 'O que se dissolve na água, neste caso?'],
  'qui-solucoes-2': ['Homogénea: não se distinguem os componentes.', 'Em qual das misturas vês só uma fase?'],
  'qui-solucoes-3': ['Concentração mássica = massa ÷ volume.', 'Divide os gramas pelos litros.'],
  'qui-solucoes-4': ['Concentração molar = moles ÷ volume.', 'Divide as moles pelos litros.'],
  'qui-solucoes-5': [
    'Primeiro passa a massa a moles.',
    'Depois divide pelo volume em litros (250 mL = 0,25 L).',
  ],
  'qui-solucoes-6': ['Na diluição, o soluto não muda.', 'Usa c₁·V₁ = c₂·V₂.'],
  'qui-solucoes-7': [
    'O soluto da solução final vem toda da solução concentrada.',
    'Usa c₁·V₁ = c₂·V₂ e resolve para V₁.',
  ],
  'qui-solucoes-8': ['Diluir é juntar água.', 'Juntar água muda a quantidade de soluto?'],
  'qui-solucoes-9': ['Pensa em açúcar a mais no fundo do copo.', 'O que quer dizer «saturada»?'],
  'qui-solucoes-10': ['Pensa em dissolver açúcar em chá quente e em água fria.', 'Onde se dissolve mais?'],
  'qui-solucoes-11': [
    'Os gases comportam-se ao contrário da maioria dos sólidos.',
    'Pensa num refrigerante quente: perde o gás mais depressa?',
  ],
  'qui-solucoes-12': ['O sal está dissolvido na água.', 'Como se tira a água e se deixa o sal?'],
  'qui-solucoes-13': ['A areia não se dissolve.', 'Que processo retém os sólidos e deixa passar o líquido?'],
  'qui-solucoes-14': [
    'Os dois líquidos fervem a temperaturas diferentes.',
    'Que processo usa os pontos de ebulição?',
  ],
  'qui-solucoes-15': [
    'A percentagem é sobre a massa da solução.',
    'Soma soluto e solvente antes de dividir.',
  ],
  'qui-solucoes-16': [
    'Dissolve mais substâncias do que qualquer outro líquido.',
    'É o líquido mais comum na Terra.',
  ],
  'qui-solucoes-17': ['«Semelhante dissolve semelhante».', 'Compara a polaridade das duas substâncias.'],
  'qui-solucoes-18': ['Primeiro as moles: n = c × V (em litros).', 'Depois a massa: m = n × M.'],
  'qui-solucoes-19': ['Soma as moles de soluto das duas soluções.', 'Divide pelo volume total, em litros.'],
  'qui-solucoes-20': ['Concentração molar = moles ÷ volume.', 'Que unidades resultam dessa divisão?'],
  // ---------- Reações químicas ----------
  'qui-reacoes-1': ['O ponto neutro é 7.', 'Abaixo de 7 é ácido ou básico?'],
  'qui-reacoes-2': ['A água pura não é ácida nem básica.', 'Que valor de pH é neutro?'],
  'qui-reacoes-3': [
    'O H⁺ do ácido junta-se ao OH⁻ da base.',
    'H⁺ + OH⁻ forma o quê? E o que sobra dos outros iões?',
  ],
  'qui-reacoes-4': ['Os ácidos têm hidrogénio que se solta.', 'Que ião libertam em água?'],
  'qui-reacoes-5': ['Repara no grupo OH na fórmula.', 'Uma substância que liberta OH⁻ em água é…'],
  'qui-reacoes-6': ['pH = −log[H⁺].', 'O logaritmo de 10⁻⁴ é o expoente.'],
  'qui-reacoes-7': ['A escala de pH é logarítmica.', 'Cada unidade de pH a mais divide [H⁺] por 10.'],
  'qui-reacoes-8': [
    'A fenolftaleína só muda de cor num dos meios.',
    'Em meio ácido é incolor; e em meio básico?',
  ],
  'qui-reacoes-9': [
    'O número de oxidação sobe na oxidação.',
    'Para a carga subir, ganham-se ou perdem-se eletrões?',
  ],
  'qui-reacoes-10': [
    'O zinco passa de 0 a +2.',
    'Perder eletrões é oxidar-se; quem dá eletrões a outro é o redutor ou o oxidante?',
  ],
  'qui-reacoes-11': ['A ferrugem aparece mais em sítios húmidos.', 'De que precisa o ferro para enferrujar?'],
  'qui-reacoes-12': [
    'Mais choques entre partículas tornam a reação mais rápida.',
    'Qual das ações dá mais energia às partículas?',
  ],
  'qui-reacoes-13': ['Pensa nas enzimas do corpo.', 'O catalisador gasta-se ou fica igual no fim?'],
  'qui-reacoes-14': [
    'O equilíbrio químico é dinâmico.',
    'Se as concentrações não mudam, como estão as velocidades das duas reações?',
  ],
  'qui-reacoes-15': [
    'Le Chatelier: o sistema contraria a mudança.',
    'Se há N₂ a mais, para que lado reage o sistema para o gastar?',
  ],
  'qui-reacoes-16': [
    'Conta as moles de gás de cada lado.',
    'Com mais pressão, favorece-se o lado com menos moles de gás.',
  ],
  'qui-reacoes-17': ['Pensa no «triângulo do fogo».', 'Quais são os três lados?'],
  'qui-reacoes-18': [
    'Há um só reagente.',
    'Um composto que se divide em substâncias mais simples sofre que tipo de reação?',
  ],
  'qui-reacoes-19': ['«Exo» quer dizer para fora.', 'A energia sai ou entra?'],
  'qui-reacoes-20': [
    'Numa reação formam-se substâncias novas.',
    'Qual das opções mostra uma substância nova a aparecer?',
  ],
  // ---------- Química orgânica ----------
  'qui-organica-1': [
    'Está em todos os seres vivos e nos combustíveis.',
    'Que elemento forma cadeias longas com quatro ligações?',
  ],
  'qui-organica-2': ['O prefixo met- quer dizer 1 carbono.', 'Um carbono com quatro ligações a hidrogénios.'],
  'qui-organica-3': ['Lê o nome: hidro + carboneto.', 'Que dois elementos estão no nome?'],
  'qui-organica-4': [
    'Os prefixos contam os carbonos: met-, et-, prop-, but-.',
    'Qual é o de 2 carbonos, com terminação -ano?',
  ],
  'qui-organica-5': [
    'Escreve o metano, o etano e o propano.',
    'Que relação há entre o número de H e o de C?',
  ],
  'qui-organica-6': ['O propano é um alcano.', 'Usa CₙH₂ₙ₊₂ com n = 3.'],
  'qui-organica-7': ['A terminação diz o tipo de ligação.', '-ano é simples, -eno é…'],
  'qui-organica-8': ['A terminação -ino indica a ligação tripla.', 'Que família termina em -ino?'],
  'qui-organica-9': ['Pensa no etanol.', 'A que família pertence um composto terminado em -ol?'],
  'qui-organica-10': [
    'Pensa no ácido do vinagre.',
    'O grupo –COOH chama-se carboxilo: que família caracteriza?',
  ],
  'qui-organica-11': ['Vê a terminação do nome.', '-ol indica que família?'],
  'qui-organica-12': ['Conta os carbonos: o ácido acético tem 2.', 'Prefixo de 2 carbonos + «ácido …-oico».'],
  'qui-organica-13': [
    'Não confundas com isótopos.',
    'Os isómeros têm a mesma fórmula molecular: o que muda?',
  ],
  'qui-organica-14': [
    'O carbono e o hidrogénio ligam-se ao oxigénio.',
    'Com oxigénio suficiente, que produtos se formam?',
  ],
  'qui-organica-15': [
    'Esta reação chama-se esterificação.',
    'O nome diz o produto principal; que pequena molécula sai?',
  ],
  'qui-organica-16': [
    'O petróleo é a origem da gasolina e do gás.',
    'Esses produtos são formados por que tipo de compostos?',
  ],
  'qui-organica-17': [
    'Cada fração ferve a uma temperatura diferente.',
    'Que processo separa pelos pontos de ebulição?',
  ],
  'qui-organica-18': ['O butano é um alcano.', 'Usa CₙH₂ₙ₊₂ com n = 4.'],
  'qui-organica-19': ['«Poli» quer dizer muitos.', 'Muitos quê ligados entre si?'],
  'qui-organica-20': ['A propanona (acetona) é uma cetona.', 'Que grupo tem no meio da cadeia?'],
}
