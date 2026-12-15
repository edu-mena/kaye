# Google Play: as respostas a todos os formulários

Para o Eduardo, ao preencher a Play Console, de cima para baixo. Cada pergunta tem a resposta que o código confirma (as fontes estão no fim de cada parte). O que a Console mostra em inglês está em inglês, pronto a colar; o resto é explicação para ti.

A ficha (nome, descrições, imagens) e os passos para publicar estão em [play-store.md](play-store.md). Se a app passar a recolher um dado novo, a mostrar outro tipo de anúncio ou a pedir uma permissão nova, muda aqui e na Console.

**Regra de ouro:** responde só o que é verdade hoje. A Google compara as respostas com o que a app faz, e uma resposta errada pode suspender a app. Onde falta um facto que só tu tens, está `[PREENCHER]`.

## 0. O que só tu sabes

| Quando a Console pedir | Resposta |
| --- | --- |
| Tipo de conta de programador | Pessoal ou organização. Pessoal nova: 12 testadores durante 14 dias seguidos |
| Nome do programador, morada, telefone | Os teus (ficam públicos o email e o nome; a morada só aparece em certas lojas) `[PREENCHER]` |
| Email público de contacto | `ola@kayeangola.com` |
| Conta Google de teste para os revisores | `revisao@kayeangola.com`, uma conta Google normal (nunca de equipa). A palavra-passe escreve-se só na Console, nunca aqui nem no repositório |
| Emails dos 12 testadores | `[PREENCHER]` |
| Número de testadores, datas do teste, o que disseram | Os verdadeiros. Não inventes números |

## 1. Resumo: cada tarefa da Console numa linha

| Tarefa (*App content*) | Resposta |
| --- | --- |
| Política de privacidade | `https://kayeangola.com/privacidade` |
| Acesso à app | Parte precisa de conta Google. Instruções na [parte 3](#3-acesso-à-app-app-access) |
| Anúncios | **Sim** (anúncios de instituições e mentores, sem rede de publicidade) |
| Classificação de conteúdo | Educação/referência, interação entre utilizadores: sim. [Parte 5](#5-classificação-de-conteúdo-iarc) |
| Público-alvo | 13–15, 16–17 e 18+; não atrai crianças |
| Segurança dos dados | Recolhe, não partilha, cifrado em trânsito, apagável. [Parte 7](#7-segurança-dos-dados-data-safety) |
| ID de publicidade | **Não** usa |
| App do Governo | **Não** |
| Funcionalidades financeiras | **Nenhuma** |
| Apps de saúde | **Nenhuma** |
| App de notícias | **Não** |
| Conteúdo gerado por IA | Sem funcionalidade de IA para a pessoa ([parte 9](#9-outras-declarações)) |
| Eliminação de conta | `https://kayeangola.com/eliminar-conta` |
| Preço | **Grátis** |
| Países | Angola, no mínimo `[PREENCHER]` |
| Permissões sensíveis | **Nenhuma** a declarar ([parte 9](#9-outras-declarações)) |

## 2. Política de privacidade

URL: `https://kayeangola.com/privacidade`. Abre sem conta, em pt, en e fr, e diz: que dados, para quê, com quem, quanto tempo, os direitos, os menores, a eliminação e o contacto. A versão em vigor é de 15/12/2026. Antes de submeter, confirma no telemóvel que a página abre.

## 3. Acesso à app (*App access*)

Escolhe **"All or some functionality is restricted"** e junta as instruções:

```text
Kayé is a career guidance app. Most of it works without an account: Explore (careers, courses, institutes, companies, market, opportunities, news), the tests, and the Kursos and exercises can be opened right after the first launch.

An account is needed to save progress, write comments, appear in the weekly ranking and sync between devices. Sign-in is with Google only (no password in the app).

Test account for review:
  Google account: revisao@kayeangola.com
  Password: [PASSWORD]
This account has no two-step verification. If Google asks to confirm a new device, please use the recovery option we added to the account: [TELEMÓVEL OU EMAIL DE RECUPERAÇÃO].

To sign in: open the app, tap the "Eu" tab (bottom right; "Me" if the phone is in English), tap the "Entrar com Google" button ("Sign in with Google") on the account card and choose the account. The app follows the phone's language (Portuguese, English or French). The first time, the app asks for first name, birth year, province and education level, and for acceptance of the Terms and Privacy Policy.

Where to find the main features:
  Today: continue a Kurso, daily challenge, deadlines.
  Practice: Kursos, Preparation, tests, practice, access exams, interviews, simulations.
  Explore: search, careers, courses, institutes, companies, market, opportunities, news.
  Me: profile, plan, CV, deadlines, ranking, settings and "Delete my data".

The app sells nothing and has no purchases; there are no paid features inside it.
```

Antes de submeter: entra tu na app com essa conta num telemóvel, para o Google não pedir uma confirmação que a equipa de revisão não consegue dar. Desliga a verificação em dois passos nessa conta de teste, ou deixa um método de recuperação que consigas atender durante a revisão.

## 4. Anúncios (*Ads*)

Resposta: **Yes, my app contains ads.**

Se perguntarem do que se trata, é esta a descrição:

```text
Kayé shows announcements published by schools, institutes and mentors on career pages (for example, a course or an open day). They are labelled "Anúncio" and show the advertiser and an end date. There is no advertising network, no advertising SDK, no tracking and no personalised targeting. Nothing paid changes the order of results or recommendations. Users under 18 only see announcements from institutions, never from individual mentors.
```

Fonte: `features/ads/`, `AdController` (`?minor=1`), [seguranca.md](seguranca.md).

## 5. Classificação de conteúdo (IARC)

Email: `ola@kayeangola.com`. Categoria: **All other app types** (não é jogo, rede social nem loja).

| Pergunta do questionário | Resposta |
| --- | --- |
| Violência (em qualquer forma, realista ou de fantasia) | Não |
| Sangue ou conteúdo gráfico | Não |
| Medo ou conteúdo assustador | Não |
| Conteúdo sexual ou nudez | Não |
| Linguagem imprópria | Não (os comentários passam por um filtro automático que recusa palavrões) |
| Drogas, álcool ou tabaco: referências ou uso | Não |
| Jogos de azar, reais ou simulados | Não |
| Os utilizadores podem interagir ou trocar conteúdo? | **Sim**: comentários nas simulações (denúncia, bloqueio, filtro e moderação), pseudónimo no ranking |
| A app partilha a localização do utilizador com outros? | Não |
| A app partilha informação pessoal com terceiros? | Não |
| Permite compras digitais? | Não |
| Dá acesso livre à Internet ou é um browser? | Não (as ligações externas abrem fora da app) |
| Conteúdo gerado por IA ou chatbot com o utilizador? | Não |

A classificação sai do questionário: não se escolhe. Espera algo como "Todos" ou "12+" por causa da interação entre utilizadores. Se a Google devolver uma idade mais alta, aceita-a.

## 6. Público-alvo e conteúdo (*Target audience*)

| Ecrã | Resposta |
| --- | --- |
| Faixas etárias | **13–15, 16–17 e 18 ou mais.** Nenhuma abaixo dos 13 |
| A ficha ou a app atrai crianças sem querer? | **Não**: o conteúdo é de carreiras, cursos e candidaturas; sem personagens ou jogos infantis |
| App de famílias (*Designed for Families*) | Não participa |
| Anúncios a menores | Sem personalizados. Só instituições (`?minor=1`) |

A app pede o ano de nascimento ao criar o perfil e só deixa escolher quem tem 14 anos ou os faz este ano (`MIN_AGE = 14`). Os menores de 18 ficam com: sem perfil público, sem relatos de salário, sem marketing, sem pseudónimo e sem ranking, e declaram que o encarregado de educação tem conhecimento. Sem ano de nascimento, a pessoa conta como menor.

Se a Console disser que o grupo 13–15 ou 16–17 obriga à política de Famílias num dos teus países, **não submetas** e fala comigo.

## 7. Segurança dos dados (*Data safety*)

### Perguntas gerais

| Pergunta | Resposta |
| --- | --- |
| A app recolhe ou partilha algum tipo de dados do utilizador? | Sim |
| Todos os dados são cifrados em trânsito? | **Sim** (HTTPS em todos os pedidos) |
| Os utilizadores podem pedir que os dados sejam apagados? | **Sim** |
| Como se cria conta? | **OAuth** (login Google) |
| Link para pedir a eliminação | `https://kayeangola.com/eliminar-conta` |
| Pode pedir-se que se apague só parte dos dados? | Sim, por email (diz-se na mesma página) |
| Segue as Famílias (*Families policy*)? | Não |
| Revisão de segurança independente? | **Não.** Não declares uma que não existe |
| Dados tratados só de forma efémera? | Nenhum |

### Partilha: nenhuma

A Hostinger (alojamento), a Google (entrada) e o Sentry (erros técnicos, sem dados pessoais) tratam dados **em nosso nome** (prestadores de serviços): a Google não os conta como partilha. O que a pessoa publica ou envia por iniciativa própria (página pública do cartão, entrevista, CV para um mentor) também não. Resposta: **não partilha nenhum dado**.

### Dados recolhidos

Para cada tipo: *Collected* = sim, *Shared* = não, *Ephemeral* = não.

| Categoria → tipo | O quê, exatamente | Obrigatório? | Finalidades | Porquê |
| --- | --- | --- | --- | --- |
| Personal info → **Name** | Nome da conta Google; primeiro nome do perfil | Opcional | App functionality, Account management | Mostrar o nome nos comentários e no perfil |
| Personal info → **Email address** | Email da conta Google | Opcional | Account management, Developer communications | Entrar, e os avisos que a pessoa aceitou |
| Personal info → **User IDs** | Identificador Google e id da conta Kayé | Opcional | Account management | Saber quem é quando volta |
| Personal info → **Phone number** | WhatsApp, só se a pessoa o puser no CV, no cartão público ou num pedido | Opcional | App functionality | Contacto no CV e no cartão |
| Personal info → **Other info** | Ano de nascimento, província, escolaridade, curso que faz agora | Opcional | App functionality, Personalization | Recomendar cursos, saber se é menor |
| Photos and videos → **Photos** | A foto, só se escolher mostrá-la na página pública do cartão | Opcional | App functionality | Cartão público |
| App activity → **App interactions** | Progresso, resultados, pontos, último dia de uso | Opcional | App functionality, Personalization, Analytics | Retomar, ranking, contar utilizadores ativos |
| App activity → **In-app search history** | Pesquisas recentes guardadas na conta | Opcional | App functionality, Personalization | Repetir uma pesquisa |
| App activity → **Other user-generated content** | CV, comentários, respostas de entrevistas, respostas do questionário | Opcional | App functionality, Analytics | O conteúdo da própria pessoa |
| App activity → **Other actions** | Pessoas bloqueadas nos comentários | Opcional | App functionality | Esconder quem a pessoa bloqueou |
| App info and performance → **Crash logs** e **Diagnostics** | Erros técnicos da app, sem nome, email nem texto da pessoa | Obrigatório | Analytics | Corrigir falhas |

### O que não se recolhe

Localização (a província é escrita pela pessoa; não se lê o GPS nem a rede), contactos, ficheiros e documentos (o CV em PDF que a pessoa carrega é lido no aparelho e não sai de lá), mensagens, áudio, calendário, dados financeiros, de saúde ou de fitness, identificadores do aparelho e ID de publicidade. A foto e a capa do perfil também ficam no telemóvel, salvo a foto escolhida para o cartão público. Os dados biométricos nunca chegam à app: a permissão `USE_BIOMETRIC` vem do armazenamento seguro do Android e só protege a chave do aparelho.

O endereço IP serve só para segurança e para a prova do consentimento (guardado sem o último número). Se o formulário o pedir, declara-o em "Other data", finalidade **Fraud prevention, security, and compliance**.

Fontes: [seguranca.md](seguranca.md), [legal.md](legal.md), Política de privacidade, `Accounts::export`.

## 8. Eliminação de conta

| Pergunta | Resposta |
| --- | --- |
| Na app | Eu → Configurações → "Apagar os meus dados" → confirmar (apaga a conta e os dados no servidor e no aparelho) |
| Fora da app | `https://kayeangola.com/eliminar-conta` (entra-se no site com a mesma conta Google, ou escreve-se para `ola@kayeangola.com`) |
| Prazo | Imediato na app e no site; por email, 30 dias |
| O que fica | Entrevistas e CVs enviados para feedback (não ligados à conta; 12 meses), lista de espera e ideias até pedirem a remoção, cópias de segurança 30 dias, registos técnicos 14 dias |

## 9. Outras declarações

| Declaração | Resposta | Porquê |
| --- | --- | --- |
| ID de publicidade (*Advertising ID*) | **Não** | O APK só pede `INTERNET` e `USE_BIOMETRIC`; nenhuma biblioteca de anúncios nem de análise |
| App do Governo | **Não** | O Kayé é privado. A ficha diz que não representa o Governo nem instituições, e que se confirmem os prazos na fonte oficial |
| Funcionalidades financeiras | **Nenhuma** | Mostra propinas e salários típicos como informação, sem empréstimos, pagamentos ou carteiras |
| Apps de saúde | **Nenhuma** | Há carreiras da saúde no catálogo, mas a app não faz diagnóstico, nem acompanha saúde |
| App de notícias | **Não** | "Novidades" é uma parte pequena, com ligação à fonte |
| COVID-19 | Não se aplica | |
| Conteúdo gerado por IA | **Sem funcionalidade de IA para o utilizador** | Não há chat nem geração de texto na app. No servidor, a IA só pode resumir notícias públicas e preparar propostas para o catálogo, que a equipa revê; confirma em Painel → Definições se a chave da IA está ligada |
| Permissões sensíveis (SMS, chamadas, localização, câmara, microfone, contactos, ficheiros em segundo plano, acessibilidade, serviços em primeiro plano, alarmes exatos) | **Nenhuma** | O APK declara `INTERNET`, `USE_BIOMETRIC` e `USE_FINGERPRINT` (armazenamento seguro). A partilha e os PDFs usam o seletor e a partilha do Android, sem pedir acesso a ficheiros |
| Notificações | Não pede `POST_NOTIFICATIONS` | A app não envia notificações; os avisos vão por email |
| `QUERY_ALL_PACKAGES`, VPN, SMS | Não se aplica | |
| Criptografia (leis de exportação dos EUA) | Aceita: só HTTPS e o armazenamento do sistema | |
| API alvo | 36 (a atual) | |

## 10. Conteúdo gerado por utilizadores (UGC)

A Google pede, para quem tem conteúdo de utilizadores: termos aceites antes de escrever, definição do que é proibido, moderação, e denunciar e bloquear. Se a revisão perguntar:

```text
User-generated content in Kayé is limited to short text comments on job simulations, a weekly-ranking pseudonym (adults only) and the user's own CV.

Before creating an account, every user accepts the Terms of Use and the Privacy Policy; the Terms prohibit insults, harassment, personal contact details, links and spam.

Protection:
- Automatic filter before publishing: comments with swearing, phone numbers, emails or links are refused.
- Users can report any comment; three reports hide it until the team reviews it.
- Users can block the author of a comment from the comment itself; the blocked author's comments disappear for that user, and a list lets them unblock.
- The author can delete their own comment at any time.
- Comments from users under 18 show only the first name; minors have no public profile, no pseudonym and no ranking.
- Staff with a moderator role can hide or remove comments and close accounts; every action is logged.
```

Fontes: `CommentController`, `CommentFilter`, `CommentsTest`, [seguranca.md](seguranca.md). Limite: o pseudónimo do ranking só tem filtro, não tem denúncia nem bloqueio; se a Google o apontar, acrescenta-se.

## 11. Pagamentos e compras

Se a revisão perguntar por pagamentos:

```text
The app has no in-app purchases, no subscriptions, no prices, no payment buttons and no links to pay. Kayé Plus, a separate plan, is not sold in the app and the app never mentions how or where to buy it. Everything in the app is available to every account; the only limits (for example, one Kurso topic a day) are explained with neutral text and never point to a payment. There is no payment method in the app.
```

Fonte: [ADR 0036](decisoes/0036-app-android-so-de-consumo.md), testado em CI (nenhum ecrã da app mostra preço, "Plus" nem ligação para pagar).

## 12. Menores de 18 anos

Se a Google perguntar como os protegem (a faixa 13–17 está no público-alvo):

```text
Kayé accepts people from 14. At sign-up it asks only birth year (never the full date), first name, province and education level. Under-18 profiles are never public; they never see salaries or promotions, receive no marketing, have no pseudonym or ranking, and cannot report salaries. They confirm that a parent or guardian knows they use the app. A person with no birth year is treated as a minor. Institutions never receive individual data, only counts of 5 or more people. No advertising SDK, no tracking, no personalised ads. A parent can ask to see, correct or delete a minor's data at ola@kayeangola.com, and the account can be deleted at once from the app.
```

Fontes: [legal.md](legal.md), [seguranca.md](seguranca.md#dados-pessoais-e-menores).

## 13. Definições da loja e preços

| Campo | Resposta |
| --- | --- |
| Categoria da app | **Education** |
| Tipo | App (não jogo) |
| Etiquetas | As que existirem para educação, carreira e aprendizagem (até 5) |
| Email, site | `ola@kayeangola.com`, `https://kayeangola.com` |
| Telefone | Opcional: deixa em branco |
| Preço | **Free** (não passa a paga depois) |
| Países | Angola `[mais os que quiseres]` |
| Políticas de conteúdo e leis de exportação dos EUA | Aceitar |
| Marketing externo | Deixa como está |

### Notas da versão (*What's new*, até 500 caracteres)

```text
<pt-PT>
Primeira versão do Kayé: explora carreiras, cursos, empresas e oportunidades, treina com testes e Kursos, e faz o teu plano e o teu CV. Entra com a conta Google para guardares o progresso.
</pt-PT>
<en-US>
First release of Kayé: explore careers, courses, companies and opportunities, practise with tests and Kursos, and build your plan and your CV. Sign in with Google to save your progress.
</en-US>
<fr-FR>
Première version de Kayé : explore les métiers, les cours, les entreprises et les opportunités, entraîne-toi avec des tests et des Kursos, et prépare ton plan et ton CV. Connecte-toi avec Google pour garder ta progression.
</fr-FR>
```

## 14. Teste fechado e pedido de acesso à produção

Numa conta pessoal nova, a produção só abre depois de 12 testadores terem a app durante 14 dias seguidos. O pedido tem três partes. **Escreve os factos verdadeiros** (quantas pessoas, o que disseram, o que mudaste): a Google lê estas respostas.

**1. Sobre o teste**

| Pergunta | Como responder |
| --- | --- |
| Como recrutaste os testadores? | Quem foram e onde os encontraste (por exemplo, jovens de escolas e grupos de WhatsApp que acompanhas) `[PREENCHER]` |
| Quantos testaram, durante quanto tempo? | Os números do painel da Console `[PREENCHER]` |
| Que feedback recebeste? | O que disseram de verdade, bom e mau `[PREENCHER]` |
| O que mudaste por causa deles? | Só mudanças reais `[PREENCHER]` |

**2. Sobre a app**

```text
Kayé helps young people in Angola choose a career and a course: it explains what each profession involves, which studies and institutions lead to it, what the job market asks for, and gives short courses, exam and interview practice, a study plan and a CV maker. It is aimed at secondary-school students, university applicants and first-job seekers in Angola, in Portuguese, English and French. The web version (kayeangola.com) is already public; the app uses the same content and accounts.
```

| Pergunta | Resposta |
| --- | --- |
| Quantas instalações esperas no primeiro ano? | Um número que consigas justificar `[PREENCHER]` |
| Que valor dá a quem a usa? | O texto acima |

**3. Preparação para produção**

```text
Before applying we ran a closed test with [N] people for [N] days, fixed the problems they found, checked sign-in and account deletion on real devices, and completed the Data safety, content rating, ads and target audience forms. Every change reaches production only after automated tests, security scans and a staging deploy.
```

## 15. Se a Google recusar ou pedir mais

Mensagens prontas. Responde sempre pela Console, com factos e, se ajudar, capturas ou um vídeo curto.

| Motivo provável | Resposta |
| --- | --- |
| Não conseguem entrar | "The test account in App access is revisao@kayeangola.com. Sign-in is Google only: Me → Sign in with Google. Please see the steps in App access. We have verified this account on a device today." Confirma tu o acesso antes |
| Falta bloquear ou denunciar | Parte 10: cada comentário tem "Denunciar" e "Bloquear" ("Report" e "Block" em inglês) |
| Ficha com preço ou "grátis" | A ficha não fala de preço; verifica as imagens e a descrição e tira o que sobrar |
| Políticas de dados desencontradas | A política está na versão de 15/12/2026, a Data safety diz o mesmo; aponta a secção da política que cobre o ponto |
| Idade e menores | Parte 12 |
| Ícone ou imagens enganadoras | O ícone e as imagens são do próprio produto (`docs/play-store/`) |
| Parece uma app do Governo | A ficha e a Política dizem que o Kayé é privado e não representa o Governo; cada prazo tem a ligação à fonte oficial |
| Funcionalidade que só existe no site | A app só mostra o que tem; o que é só do site não aparece na app |

## 16. Lista antes de carregar "Enviar para revisão"

- [ ] A conta de teste entra na app num telemóvel real e não pede nada extra.
- [ ] A política (`/privacidade`) e a página de eliminação (`/eliminar-conta`) abrem num telemóvel, sem conta.
- [ ] A Data safety bate com esta lista, e todas as perguntas da parte 1 estão em "Concluído".
- [ ] O AAB carregado é o mais recente (ícone do Kayé, `versionCode` a subir).
- [ ] A SHA-1 da chave da Google está no Google Cloud (login funciona na versão da loja).
- [ ] As capturas não mostram preços, "Plus" nem pessoas reais.
- [ ] Os 12 testadores aceitaram o convite e têm a app instalada há 14 dias.
- [ ] Respondeste às mensagens da Google em 7 dias.
