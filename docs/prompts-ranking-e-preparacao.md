# Prompts: Ranking Kayé, testes e Preparação

Prompts para colar um de cada vez, por ordem, numa sessão nova (`/clear` entre cada um). Decisões do Eduardo a 4/12/2026: pseudónimo no ranking, **menores fora do ranking**, Preparação grátis mas muito limitada (o plano personalizado é do Plus), primeira cadeira Matemática para Engenharia, "maior" quer dizer mais banco de perguntas e mais variedade, não sessões mais longas.

## Regra dos testes nestes prompts (para poupar tempo)

- **Conteúdo** (perguntas, tópicos, textos, locales): só `npm run check` e os testes de integridade do banco que já existem. Nenhum teste novo.
- **Código de ecrã simples** (páginas, componentes, rotas): um teste de fumo por página, não mais.
- **Só a lógica que dá pontos ou corrige respostas no servidor** leva testes a sério, com o caso de falha (é um controlo contra batota).
- Fica escrito no ADR do prompt 1, para não ser um portão enfraquecido em silêncio.

---

## Prompt 1 — ADR e documentação

```
Lê docs/prompts-ranking-e-preparacao.md (decisões e regra dos testes). Num ramo novo, escreve o ADR 0033 "Ranking Kayé, figurinha e Preparação" em docs/decisoes/ (e no índice):
- Ranking: só conta o que o servidor corrige (desafio do dia por modalidade, as mesmas perguntas para todos nesse dia, do banco da base de dados). O treino dá XP pessoal mas não entra no ranking. Teto diário de pontos igual para grátis e Plus: o Plus dá mais prática, nunca mais posição.
- Ligas semanais de ~30 pessoas por modalidade (Psicotécnico, Matemática, Português, Inglês, Geral); recomeçam à segunda 00:00 de Angola; os 5 primeiros sobem, os 5 últimos descem. Uma modalidade só mostra ranking com 50 ou mais jogadores; nada de números nem de jogadores inventados.
- Mostra-se só o pseudónimo e a pontuação. Menores (14–17) não entram no ranking, não têm pseudónimo e não aparecem em lado nenhum; veem só o seu XP pessoal.
- Pontos: acertar à primeira vale mais, cada repetição da mesma pergunta vale menos, rever os erros dá bónus, a sequência dá um multiplicador pequeno (máx. 1,2), cada dica custa pontos.
- Figurinha do Kayé: personagem original em SVG (estilo do Interviewer.tsx), tom adulto, decorativa (todo o texto está no ecrã), respeita prefers-reduced-motion.
- Preparação para a Universidade e o Trabalho: trilhas > cadeiras > módulos > tópicos. Grátis: diagnóstico, 1 tópico por dia numa cadeira, desafio do dia, mapa de domínio. Plus: plano personalizado a contar da data do exame, tópicos sem limite em todas as cadeiras, revisão espaçada personalizada, simulação mensal com relatório. Menores ficam na versão grátis (ADR 0025). Com PLUS_CHARGING desligado, tudo aberto.
- Lembretes: hora de estudo escolhida pela pessoa, no máximo 1 por dia, só se ainda não estudou nesse dia, nunca entre as 22h e as 7h.
- A regra dos testes deste ficheiro.
Acrescenta ao roadmap.md uma secção "Ranking e Preparação (4/12/2026)" com uma caixa por prompt deste ficheiro. Atualiza legal.md (o pseudónimo é um dado público novo de maiores). Só docs: corre o DocumentationTest.
```

## Prompt 2 — Servidor: registo de pontos e desafio do dia por modalidade

```
Segue o ADR 0033. No apps/api:
- Coluna users.pseudonym (nullable, única, 3–20 caracteres, letras/números/_ , lista de palavras proibidas simples). Endpoint para definir/mudar (máx. 1 mudança por 30 dias). Recusa a menores (ano de nascimento).
- Tabela point_events (user_id, modality, points, source, ref, day) com único (user_id, source, ref): dar pontos é idempotente.
- Desafio do dia por modalidade: GET devolve 5 perguntas do banco (AccessExamQuestion para Matemática e Português; reaproveita o que houver para Psicotécnico e Inglês, ou deixa a modalidade fora se não houver banco no servidor), escolhidas por semente do dia, SEM a resposta certa. POST corrige no servidor, grava point_events, aplica o teto diário e a regra de repetição. Uma tentativa por modalidade por dia.
- Documenta as tabelas em base-de-dados.md.
Testes só para: correção no servidor, teto diário, idempotência, segunda tentativa recusada, menor recusado (desliga a verificação uma vez e confirma que falha). Gates do apps/api.
```

## Prompt 3 — Servidor: ligas semanais e API do ranking

```
Segue o ADR 0033. No apps/api:
- Tabelas leagues (modality, week, tier) e league_members (league_id, user_id, points). Comando kaye:leagues que, à segunda 00:05 de Angola, fecha a semana (sobe 5, desce 5) e distribui os jogadores ativos da semana anterior em ligas de ~30 por nível. Quem entra pela primeira vez vai para a liga mais baixa com lugar.
- Os pontos da liga somam os point_events da semana (cache em ficheiros, ADR 0029, 5 min).
- GET /ranking/{modality}: a minha liga (pseudónimo + pontos, a minha linha marcada), a minha posição e quanto falta para subir. Modalidade com menos de 50 jogadores devolve "a nascer". Menores recebem só o seu XP.
- Regista o comando no routes/console.php e em observabilidade.md.
Testes só para a subida/descida e para "menores nunca aparecem". Gates do apps/api.
```

## Prompt 4 — Ecrã do ranking e do desafio por modalidade

```
Segue o ADR 0033. No apps/web:
- Página /ranking com separadores por modalidade: a minha liga, a minha linha destacada, "faltam X pontos para subir", contagem até segunda. Estado "a comunidade está a nascer" abaixo dos 50. Para menores: "O ranking é para maiores de 18. Os teus pontos continuam a contar para ti."
- Campo pseudónimo nas definições (só maiores), com o aviso de que é público.
- O DailyChallenge da home passa a ter a modalidade escolhida e usa a API do prompt 2; o XP mostrado soma os pontos do servidor.
- Entrada no menu e um cartão em /testes.
- Textos em pt, en e fr. Um teste de fumo da página. Gates do apps/web.
```

## Prompt 5 — Figurinha do Kayé e dicas

```
Segue o ADR 0033. No apps/web:
- Componente KayeGuide em SVG (reaproveita a técnica do features/interviews/Interviewer.tsx): personagem original do Kayé com 4 expressões (neutra, a pensar, contente, a encorajar), balão de fala, sem movimento com prefers-reduced-motion, cores fixas como o entrevistador.
- Dicas em 3 níveis (pista, método, resolução) no psicotécnico e nos exames de acesso. As dicas do psicotécnico geram-se no domínio a partir do tipo de pergunta; nos exames usa a explicação que já existe como "resolução" e escreve pista e método só para as perguntas que ainda não têm (conteúdo, sem testes novos).
- Cada dica reduz os pontos dessa pergunta (nível 1: -25%, 2: -50%, 3: sem pontos). A figurinha reage ao acerto e ao erro.
- Textos em pt, en e fr. Um teste de fumo. Gates do apps/web.
```

## Prompt 6 — Rondas curtas e os erros que voltam

```
Segue o ADR 0033. No apps/web:
- Psicotécnico e exames de acesso ganham o modo "Ronda" (5 a 7 minutos, ~8 perguntas) com "Mais uma ronda?" no fim. A simulação longa fica, como opção.
- Repetição espaçada: cada pergunta errada volta passados 1, 3 e 7 dias (guardado no userStore e na conta). O início de cada ronda mistura até 3 erros que estão para rever. Bónus de pontos por acertar um erro revisto.
- Lógica do agendamento (1/3/7) num ficheiro do domínio, com um teste. O resto sem testes novos. Gates do apps/web.
```

## Prompt 7 — Banco maior (repetir por disciplina)

```
Segue o ADR 0033 e o formato de apps/web/src/data/demo/accessExams. Conteúdo apenas: acrescenta 100 perguntas originais de [Matemática | Língua Portuguesa | Física | Química] aos exames de acesso, espalhadas pelos temas, com explicação, pista e método, nível de dificuldade variado. Física e Química passam de "em breve" a prontas quando tiverem 120 ou mais. Atualiza a contagem em recolha-de-dados.md e o seed do servidor (AccessExamQuestion). Só npm run check e os testes de integridade que já existem.
```

## Prompt 8 — Estrutura da Preparação

```
Segue o ADR 0033. No apps/web (e o mínimo no apps/api para guardar o progresso na conta, como os Kursos):
- Página /preparacao com as trilhas (Engenharia, Direito, Economia e Gestão, Para o trabalho). Só aparece a trilha que tem cadeiras com conteúdo: por agora a Engenharia, só com Matemática. Nada de "em breve" em fila.
- Cadeira = módulos > tópicos, reaproveitando data/kursos/topicCourse.ts e o motor de exercícios (domain/exercises). Mapa da cadeira com o domínio (%) por módulo.
- Limite grátis: 1 tópico por dia numa cadeira (reaproveita dailyTopic.ts e o cadeado dos Kursos). Plus sem limite. Menores na versão grátis sem promoção do Plus.
- Slogan "Melhora 1% por dia": o mínimo diário é uma ronda de 3 minutos, que já conta como dia feito na sequência.
- Entrada no menu, em /testes e no exame de acesso. Textos em pt, en e fr. Um teste de fumo. Gates do apps/web.
```

## Prompt 9 — Diagnóstico e plano até ao exame

```
Segue o ADR 0033. No apps/web:
- Diagnóstico da cadeira (grátis): 15 perguntas, 1 ou 2 por módulo; diz por onde começar e preenche o mapa de domínio.
- Plano personalizado (Plus): "Quando é o teu exame?" (sugere as datas que já existem em admissions) e "quantos dias por semana?"; calcula a partir do diagnóstico o tópico de cada dia até ao exame ("Faltam 41 dias. Hoje: funções quadráticas"), com revisões e uma simulação por mês com relatório por tema. Quem é grátis vê o plano bloqueado ("Disponível no Kayé Plus"), nunca escondido; menores não veem preço.
- A lógica que distribui os tópicos pelos dias fica no domínio, com um teste. Textos em pt, en e fr. Gates do apps/web.
```

## Prompt 10 — Hora de estudo e lembretes

```
Segue o ADR 0033. 
- apps/web: ao entrar numa cadeira, pergunta "A que horas estás livre para estudar?" (manhã/tarde/noite + hora); muda-se nas definições e nas notificações.
- apps/api: coluna users.study_hour; comando kaye:study-reminders de hora a hora (reaproveita o envio do kaye:plan-reminders, email e Web Push) que avisa quem tem essa hora, ainda não estudou hoje e não recebeu lembrete hoje; nunca entre as 22h e as 7h. Texto curto que muda todos os dias ("1% hoje: 3 minutos chegam"). Regista em routes/console.php e observabilidade.md.
Testes só para: não envia a quem já estudou, não envia duas vezes, respeita as horas de silêncio. Gates dos dois.
```

## Prompts 11+ — Matemática para Engenharia (um módulo por prompt)

Onde fica (feito no prompt 8): `apps/web/src/data/prep/matematica-engenharia/`. Os títulos dos tópicos vão em `modules.ts`, cada tópico num ficheiro `tNN.ts` escrito com `topic()` (o kit `data/prep/kit.ts`), e os números continuam pela cadeira toda: o módulo 1 é t01–t08, o módulo 2 começa em t09. Um módulo só aparece quando tem um tópico escrito. O teste de integridade é `bank.test.ts`, na mesma pasta.

Módulos propostos (cerca de 8 tópicos cada): 1 Números e cálculo · 2 Expressões, equações e inequações · 3 Funções · 4 Funções quadráticas e polinomiais · 5 Exponenciais e logaritmos · 6 Trigonometria · 7 Geometria plana e analítica · 8 Sucessões e progressões · 9 Limites e continuidade · 10 Derivadas · 11 Combinatória e probabilidades · 12 Vetores e matrizes.

```
Segue o ADR 0033 e o formato da cadeira de Matemática para Engenharia em /preparacao. Conteúdo apenas: escreve o módulo [N — nome] com ~8 tópicos (lição de ~5 minutos, rigorosa, com definição, propriedade, exemplo resolvido e erro comum), 8 a 10 exercícios por tópico com respostas CALCULADAS no gerador por semente (nunca escritas à mão), pista, método e resolução, e 2 perguntas para o diagnóstico. Notação de Angola (vírgula decimal). Fontes só CC BY / CC BY-SA / domínio público nos créditos. Só npm run check e o teste de integridade do banco.
```

Depois da Matemática, o mesmo modelo para Física (com diagramas em SVG) e, a seguir, as outras cadeiras da trilha.

## Física para Engenharia (um módulo por prompt)

Onde fica: `apps/web/src/data/prep/fisica-engenharia/`, com o mesmo kit e o mesmo `topic()` da Matemática (g = 10 m/s² salvo indicação). Os diagramas são blocos `diagram` (`data/kursos/types.ts`), desenhados em SVG a partir de dados pelo `features/kursos/Diagram.tsx`; para vetores e forças há o `vectorDiagram` e para gráficos em função do tempo o `graphDiagram`, para trajetórias de projéteis o `projectileDiagram`, todos em `data/prep/figures.ts`; os ângulos em graus, o arredondamento às décimas e os ternos pitagóricos estão em `fisica-engenharia/measures.ts`. Cada figura tem `alt`, a descrição em palavras para quem não a vê. Fonte dos temas: OpenStax College Physics 2e (CC BY 4.0).

Módulos propostos (cerca de 8 tópicos cada): 1 Grandezas, unidades e vetores · 2 Movimento retilíneo · 3 Movimento no plano · 4 Leis de Newton · 5 Trabalho, energia e potência · 6 Quantidade de movimento e colisões · 7 Rotação, gravitação e equilíbrio · 8 Fluidos · 9 Calor e termodinâmica · 10 Oscilações, ondas e ótica · 11 Eletrostática · 12 Corrente elétrica e magnetismo.

O prompt é o da Matemática, com "Física para Engenharia" e "com diagramas em SVG onde ajudam".
