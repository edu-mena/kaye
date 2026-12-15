# Enquadramento legal

Para quem mantém os Termos de uso e a Política de privacidade (`/termos` e `/privacidade`). Os textos estão em `apps/web/src/features/legal/` (`terms.ts` e `privacy.ts`, em pt, en e fr). O português é o que vale; en e fr são tradução fiel e têm de manter a mesma estrutura (o teste `legal.test.tsx` falha se uma língua tiver outra forma).

> **Aviso.** Estes textos foram redigidos com base na legislação angolana que conhecemos e no que a app faz de facto, **sem revisão de um advogado**. Cobrem o que um serviço como o Kayé precisa, mas há factos que só tu tens (a entidade jurídica, o NIF, a sede) e atos junto da Agência de Proteção de Dados que só se fazem no mundo real. Os pontos abertos estão [no fim](#o-que-falta-e-só-tu-podes-fazer). Uma revisão por um advogado angolano, mesmo curta, continua a ser o melhor investimento antes de cobrar dinheiro.

## Mapa da lei

| Lei                                                                                                | O que pede ao Kayé                                                                                                                                                                                                                                                   | Onde está tratado                                                                                                                                 |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lei n.º 22/11, de 17 de junho (Proteção de Dados Pessoais)                                         | Consentimento livre, específico e informado; recolher só o necessário; informar para quê, quanto tempo e com quem; direitos de acesso, correção, apagamento e oposição; segurança; regras para transferências para fora de Angola; notificação ou autorização da APD | Política de privacidade, secções 1 a 16; consentimentos guardados com versão (`consents`); exportar e apagar na app                               |
| Lei n.º 23/11, de 20 de junho (Comunicações Eletrónicas e Serviços da Sociedade da Informação)     | O prestador identifica-se; comunicações não solicitadas só com consentimento prévio; contratos por via eletrónica                                                                                                                                                    | Termos, secções 1 e 14; consentimento por canal e por tipo; link de "deixar de receber" assinado em cada email                                    |
| Lei n.º 7/17, de 16 de fevereiro (Proteção das Redes e Sistemas Informáticos)                      | Proíbe o acesso ilegítimo e a perturbação dos sistemas                                                                                                                                                                                                               | Termos, regras de utilização (secção 9)                                                                                                           |
| Legislação de defesa do consumidor (Lei n.º 15/03 e a que a tenha substituído) e INADEC            | Informação clara sobre preço e condições; direitos que o contrato não pode afastar                                                                                                                                                                                   | Termos, secções 5, 17 e 23: preço antes de pagar, cancelar quando quiser, limites de responsabilidade que respeitam a lei                         |
| Lei sobre a Proteção e Desenvolvimento Integral da Criança e Código Civil (maioridade aos 18 anos) | Menores de 18 anos agem por meio dos representantes legais                                                                                                                                                                                                           | Termos, secção 3; Política, secção 6: com conhecimento do encarregado de educação, sem pagamento, sem promoções, sem perfil público, sem salários, sem pseudónimo nem ranking ([ADR 0033](decisoes/0033-ranking-figurinha-e-preparacao.md)) |
| Direitos de autor e propriedade industrial                                                         | Respeitar licenças de fotos e marcas; proteger a marca Kayé                                                                                                                                                                                                          | Termos, secções 10, 11 e 12                                                                                                                       |

Os números das leis e dos órgãos (APD, INADEC) são os que conhecemos; **confirma-os no Diário da República** antes de os alterares ou de os citares noutros documentos.

## O que os textos prometem (e a app tem de cumprir)

Cada promessa abaixo está nos textos e tem de continuar verdadeira. Se mudares o comportamento, muda o texto e sobe a versão.

| Promessa                                                                                                             | Como a app a cumpre                                                                                        |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Pedir só nome próprio, ano de nascimento, província e escolaridade (e, só se a pessoa quiser, o curso que faz agora) | `Profile` em `state/userStore.ts` (`studying` é opcional)                                                  |
| A foto e a capa ficam no aparelho (salvo a foto escolhida para a página do cartão)                                                                               | `toAccount()` tira-as; o servidor também; `PublicPagePanel` só envia uma cópia pequena a pedido                                                                   |
| Menores: sem perfil público, sem salários, sem promoções, sem pagamento                                              | `useShowsSalaries`, `usePlus().promotable`, `Consents::allows` (marketing só a maiores)                    |
| Apagar a conta apaga tudo de vez                                                                                     | `DELETE /api/v1/me`                                                                                        |
| Descarregar uma cópia dos dados                                                                                      | `GET /api/v1/me/export`                                                                                    |
| Inscrições nas sessões em grupo: só a conta e a sessão; vão com a conta e vêm no "Descarregar os meus dados"; o mentor só vê quantas são | `GroupSessionRegistration`, `Accounts::export` |
| Entrevistas enviadas cifradas e apagadas ao fim de 12 meses                                                          | `Interview::KEPT_MONTHS`, `model:prune`                                                                    |
| CVs enviados a mentores cifrados, sem contacto nem ligações, apagados ao fim de 12 meses                             | `CvSubmission::KEPT_MONTHS`, `model:prune`                                                                 |
| Registos técnicos apagados ao fim de 14 dias                                                                         | Configuração dos logs                                                                                      |
| O Sentry nunca recebe dados pessoais                                                                                 | `send_default_pii = false`                                                                                 |
| Responder a pedidos de dados em 30 dias                                                                              | Compromisso do texto: tem de haver quem leia `ola@kayeangola.com`                                          |
| Cópias de segurança até 30 dias                                                                                    | Cópias da Hostinger e cópia semanal fora dela ([infraestrutura.md](infraestrutura.md#cópias-de-segurança)) |

### A acrescentar: o pseudónimo do ranking ([ADR 0033](decisoes/0033-ranking-figurinha-e-preparacao.md))

O Ranking Kayé traz o **primeiro dado público escolhido pela pessoa**: o pseudónimo, só de maiores. Até agora nada do que a pessoa dá é público (a página do cartão só mostra o que ela escolheu partilhar por ligação, [ADR 0014](decisoes/0014-pagina-publica-do-cartao.md)). Quando o código chegar (prompts 2 e 4 de [prompts-ranking-e-preparacao.md](prompts-ranking-e-preparacao.md)), a Política de privacidade passa a dizer, nas três línguas, e sobe a `LEGAL_VERSION`:

- o que é público: o pseudónimo e a pontuação da semana, só para quem está na mesma liga; nunca o nome, a foto, a província ou a idade;
- que é opcional (sem pseudónimo, a pessoa não entra no ranking, mas continua com o seu XP), que se muda no máximo uma vez a cada 30 dias e que apagar a conta o apaga, com os pontos;
- que os menores não têm pseudónimo, não entram no ranking e não aparecem em lado nenhum;
- os lembretes de estudo: à hora que a pessoa escolheu, no máximo um por dia, nunca entre as 22h e as 7h, com o consentimento por canal que já existe.

Nessa altura, estas promessas passam para a tabela acima:

| Promessa | Como a app a cumpre |
| --- | --- |
| Só maiores têm pseudónimo e entram no ranking, que mostra só o pseudónimo e a pontuação | `PUT /api/v1/me/pseudonym` recusa (403) a menores e a quem não tem ano de nascimento, e o servidor apaga o pseudónimo se o ano passar a dizer que não é maior (`Accounts::syncProfile`; teste `DailyChallengeTest`). A API do ranking chega no prompt 3 |
| Apagar a conta apaga o pseudónimo e os pontos | `DELETE /api/v1/me` apaga a linha de `users` (com o pseudónimo), `point_events` e `challenge_answers` (`Accounts::delete`); a exportação inclui os pontos |

## Como mudar os textos

1. Edita `terms.ts` ou `privacy.ts`, nas três línguas, com os mesmos blocos.
2. Sobe `LEGAL_VERSION` em `apps/web/src/data/legalVersion.ts` (a data da nova versão). Cada consentimento regista a versão que a pessoa aceitou.
3. Se a mudança for importante, a app pede à pessoa que aceite outra vez e os textos prometem 30 dias de aviso nos Termos: avisa antes de publicar.
4. Corre `npm run check`.

A identificação de quem opera o Kayé preenche-se em `apps/web/src/data/operator.ts` (`name`, `nif` e `address`). Enquanto o nome estiver vazio, os textos dizem só «Kayé».

## O que falta e só tu podes fazer

| #   | O quê                                                                                                                                                                                                     | Porquê                                                                                                                               |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Constituir (ou decidir) a entidade que opera o Kayé e preencher `data/operator.ts` com a denominação, o NIF e a sede                                                                                      | A lei da sociedade da informação pede que o prestador se identifique; os Termos são um contrato e precisam de uma parte identificada |
| 2   | Falar com a **Agência de Proteção de Dados (APD)**: ver se é preciso notificar ou pedir autorização para tratar estes dados, e para as transferências para fora de Angola (Hostinger, Google, Sentry)     | A Lei n.º 22/11 exige-o em certos casos, e só a APD diz como se faz hoje                                                             |
| 3   | Confirmar onde ficam os servidores da Hostinger e com que garantias, e atualizar a secção «Transferências para fora de Angola» se fores ao detalhe                                                        | Os textos dizem «fora de Angola»; a APD pode pedir o país                                                                            |
| 4   | Escolher o meio de pagamento do Plus (Multicaixa Express, Unitel Money…) e o prestador; depois, acrescentar o nome dele à secção «Com quem partilhamos» e confirmar emissão de fatura e imposto aplicável | Os Termos prometem preço com impostos incluídos e o prestador de pagamento tem de constar                                            |
| 5   | Decidir se o Plus abre a menores com o encarregado de educação (hoje não)                                                                                                                                 | Hoje os menores ficam fora, com tudo aberto                                                                                          |
| 6   | Verificar os termos de uso de cada site de onde recolhemos vagas e notícias ([fontes-de-vagas.md](fontes-de-vagas.md))                                                                                    | Os Termos não podem prometer o que as fontes não permitem                                                                            |
| 7   | Responder a pedidos em `ola@kayeangola.com` em 30 dias, e saber o que fazer quando alguém pedir para apagar os dados fora da app                                                                          | É uma promessa dos textos                                                                                                            |
| 8   | Ter um plano para uma violação de dados (quem avisa a APD e as pessoas)                                                                                                                                   | Prometemos avisar; [seguranca.md](seguranca.md#resposta-a-incidentes) tem o procedimento                                             |
| 9   | Pedir a um advogado angolano uma revisão curta destes textos antes de cobrar o Plus                                                                                                                       | Cláusulas de limitação de responsabilidade e de foro só têm valor se a lei as aceitar                                                |
