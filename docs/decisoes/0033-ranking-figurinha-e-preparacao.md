# 0033. Ranking Kayé, figurinha e Preparação

4 de dezembro de 2026 · Estado: Aceite

## Contexto

- O Kayé já tem o desafio do dia, a sequência, o psicotécnico e os exames de acesso, mas tudo se corrige no aparelho e o XP é só pessoal. Quem treina não tem com quem se comparar, e o hábito diário é o que prende as pessoas ([ADR 0025](0025-kursos-diarios-e-fim-do-tudo-gratis.md)).
- Um ranking só é justo se os pontos não se puderem inventar no aparelho, e se pagar não comprar posição: "Nada pago influencia" é uma regra do Kayé.
- Os menores (14–17) usam a app. Não têm perfil público nem promoções do Plus, e recolhemos o mínimo sobre eles.
- Quem se prepara para o exame de acesso à universidade ou para um teste de recrutamento precisa de um caminho com ordem (o que estudar, por que ordem, até quando), não só de perguntas soltas.
- O Eduardo decidiu a 4/12/2026: pseudónimo no ranking, menores fora do ranking, Preparação grátis mas muito limitada (o plano personalizado é do Plus), primeira cadeira Matemática para Engenharia. Os prompts que constroem isto estão em [prompts-ranking-e-preparacao.md](../prompts-ranking-e-preparacao.md).

## Decisão

### 1. Ranking: só conta o que o servidor corrige

- Entram no ranking só os pontos do **desafio do dia por modalidade**: as mesmas perguntas para toda a gente nesse dia, tiradas do banco da base de dados por uma semente do dia. O servidor envia as perguntas **sem a resposta certa**, corrige a resposta e grava os pontos. Uma tentativa por modalidade por dia.
- O **treino** (psicotécnico, exames de acesso, Kursos, Preparação) dá XP pessoal, mas **não entra no ranking**: corrige-se no aparelho e não se pode confiar nele.
- **Teto diário de pontos igual para grátis e Plus.** O Plus dá mais prática, nunca mais posição.
- Dar pontos é idempotente: o mesmo evento (pessoa, origem, referência) só conta uma vez.

### 2. Ligas semanais

- Ligas de cerca de **30 pessoas** por modalidade: **Psicotécnico, Matemática, Português, Inglês e Geral**. Uma modalidade sem banco de perguntas no servidor fica de fora até o ter.
- A semana recomeça à **segunda-feira às 00:00 de Angola** (WAT, UTC+1). No fecho, os **5 primeiros sobem** de nível e os **5 últimos descem**. Quem entra pela primeira vez vai para a liga mais baixa com lugar.
- **Uma modalidade só mostra ranking com 50 ou mais jogadores.** Antes disso, o ecrã diz que a comunidade está a nascer (o mesmo mínimo das comunidades do ADR 0025). **Nada de números nem de jogadores inventados**, nem para encher uma liga.

### 3. O que se mostra e os menores

- No ranking mostra-se **só o pseudónimo e a pontuação**. Nem nome, nem foto, nem província, nem idade.
- O pseudónimo é escolhido pela pessoa (3 a 20 caracteres, letras, números e `_`, único, com uma lista simples de palavras proibidas) e muda no máximo uma vez a cada 30 dias. O ecrã avisa que é público.
- **Menores (14–17) não entram no ranking, não têm pseudónimo e não aparecem em lado nenhum.** Veem só o seu XP pessoal, com a mensagem "O ranking é para maiores de 18. Os teus pontos continuam a contar para ti." O servidor recusa o pseudónimo a quem o ano de nascimento diz que é menor, e quem não tem ano de nascimento também fica de fora.

### 4. Pontos

- Acertar **à primeira** vale mais.
- Cada **repetição** da mesma pergunta vale menos.
- **Rever os erros** dá bónus (acertar uma pergunta que se tinha errado, quando volta na revisão).
- A **sequência** dá um multiplicador pequeno, no máximo **×1,2**.
- Cada **dica** custa pontos: nível 1 (pista) −25%, nível 2 (método) −50%, nível 3 (resolução) sem pontos.
- Os valores exatos ficam no código do servidor, com testes; mudá-los não precisa de outro ADR, desde que respeitem estas regras.

### 5. Figurinha do Kayé

- Uma personagem **original** do Kayé, em SVG, com a técnica do entrevistador (`features/interviews/Interviewer.tsx`): quatro expressões (neutra, a pensar, contente, a encorajar), balão de fala e cores fixas.
- **Tom adulto**: guia, não mascote infantil, e nada de culpa nem de urgência falsa.
- **Decorativa**: todo o texto está no ecrã, a figurinha não diz nada que não esteja escrito (`aria-hidden`).
- **Respeita `prefers-reduced-motion`**: sem movimento para quem o desliga.

### 6. Preparação para a Universidade e o Trabalho

- Estrutura: **trilhas > cadeiras > módulos > tópicos** (por exemplo Engenharia > Matemática > Funções > Funções quadráticas). Só aparece uma trilha que tenha cadeiras com conteúdo; nada de "em breve" em fila. A primeira cadeira é **Matemática para Engenharia**.
- Reaproveita os Kursos: tópico diário, cadeado e motor de exercícios com respostas calculadas por semente ([ADR 0025](0025-kursos-diarios-e-fim-do-tudo-gratis.md)), e conteúdo só de fontes livres ([ADR 0016](0016-kursos-livro-tecnico.md)).

| Grátis                        | Kayé Plus                                     |
| ----------------------------- | --------------------------------------------- |
| Diagnóstico da cadeira        | Plano personalizado a contar da data do exame |
| 1 tópico por dia numa cadeira | Tópicos sem limite em todas as cadeiras       |
| Desafio do dia                | Revisão espaçada personalizada                |
| Mapa de domínio               | Simulação mensal com relatório por tema       |

- O que é do Plus mostra-se **bloqueado** ("Disponível no Kayé Plus"), nunca escondido.
- **Menores ficam na versão grátis**, sem preço nem promoção do Plus ([ADR 0025](0025-kursos-diarios-e-fim-do-tudo-gratis.md)).
- **Com `PLUS_CHARGING` desligado, tudo está aberto** para toda a gente, como hoje.

### 7. Lembretes de estudo

- A pessoa escolhe a **hora de estudo**; muda-a nas definições e nas notificações.
- **No máximo 1 lembrete por dia**, e **só se ainda não estudou nesse dia**.
- **Nunca entre as 22h e as 7h** (hora de Angola).
- Email e Web Push, pelo mesmo envio dos outros lembretes (`kaye:plan-reminders`), com o consentimento por canal que já existe.

### 8. Regra dos testes nestes prompts

Para não gastar tempo a testar conteúdo, os prompts de [prompts-ranking-e-preparacao.md](../prompts-ranking-e-preparacao.md) seguem esta regra, escrita aqui para não ser um portão enfraquecido em silêncio:

- **Conteúdo** (perguntas, tópicos, textos, locales): só `npm run check` e os testes de integridade do banco que já existem. Nenhum teste novo.
- **Código de ecrã simples** (páginas, componentes, rotas): um teste de fumo por página, não mais.
- **A lógica que dá pontos ou corrige respostas no servidor** leva testes a sério, com o caso de falha (é um controlo contra batota): correção no servidor, teto diário, idempotência, segunda tentativa recusada, subida e descida de liga, menores nunca aparecem. Cada controlo desliga-se uma vez para confirmar que um teste falha.
- A lógica pura do domínio que decide o estudo (agendamento 1/3/7 dias, distribuição dos tópicos até ao exame) e os lembretes (não envia a quem já estudou, não envia duas vezes, horas de silêncio) levam um teste cada.

Os outros portões não mudam: PHPStan no máximo, cobertura do servidor ≥ 90%, a do frontend a subir pelo calendário do [ADR 0020](0020-cobertura-do-frontend-temporaria.md), zero avisos de lint, duplicação ≤ 3%. Se a regra acima fizer a cobertura descer abaixo do piso, escreve-se mais um teste, não se baixa o piso.

## Consequências

- O pseudónimo é um **dado público novo**, só de maiores: entra na Política de privacidade (o que é público e como se muda ou apaga) e sobe a `LEGAL_VERSION` quando o código chegar ([legal.md](../legal.md)). Apagar a conta apaga o pseudónimo e os pontos.
- O desafio do dia deixa de se corrigir no aparelho para quem tem conta: precisa de servidor e de banco de perguntas na base de dados. Sem rede, a pessoa treina, mas não pontua no ranking.
- Novas tabelas (`point_events`, `leagues`, `league_members`) e colunas (`users.pseudonym`, `users.study_hour`), documentadas em [base-de-dados.md](../base-de-dados.md) quando forem criadas. Novos comandos (`kaye:leagues`, `kaye:study-reminders`) no cron, em [observabilidade.md](../observabilidade.md).
- Enquanto uma modalidade tiver menos de 50 jogadores, o ranking não se vê. É aceitável: preferimos um ecrã vazio honesto a uma liga com gente inventada.
- O Plus continua sem dar vantagem no ranking. Se um dia se quiser mudar isso, é outro ADR, e contra a regra "nada pago influencia".
