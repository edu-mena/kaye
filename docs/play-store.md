# Google Play: ficha, formulários e passos

O que se escreve na Play Console para publicar a app `ao.kaye.app` ([ADR 0036](decisoes/0036-app-android-so-de-consumo.md)). Se a app passar a recolher um dado novo, a mostrar outro tipo de anúncio ou a mudar de funcionalidades, atualiza este ficheiro, [play-store-respostas.md](play-store-respostas.md) e a Play Console.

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

### Imagens

| Imagem | Tamanho | Ficheiro |
| --- | --- | --- |
| Ícone da loja | 512 × 512 | [play-store/icon-512.png](play-store/icon-512.png) |
| Imagem de destaque | 1024 × 500 | [play-store/feature-1024x500.png](play-store/feature-1024x500.png) |
| Capturas de telemóvel | 1080 × 1920 | [play-store/screens/](play-store/screens/): Hoje, Praticar, Explorar, uma carreira, uma lição e o CV |

O ícone no telemóvel e o ecrã de arranque (`apps/web/android/app/src/main/res/`) saem do mesmo logótipo. Tudo se volta a gerar com [play-store/make-images.mjs](play-store/make-images.mjs) (as instruções estão no topo do ficheiro). As capturas usam uma pessoa inventada e o conteúdo público do site, e não podem mostrar preços, "Plus" nem dados de uma pessoa real. A ficha em inglês e francês pode usar as mesmas capturas.

## Respostas aos formulários

Estão todas, uma a uma, em [play-store-respostas.md](play-store-respostas.md): política de privacidade, acesso à app, anúncios, classificação de idades, público-alvo, segurança dos dados, eliminação da conta, declarações, conteúdo de utilizadores, pedido de acesso à produção e respostas a recusas.

## Antes de submeter

- A [política de conteúdo de utilizadores](https://support.google.com/googleplay/android-developer/answer/9876937) pede denunciar e bloquear. Nos comentários há as duas. O pseudónimo do ranking não tem denúncia nem bloqueio; se a revisão da Google o apontar, junta-se.
- A Política de privacidade e os Termos estão na versão de 15/12/2026. Publica o site (merge no `main`) antes de submeter, para a ficha e a política baterem certo.

## Passos na Play Console

1. **Conta de programador** ([play.google.com/console](https://play.google.com/console)), com a verificação de identidade. Numa conta pessoal nova, a produção só abre depois do [teste fechado](https://support.google.com/googleplay/android-developer/answer/14151465): 12 pessoas durante 14 dias seguidos.
2. **Criar a app:** nome "Kayé: carreira e estudos", idioma pt-PT, tipo App, **grátis** (depois de publicada como grátis, não passa a paga). Aceitar as declarações.
3. **Conteúdo da app:** preencher tudo com [play-store-respostas.md](play-store-respostas.md).
4. **Ficha da loja:** textos e imagens; juntar as traduções en-US e fr-FR; categoria e contactos.
5. **Teste interno** (*Testing → Internal testing*): gerar o AAB (`gh workflow run android.yml -f version_name=1.0`), descarregá-lo e carregá-lo. Aceitar a **Assinatura de apps do Google Play**.
6. **Login:** em *Integridade da app → Assinatura de apps*, copiar a SHA-1 da chave da Google e criar no Google Cloud mais um ID de cliente Android com o pacote `ao.kaye.app` ([infraestrutura.md](infraestrutura.md#login-google-na-app-android-google-cloud)). Sem isto, o login falha na app instalada pela loja.
7. **Instalar pelo link de teste** e experimentar: entrar, sair, apagar a conta, PDF do CV, partilhar, abrir sem rede.
8. **Países:** pelo menos Angola.
9. **Teste fechado** (*Closed testing*): juntar os emails das 12 pessoas, enviar-lhes o link e esperar os 14 dias.
10. **Pedir acesso à produção**, responder às perguntas sobre o teste e publicar. A primeira revisão pode demorar vários dias.
