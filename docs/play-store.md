# Google Play: ficha, formulários e passos

O que se escreve na Play Console para publicar a app `ao.kaye.app` ([ADR 0036](decisoes/0036-app-android-so-de-consumo.md)). Se a app passar a recolher um dado novo, a mostrar outro tipo de anúncio ou a mudar de funcionalidades, atualiza este ficheiro e a Play Console.

Regra da ficha: não fala de preço nem de pagamento, e diz "jovens", sem intervalo de idades.

## Ficha

Categoria: **Educação**. Contacto: `ola@kayeangola.com`. Site: `https://kayeangola.com`. Política de privacidade: `https://kayeangola.com/privacidade`.

### Português (pt-PT, idioma por omissão)

**Nome** (máx. 30)

```text
Kayé: carreira e estudos
```

**Descrição curta** (máx. 80)

```text
Carreiras, cursos e treino para jovens em Angola decidirem o próximo passo.
```

**Descrição completa** (máx. 4000)

```text
Que profissão combina contigo? Onde se aprende? O que é preciso para lá chegar? O Kayé ajuda jovens em Angola a responder a estas perguntas, um passo de cada vez.

EXPLORAR
• Carreiras: o que se faz, o que se estuda e que caminhos existem
• Cursos, institutos e universidades em Angola
• Empresas e mercado de trabalho
• Bolsas, estágios e outras oportunidades, com prazos e ligação para a fonte
• Novidades

PRATICAR
• Testes vocacionais e de aptidão
• Kursos curtos, ao teu ritmo
• Preparação para a universidade e o trabalho
• Treino psicotécnico e perguntas de exames de acesso
• Perguntas de entrevista e simulações de profissões

O TEU PERCURSO
• O que fazer hoje: continuar o Kurso, o desafio do dia e os prazos próximos
• O teu plano, passo a passo
• O teu CV em PDF
• Ranking do desafio do dia, com pseudónimo (só para maiores de 18 anos)

Podes explorar sem conta. Com a tua conta Google, o que fazes fica guardado e passa para outros aparelhos. O que já viste continua a abrir sem rede.

O Kayé está em português, inglês e francês; alguns conteúdos existem só em português.

O Kayé é uma iniciativa privada. Não representa o Governo de Angola nem nenhuma instituição de ensino ou empresa, e não garante vagas, bolsas nem emprego. Confirma sempre os prazos na fonte oficial.
```

### English (en-US)

**Name**

```text
Kayé: careers and study
```

**Short description**

```text
Careers, courses and practice to help young people in Angola choose what's next.
```

**Full description**

```text
Which job suits you? Where can you learn it? What does it take to get there? Kayé helps young people in Angola answer these questions, one step at a time.

EXPLORE
• Careers: what people do, what they study and which paths exist
• Courses, institutes and universities in Angola
• Companies and the job market
• Scholarships, internships and other opportunities, with deadlines and a link to the source
• News

PRACTISE
• Career and aptitude tests
• Short Kursos, at your own pace
• Preparation for university and work
• Psychometric practice and admission exam questions
• Interview questions and job simulations

YOUR PATH
• What to do today: continue your Kurso, the daily challenge and coming deadlines
• Your plan, step by step
• Your CV as a PDF
• A ranking for the daily challenge, under a pseudonym (18 and over only)

You can explore without an account. With your Google account, your progress is saved and follows you to other devices. What you have already seen still opens offline.

Kayé is available in Portuguese, English and French; some content is in Portuguese only.

Kayé is a private initiative. It does not represent the Government of Angola or any school or company, and it does not guarantee places, scholarships or jobs. Always confirm deadlines at the official source.
```

### Français (fr-FR)

**Nom**

```text
Kayé : métiers et études
```

**Description courte**

```text
Métiers, cours et entraînement pour les jeunes en Angola qui choisissent.
```

**Description complète**

```text
Quel métier te convient ? Où l'apprendre ? Que faut-il pour y arriver ? Kayé aide les jeunes en Angola à répondre à ces questions, une étape à la fois.

EXPLORER
• Métiers : ce qu'on y fait, ce qu'on étudie et les chemins possibles
• Cours, instituts et universités en Angola
• Entreprises et marché du travail
• Bourses, stages et autres opportunités, avec les dates limites et un lien vers la source
• Actualités

S'ENTRAÎNER
• Tests d'orientation et d'aptitude
• Des Kursos courts, à ton rythme
• Préparation à l'université et au travail
• Entraînement psychotechnique et questions d'examens d'entrée
• Questions d'entretien et simulations de métiers

TON PARCOURS
• Quoi faire aujourd'hui : reprendre ton Kurso, le défi du jour et les dates proches
• Ton plan, étape par étape
• Ton CV en PDF
• Un classement du défi du jour, sous pseudonyme (à partir de 18 ans)

Tu peux explorer sans compte. Avec ton compte Google, ta progression est enregistrée et te suit sur d'autres appareils. Ce que tu as déjà vu s'ouvre aussi sans réseau.

Kayé est disponible en portugais, anglais et français ; certains contenus n'existent qu'en portugais.

Kayé est une initiative privée. Elle ne représente ni le gouvernement angolais ni aucune école ou entreprise, et ne garantit ni places, ni bourses, ni emploi. Confirme toujours les dates à la source officielle.
```

### Imagens (falta fazer)

| Imagem | Tamanho | Estado |
| --- | --- | --- |
| Ícone da loja | 512 × 512, PNG | Há `apps/web/public/pwa-512.png`; confirmar que serve |
| Ícone da app no telemóvel | `apps/web/android/app/src/main/res/mipmap-*` | **Ainda é o ícone padrão do Capacitor: trocar antes de publicar** |
| Imagem de destaque | 1024 × 500 | Falta |
| Capturas de telemóvel | 2 a 8, de 9:16 | Falta: Hoje, Praticar, Explorar, uma carreira, o CV |

As capturas também não podem mostrar preços, "Plus" nem dados de uma pessoa real.

## Conteúdo da app (*App content*)

| Pergunta | Resposta |
| --- | --- |
| Política de privacidade | `https://kayeangola.com/privacidade` |
| Acesso à app | Parte precisa de conta. Entra-se com Google. Dá à Google uma conta Google de teste criada para isto (a palavra-passe escreve-se só na Play Console) e as instruções: "Open the app, tap Me, tap sign in with Google. Exploring works without an account." |
| Anúncios | **Sim**: as páginas das carreiras mostram anúncios de instituições e de mentores, identificados como tal. Sem rede de publicidade e sem rastreadores; a menores, só de instituições |
| ID de publicidade | Não usa |
| Público-alvo | 13–15, 16–17 e 18 ou mais. Nenhum grupo abaixo dos 13. À pergunta se a ficha atrai crianças sem querer: Não |
| App de notícias | Não (as novidades são uma parte pequena) |
| App do Governo | Não |
| Funcionalidades financeiras | Nenhuma |
| Saúde | Nenhuma |

A Kayé aceita pessoas a partir dos 14 anos. Se a Play Console disser que o grupo 13–15 obriga à política de Famílias num dos países escolhidos, não submetas: diz-me.

## Classificação de idades (questionário IARC)

Email: `ola@kayeangola.com`. Categoria: a que não é jogo nem rede social (*All other app types*).

| Pergunta | Resposta |
| --- | --- |
| Violência, medo, sexualidade, linguagem imprópria, drogas, álcool, tabaco | Não |
| Jogo a dinheiro ou simulado | Não |
| Os utilizadores podem interagir ou trocar conteúdo? | **Sim**: comentários (com filtro automático e denúncia) e pseudónimos no ranking |
| Partilha a localização da pessoa com outros? | Não |
| Permite comprar coisas digitais? | Não |
| É um browser ou dá acesso livre à Internet? | Não |

A classificação sai do questionário; não se escolhe.

## Segurança dos dados (*Data safety*)

Fontes: [seguranca.md](seguranca.md), [legal.md](legal.md) e a Política de privacidade.

**Perguntas gerais**

| Pergunta | Resposta |
| --- | --- |
| A app recolhe ou partilha dados? | Sim, recolhe |
| Os dados vão cifrados em trânsito? | Sim (HTTPS) |
| Como se cria conta? | OAuth (Google) |
| Endereço para apagar a conta | `https://kayeangola.com/eliminar-conta` |
| Pode pedir-se que se apague só parte dos dados sem apagar a conta? | Sim, por email (está na mesma página) |

**Partilha: nenhuma.** A Hostinger, o Google (entrada) e o Sentry tratam dados em nosso nome (prestadores de serviços), e o que a pessoa publica ou envia (cartão público, entrevista, CV para um mentor) é por iniciativa dela. A Google não conta nenhum dos dois casos como partilha.

**Recolha.** Nenhum dado é tratado só de forma efémera.

| Categoria e tipo na Play Console | O quê | Obrigatório? | Finalidades |
| --- | --- | --- | --- |
| Informações pessoais: Nome | Nome da conta Google e primeiro nome do perfil | Opcional | Funcionalidade, gestão da conta |
| Informações pessoais: Endereço de email | Email da conta Google | Opcional | Gestão da conta, comunicações do programador |
| Informações pessoais: IDs de utilizador | Identificador do Google e da conta | Opcional | Gestão da conta |
| Informações pessoais: Número de telefone | WhatsApp que a pessoa escreva no CV, no cartão ou num pedido | Opcional | Funcionalidade |
| Informações pessoais: Outras informações | Ano de nascimento, província, escolaridade, curso que faz | Opcional | Funcionalidade, personalização |
| Fotografias e vídeos: Fotografias | A foto, só se a pessoa a puser na página pública do cartão | Opcional | Funcionalidade |
| Atividade na app: Interações | Progresso, resultados, respostas, pontos, último dia de uso | Opcional | Funcionalidade, personalização, analítica |
| Atividade na app: Histórico de pesquisas na app | Pesquisas recentes | Opcional | Funcionalidade, personalização |
| Atividade na app: Outro conteúdo gerado pelo utilizador | CV, comentários, respostas de entrevistas, questionário | Opcional | Funcionalidade, analítica |
| Informações e desempenho da app: Registos de falhas e Diagnóstico | Erros técnicos, sem dados pessoais | Obrigatório | Analítica |

Não se recolhe: localização, contactos, ficheiros, mensagens, áudio, calendário, dados financeiros, de saúde ou IDs do aparelho. O IP serve para segurança e para a prova do consentimento (truncado); se o formulário o exigir, declara-o em "Outros dados", com a finalidade "prevenção de fraude e segurança". O CV em PDF que a pessoa carrega é lido no aparelho e não sai de lá.

## Eliminação da conta

A página pública é `/eliminar-conta` (`apps/web/src/features/legal/deletion.ts`, em pt, en e fr). Na app, o mesmo faz-se em Eu → Configurações → "Apagar os meus dados". A Google exige [os dois caminhos](https://support.google.com/googleplay/android-developer/answer/13327111). Os pedidos por email respondem-se em 30 dias, e apagam-se no painel em *Pessoas*, procurando pelo email completo.

## Por resolver antes de submeter

1. **Bloquear utilizadores.** A [política de conteúdo de utilizadores](https://support.google.com/googleplay/android-developer/answer/9876937) pede denunciar **e bloquear** pessoas e conteúdo. Os comentários têm denúncia, filtro e moderação, mas não há bloquear. Pode levar a uma recusa.
2. **Foto na política de privacidade.** A política diz que a foto do perfil nunca sai do aparelho, mas publicar a página do cartão com foto envia-a ao servidor. Corrigir o texto (nova `LEGAL_VERSION`, [legal.md](legal.md#como-mudar-os-textos)).
3. **Ícone da app** (ver [Imagens](#imagens-falta-fazer)).
4. **Cópias de segurança:** a política diz "até 4 semanas" e guardam-se 30 dias. Acertar na mesma alteração do ponto 2.

## Passos na Play Console

1. **Conta de programador** ([play.google.com/console](https://play.google.com/console)), com a verificação de identidade. Numa conta pessoal nova, a produção só abre depois do [teste fechado](https://support.google.com/googleplay/android-developer/answer/14151465): 12 pessoas durante 14 dias seguidos.
2. **Criar a app:** nome "Kayé: carreira e estudos", idioma pt-PT, tipo App, **grátis** (depois de publicada como grátis, não passa a paga). Aceitar as declarações.
3. **Conteúdo da app:** preencher tudo o que está [acima](#conteúdo-da-app-app-content), a classificação e a segurança dos dados.
4. **Ficha da loja:** textos e imagens; juntar as traduções en-US e fr-FR; categoria e contactos.
5. **Teste interno** (*Testing → Internal testing*): gerar o AAB (`gh workflow run android.yml -f version_name=1.0`), descarregá-lo e carregá-lo. Aceitar a **Assinatura de apps do Google Play**.
6. **Login:** em *Integridade da app → Assinatura de apps*, copiar a SHA-1 da chave da Google e criar no Google Cloud mais um ID de cliente Android com o pacote `ao.kaye.app` ([infraestrutura.md](infraestrutura.md#login-google-na-app-android-google-cloud)). Sem isto, o login falha na app instalada pela loja.
7. **Instalar pelo link de teste** e experimentar: entrar, sair, apagar a conta, PDF do CV, partilhar, abrir sem rede.
8. **Países:** pelo menos Angola.
9. **Teste fechado** (*Closed testing*): juntar os emails das 12 pessoas, enviar-lhes o link e esperar os 14 dias.
10. **Pedir acesso à produção**, responder às perguntas sobre o teste e publicar. A primeira revisão pode demorar vários dias.
