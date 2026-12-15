import type { LegalDoc } from './LegalDocument'

// Describes what the app does today. Any change to what is collected, why or with whom it is shared is a
// new version: update LEGAL_VERSION (data/legalVersion.ts) and ask people to accept again.
// The Portuguese text is the one that binds; the other languages are a faithful translation of it.

export const PRIVACY: LegalDoc = {
  pt: {
    intro:
      'Que dados pessoais o Kayé trata, para quê, durante quanto tempo, com quem os partilha e o que podes fazer com eles.',
    summary: [
      'Pedimos o mínimo: o primeiro nome, o ano em que nasceste (nunca a data), a província e a escolaridade. Só se quiseres, também o curso que estás a fazer.',
      'Entras com a tua conta Google. Nunca vemos a tua palavra-passe do Google.',
      'Não vendemos dados, não há publicidade nem rastreadores de publicidade. Instituições e empresas nunca recebem dados teus, só números de grupos com 5 ou mais pessoas.',
      'Os dados ficam em servidores fora de Angola, protegidos e ligados por HTTPS. A foto e a capa do perfil ficam no teu aparelho, salvo se publicares a página do cartão e escolheres mostrar a foto.',
      'Menores de 18 anos: perfil nunca público, sem salários, sem promoções, e só com o conhecimento do encarregado de educação.',
      'Podes ver, corrigir, descarregar e apagar os teus dados quando quiseres, na app. Podes queixar-te à Agência de Proteção de Dados.',
    ],
    sections: [
      {
        id: 'responsavel',
        title: 'Quem é o responsável pelo tratamento',
        body: [
          'O responsável pelo tratamento dos teus dados pessoais é o Kayé, a entidade que opera a plataforma kayeangola.com e as aplicações do Kayé{operator}. Tratamos os teus dados nos termos da Lei n.º 22/11, de 17 de junho, da Proteção de Dados Pessoais, e da restante legislação angolana aplicável, incluindo a Lei n.º 23/11, de 20 de junho, das Comunicações Eletrónicas e dos Serviços da Sociedade da Informação.',
          'Para qualquer pedido ou dúvida sobre os teus dados, escreve para {email}. A autoridade que fiscaliza o cumprimento da lei é a Agência de Proteção de Dados (APD).',
        ],
      },
      {
        id: 'ambito',
        title: 'A quem se aplica',
        body: [
          'Esta política aplica-se a quem usa o site e as aplicações do Kayé, tem perfil ou não, e a quem nos deixa o contacto na lista de espera, nos envia uma crítica ou pede feedback de uma entrevista.',
          '«Dados pessoais» é qualquer informação que te identifique ou possa identificar, como o nome, o email ou o que escreves no teu perfil. «Tratar» é recolher, guardar, usar, partilhar ou apagar esses dados.',
        ],
      },
      {
        id: 'dados',
        title: 'Que dados tratamos, para quê e com que base',
        body: [
          'Só tratamos os dados de que precisamos, e só para o que explicamos aqui:',
          [
            'Conta Google: o nome, o email e um identificador da conta, que recebemos do Google quando entras. Servem para criar a tua conta, saber quem és quando voltas e falar contigo. Base: o teu consentimento e a execução do serviço que pediste.',
            'Perfil: o primeiro nome, o ano de nascimento (não a data), a província e a escolaridade (o último nível que concluíste) e, só se quiseres, o curso que estás a fazer agora (o nível, o nome do curso como o escreves e o ano em que estás). Servem para te mostrar cursos perto de ti, o que te falta (e quanto tempo) para cada profissão, contando o curso que já fazes, e saber se tens menos de 18 anos, para te protegermos mais. Base: o teu consentimento.',
            'Respostas e resultados: as respostas ao teste vocacional e às valências, as competências que marcas, os resultados dos treinos e das simulações (notas e resultados, nunca as respostas certas ou erradas pergunta a pergunta) e o desafio do dia. Servem para calcular as profissões que combinam contigo e o teu encaixe. Base: o teu consentimento.',
            'O teu percurso: carreiras, cursos, instituições e empresas que guardas, pesquisas recentes, prazos que lembras, o teu plano, o progresso nos Kursos, a tua sequência de dias, o que ocultaste e as pessoas que bloqueaste nos comentários. Servem para retomares onde ficaste. Base: o teu consentimento.',
            'CV e cartão de visita: o que escreves no teu CV, incluindo o contacto que decidires pôr. O CV é teu e é guardado na tua conta para o usares noutros aparelhos. Só é público o cartão de visita que tu decidires publicar. Base: o teu consentimento.',
            'Entrevistas com feedback: se decidires enviá-las, as respostas que escreveste, a área e a profissão, e os teus dados de contacto e de perfil (nome, ano de nascimento, província, escolaridade, contacto e, se tiveres menos de 18 anos, a confirmação do encarregado de educação). A equipa do Kayé lê-as para te dar feedback. Base: o teu consentimento, dado ao enviar.',
            'Lista de espera, críticas e ideias: o email ou o número de WhatsApp (e o nome, se o deres) e o que nos escreves. Servem para te avisarmos do lançamento ou do Kayé Plus, e para melhorarmos o Serviço. Base: o teu consentimento.',
            'Avisos: se aceitares, enviamos mensagens por email ou por notificações no teu aparelho (lembretes de prazos, novidades). Guardamos o endereço ou a subscrição do teu aparelho para o fazer. Base: o teu consentimento, por canal e por tipo.',
            'Prova dos teus consentimentos: guardamos o que aceitaste, a versão do texto, a data, onde o aceitaste e o teu endereço de internet (IP) truncado, sem o último número, para provar que consentiste. Base: obrigação legal e interesse legítimo em demonstrar o cumprimento da lei.',
            'Dados técnicos: o endereço de internet (IP) e o tipo de aparelho que o servidor vê quando usas o Serviço, e os registos técnicos de erros. Servem para segurança, para evitar abusos e para corrigir falhas. Não guardam nomes, emails nem palavras-passe e apagam-se ao fim de 14 dias. Base: interesse legítimo em manter o Serviço seguro.',
          ],
          'O Kayé Plus, quando existir, vai exigir também os dados necessários ao pagamento (por exemplo, o valor, a data e o meio de pagamento escolhido). Os dados do cartão ou da conta de pagamento ficam com o prestador de pagamento, não connosco.',
        ],
      },
      {
        id: 'nao-recolhemos',
        title: 'O que não recolhemos',
        body: [
          'Não pedimos a tua morada, o número do bilhete de identidade, a data de nascimento completa, a tua localização exata, a lista de contactos do telemóvel, nem dados sobre saúde, religião, origem étnica, vida sexual ou opiniões políticas ou sindicais. Pedimos-te que não os escrevas em campos livres, como o CV, as respostas das entrevistas ou as críticas.',
          'A foto e a capa do teu perfil são cortadas e reduzidas no próprio aparelho e o nosso servidor não as recebe. A única exceção é a página pública do cartão: se escolheres mostrar lá a foto, enviamos uma cópia pequena, que se apaga quando desligas a página.',
          'Se carregares um CV teu em PDF ou colares o texto para o Kayé encontrar competências, o texto é lido só no teu aparelho: não sai de lá, não o guardamos e nunca vai para o Sentry. Só ficam no CV as competências que confirmares.',
        ],
      },
      {
        id: 'consentimento',
        title: 'Consentimento e como o retiras',
        body: [
          'A maior parte do que fazemos baseia-se no teu consentimento: livre, específico, informado e inequívoco. Dás o consentimento ao criar o perfil e, para cada canal de avisos e para cada funcionalidade que o exija, no momento em que o usas.',
          'Podes retirar o consentimento a qualquer momento: o aviso de cada email tem um link para deixares de receber, as Configurações têm os interruptores de cada canal, e podes apagar a conta. Retirar o consentimento não afeta o que foi tratado antes, mas deixamos de tratar os teus dados para esse fim.',
        ],
      },
      {
        id: 'menores',
        title: 'Se tens menos de 18 anos',
        body: [
          'Podes criar um perfil a partir dos 14 anos, com o conhecimento e a autorização do teu encarregado de educação, que declaras ao criar o perfil. Para os menores, tratamos os dados com mais cuidado:',
          [
            'o perfil nunca é público e não há cartão de visita público;',
            'nunca mostramos salários nem pedimos informação sobre salários;',
            'não enviamos promoções nem novidades de marketing, só avisos do serviço, como lembretes de prazos que tu guardaste;',
            'não podem subscrever funcionalidades pagas;',
            'quem não tem ano de nascimento registado é tratado como menor.',
          ],
          'O encarregado de educação pode pedir-nos, em {email}, para ver, corrigir ou apagar os dados do menor, e para retirar a autorização, e nós apagamos a conta.',
        ],
      },
      {
        id: 'aparelho',
        title: 'O que fica no teu aparelho',
        body: [
          'Para funcionar, o Kayé guarda no teu aparelho: o teu progresso (uma cópia local, para funcionar sem internet), a foto e a capa do perfil, a língua, se a barra lateral está minimizada, e o código e as imagens que a app já descarregou (para abrir mais depressa e funcionar sem rede).',
          'A sessão da conta fica num cookie protegido (HttpOnly, só por HTTPS), que só serve para te manter dentro da conta. Na app Android, a sessão é um código guardado, cifrado, no armazenamento seguro do telemóvel. Não usamos cookies de publicidade nem de análise, e não há rastreadores de terceiros.',
          'Podes limpar estes dados nas definições do navegador ou do aparelho, ou apagando os teus dados em Configurações. Se o fizeres sem teres sessão iniciada, perdes o que só estava no aparelho.',
        ],
      },
      {
        id: 'partilha',
        title: 'Com quem partilhamos',
        body: [
          'Não vendemos nem alugamos dados pessoais. As instituições e as empresas que aparecem no Kayé nunca recebem dados individuais: quando mostramos estatísticas, só usamos grupos com 5 ou mais pessoas.',
          'Para prestar o Serviço, usamos prestadores que tratam dados em nosso nome (subcontratantes), com quem temos contratos ou termos que os obrigam a proteger os dados e a usá-los só para o que lhes pedimos:',
          [
            'Alojamento e email (Hostinger): onde correm o site, a base de dados e o envio dos emails do Serviço. Os servidores estão fora de Angola.',
            'Início de sessão (Google): para entrares com a tua conta Google. O Google tem a sua própria política de privacidade.',
            'Deteção de erros técnicos (Sentry): recebe só informação técnica sobre falhas, configurada para nunca incluir dados pessoais.',
            'Notificações no aparelho: os serviços de notificações do teu navegador ou sistema (por exemplo, do Google, da Apple ou da Mozilla) entregam o aviso. Só recebem o texto do aviso e o endereço técnico da tua subscrição.',
            'Pagamentos: quando o Kayé Plus existir, o prestador de serviços de pagamento que escolhermos.',
          ],
          'Podemos ainda comunicar dados a tribunais, autoridades ou outras entidades quando a lei o exigir ou quando for necessário para proteger direitos, a segurança ou a vida de alguém. Nesse caso, partilhamos só o necessário.',
          'Se o Kayé for transmitido a outra entidade (por exemplo, numa reorganização), os teus dados passam para ela com as mesmas proteções e avisamos-te antes.',
        ],
      },
      {
        id: 'ia',
        title: 'Inteligência artificial',
        body: [
          'Podemos usar inteligência artificial para ajudar a resumir notícias públicas e a preparar conteúdo do catálogo, que a equipa revê. Nunca enviamos a esses serviços os teus dados pessoais, o teu perfil, o teu CV nem as tuas respostas.',
          'As recomendações de profissões e de cursos são calculadas por regras e pontuações explicadas na própria app, a partir do que tu respondeste. Não tomamos decisões que produzam efeitos jurídicos sobre ti ou te afetem de forma significativa apenas por meios automáticos: as recomendações são sugestões, e a decisão é sempre tua.',
        ],
      },
      {
        id: 'transferencias',
        title: 'Transferências para fora de Angola',
        body: [
          'Como os nossos prestadores (alojamento, Google, Sentry e outros) tratam dados fora de Angola, os teus dados podem ser transferidos para outros países. Nos termos da Lei n.º 22/11, as transferências internacionais fazem-se com o teu consentimento, para países ou com garantias adequadas de proteção, e são comunicadas à Agência de Proteção de Dados quando a lei o exija.',
          'Ao criares a tua conta e aceitares esta política, consentes nessas transferências, que são necessárias para o Serviço funcionar. Se não concordares, não crias conta; podes continuar a explorar o que está aberto, sem guardar dados.',
        ],
      },
      {
        id: 'conservacao',
        title: 'Quanto tempo guardamos',
        body: [
          'Só guardamos os dados enquanto são necessários para o fim para que foram recolhidos:',
          [
            'Conta, perfil, resultados, percurso e CV: enquanto a tua conta existir. Quando apagas a conta (Configurações → «Apagar os meus dados»), apagamos tudo de vez, incluindo os consentimentos, as subscrições de notificações, as mensagens e as sessões.',
            'Entrevistas enviadas para feedback: cifradas no servidor e apagadas ao fim de 12 meses.',
            'Lista de espera: até ao lançamento ou até pedires para sair. Se pedires, retiramos o contacto.',
            'Críticas e ideias: o tempo necessário para as ler e tratar, e pedes a remoção em {email}.',
            'Registos técnicos: 14 dias.',
            'Cópias de segurança: até 30 dias. Os dados apagados desaparecem das cópias nesse ciclo.',
            'Prova de consentimentos: enquanto a conta existir; ao apagá-la, apaga-se também.',
          ],
          'Podemos guardar dados por mais tempo se a lei o exigir ou se forem necessários para defender um direito em tribunal, só durante esse tempo.',
        ],
      },
      {
        id: 'seguranca',
        title: 'Como protegemos os teus dados',
        body: [
          'Usamos medidas técnicas e organizativas adequadas ao risco:',
          [
            'toda a comunicação é cifrada por HTTPS e a sessão usa um cookie protegido contra leitura por scripts;',
            'os dados das entrevistas são cifrados no servidor;',
            'só o mínimo de pessoas da equipa tem acesso aos dados, e as alterações feitas no painel de administração ficam registadas;',
            'os pedidos têm limites contra abusos e as ligações que enviamos por email são assinadas e não se podem alterar;',
            'os registos técnicos não guardam dados pessoais e o serviço de erros nunca os recebe;',
            'os controlos de segurança têm testes automáticos que falham se deixarem de funcionar.',
          ],
          'Nenhum sistema é totalmente seguro. Protege também o teu lado: usa um aparelho com bloqueio, não partilhes a conta e sai da conta em aparelhos de outras pessoas.',
        ],
      },
      {
        id: 'direitos',
        title: 'Os teus direitos',
        body: [
          'Pela Lei n.º 22/11, tens direito a ser informado sobre o tratamento, a aceder aos dados que temos sobre ti, a corrigi-los, a apagá-los e a opor-te ao tratamento, e a retirar o consentimento. Na app:',
          [
            'Ver e corrigir: em Perfil, no separador «Dados pessoais».',
            'Ter uma cópia: em Configurações, com «Descarregar os meus dados» (um ficheiro com tudo o que temos sobre ti).',
            'Apagar tudo: em Configurações, com «Apagar os meus dados». Não dá para desfazer.',
            'Gerir avisos: em Configurações, por canal e por tipo, ou no link de cada email.',
          ],
          'Para outros pedidos (por exemplo, opor-te a um tratamento, limitar o uso ou perguntar o que fazemos), escreve para {email}. Respondemos no prazo de 30 dias. Para tua segurança, podemos pedir-te que confirmes a tua identidade antes de agir. Os pedidos são gratuitos, salvo se forem manifestamente infundados ou excessivos.',
        ],
      },
      {
        id: 'incidentes',
        title: 'Se algo correr mal',
        body: [
          'Se houver uma violação de segurança que ponha em risco os teus dados pessoais, tomamos de imediato medidas para a conter e avisamos a Agência de Proteção de Dados e as pessoas afetadas, quando a lei o exigir ou quando houver risco para elas, dizendo o que aconteceu, que dados foram afetados e o que podem fazer.',
        ],
      },
      {
        id: 'queixas',
        title: 'Reclamações e Agência de Proteção de Dados',
        body: [
          'Se achares que os teus dados não foram bem tratados, fala primeiro connosco em {email}: tentamos resolver depressa. Tens sempre o direito de apresentar queixa à Agência de Proteção de Dados (APD) e de recorrer aos tribunais.',
        ],
      },
      {
        id: 'alteracoes',
        title: 'Alterações a esta política',
        body: [
          'Quando mudarmos alguma coisa importante, como os dados que recolhemos, o motivo ou quem os recebe, avisamos-te na app e/ou por email com antecedência razoável e pedimos-te que aceites outra vez. A data da versão em vigor está no topo desta página.',
        ],
      },
      {
        id: 'contacto',
        title: 'Contacto',
        body: ['Dúvidas ou pedidos sobre os teus dados: {email}.'],
      },
    ],
  },
  en: {
    intro:
      'What personal data Kayé handles, why, for how long, who it is shared with and what you can do with it.',
    summary: [
      'We ask for the minimum: your first name, your year of birth (never the full date), your province and your schooling. Only if you wish, also the course you are doing.',
      'You sign in with your Google account. We never see your Google password.',
      'We do not sell data, and there is no advertising or ad trackers. Institutions and companies never receive your data, only numbers for groups of 5 or more people.',
      'The data sits on servers outside Angola, protected and sent over HTTPS. Your profile photo and cover stay on your device, unless you publish your card page and choose to show the photo.',
      'Under 18: never a public profile, no salaries, no promotions, and only with your guardian’s knowledge.',
      'You can see, correct, download and delete your data whenever you want, in the app. You can complain to the Data Protection Agency.',
    ],
    sections: [
      {
        id: 'responsavel',
        title: 'Who is responsible for the processing',
        body: [
          'The controller of your personal data is Kayé, the entity that operates the platform kayeangola.com and Kayé’s apps{operator}. We handle your data under Law No. 22/11 of 17 June on the Protection of Personal Data, and the other applicable Angolan legislation, including Law No. 23/11 of 20 June on Electronic Communications and Information Society Services.',
          'For any request or question about your data, write to {email}. The authority that supervises compliance with the law is the Data Protection Agency (APD).',
        ],
      },
      {
        id: 'ambito',
        title: 'Who this applies to',
        body: [
          'This policy applies to anyone who uses Kayé’s site and apps, with a profile or without, and to anyone who leaves us a contact on the waiting list, sends us criticism or asks for feedback on an interview.',
          '“Personal data” is any information that identifies you or could identify you, such as your name, your email or what you write in your profile. “Handling” is collecting, storing, using, sharing or deleting that data.',
        ],
      },
      {
        id: 'dados',
        title: 'What data we handle, why and on what basis',
        body: [
          'We only handle the data we need, and only for what we explain here:',
          [
            'Google account: your name, your email and an account identifier, which we receive from Google when you sign in. They are used to create your account, know who you are when you return and talk to you. Basis: your consent and performing the service you asked for.',
            'Profile: your first name, year of birth (not the date), province and schooling (the last level you finished) and, only if you wish, the course you are doing now (the level, the name of the course as you write it and the year you are in). They are used to show you courses near you, what you lack (and how long it takes) for each career, counting the course you are already doing, and to know whether you are under 18, so we can protect you more. Basis: your consent.',
            'Answers and results: your answers to the vocational test and to the strengths, the skills you tick, the results of the practice sessions and simulations (marks and results, never the right or wrong answers question by question) and the challenge of the day. They are used to calculate the careers that fit you and your fit. Basis: your consent.',
            'Your path: careers, courses, institutions and companies you save, recent searches, deadlines you remind yourself of, your plan, your progress in the Kursos, your streak of days, what you hid and the people you blocked in the comments. They are used so you can pick up where you left off. Basis: your consent.',
            'CV and business card: what you write in your CV, including the contact you decide to put. The CV is yours and is stored in your account so you can use it on other devices. Only the business card you decide to publish is public. Basis: your consent.',
            'Interviews with feedback: if you decide to send them, the answers you wrote, the area and career, and your contact and profile data (name, year of birth, province, schooling, contact and, if you are under 18, the guardian’s confirmation). The Kayé team reads them to give you feedback. Basis: your consent, given when you send.',
            'Waiting list, criticism and ideas: your email or WhatsApp number (and your name, if you give it) and what you write to us. They are used to tell you about the launch or Kayé Plus, and to improve the Service. Basis: your consent.',
            'Notices: if you agree, we send messages by email or notifications on your device (deadline reminders, news). We store the address or your device’s subscription to do so. Basis: your consent, per channel and per type.',
            'Proof of your consents: we store what you accepted, the version of the text, the date, where you accepted it and your internet address (IP) truncated, without the last number, to prove that you consented. Basis: legal obligation and legitimate interest in showing compliance with the law.',
            'Technical data: the internet address (IP) and type of device the server sees when you use the Service, and technical error logs. They are used for security, to prevent abuse and to fix faults. They do not store names, emails or passwords and are deleted after 14 days. Basis: legitimate interest in keeping the Service secure.',
          ],
          'Kayé Plus, when it exists, will also require the data needed for payment (for example, the amount, the date and the chosen payment method). Card or payment account details stay with the payment provider, not with us.',
        ],
      },
      {
        id: 'nao-recolhemos',
        title: 'What we do not collect',
        body: [
          'We do not ask for your address, your ID card number, your full date of birth, your exact location, your phone’s contact list, or data on health, religion, ethnic origin, sex life or political or trade union opinions. Please do not write them in free-text fields, such as the CV, interview answers or criticism.',
          'Your profile photo and cover are cropped and reduced on the device itself and our server does not receive them. The one exception is the public card page: if you choose to show your photo there, we send a small copy, which is deleted when you turn the page off.',
          'If you upload your own CV as a PDF or paste its text so Kayé can find skills, the text is read only on your device: it never leaves it, we do not keep it and it never goes to Sentry. Only the skills you confirm are added to your CV.',
        ],
      },
      {
        id: 'consentimento',
        title: 'Consent and how you withdraw it',
        body: [
          'Most of what we do is based on your consent: free, specific, informed and unambiguous. You give consent when you create the profile and, for each notice channel and each feature that requires it, at the moment you use it.',
          'You can withdraw consent at any time: each email has a link to stop receiving it, Settings has the switches for each channel, and you can delete the account. Withdrawing consent does not affect what was handled before, but we stop handling your data for that purpose.',
        ],
      },
      {
        id: 'menores',
        title: 'If you are under 18',
        body: [
          'You can create a profile from the age of 14, with the knowledge and permission of your guardian, which you declare when creating the profile. For minors, we handle data with more care:',
          [
            'the profile is never public and there is no public business card;',
            'we never show salaries or ask for salary information;',
            'we send no promotions or marketing news, only service notices, such as reminders of deadlines you saved;',
            'they cannot subscribe to paid features;',
            'anyone without a registered year of birth is treated as a minor.',
          ],
          'The guardian can ask us, at {email}, to see, correct or delete the minor’s data, and to withdraw permission, and we delete the account.',
        ],
      },
      {
        id: 'aparelho',
        title: 'What stays on your device',
        body: [
          'To work, Kayé stores on your device: your progress (a local copy, to work without internet), the profile photo and cover, the language, whether the sidebar is minimised, and the code and images the app already downloaded (to open faster and work without a network).',
          'The account session is kept in a protected cookie (HttpOnly, over HTTPS only), which only serves to keep you in the account. In the Android app, the session is a token kept, encrypted, in the phone’s secure storage. We do not use advertising or analytics cookies, and there are no third-party trackers.',
          'You can clear this data in your browser or device settings, or by deleting your data in Settings. If you do it without being signed in, you lose what was only on the device.',
        ],
      },
      {
        id: 'partilha',
        title: 'Who we share it with',
        body: [
          'We do not sell or rent personal data. The institutions and companies that appear in Kayé never receive individual data: when we show statistics, we only use groups of 5 or more people.',
          'To provide the Service, we use providers that handle data on our behalf (processors), with whom we have contracts or terms that oblige them to protect the data and use it only for what we ask:',
          [
            'Hosting and email (Hostinger): where the site, the database and the sending of the Service’s emails run. The servers are outside Angola.',
            'Sign-in (Google): so you can sign in with your Google account. Google has its own privacy policy.',
            'Technical error detection (Sentry): receives only technical information about failures, configured never to include personal data.',
            'Notifications on your device: your browser’s or system’s notification services (for example, from Google, Apple or Mozilla) deliver the notice. They only receive the text of the notice and the technical address of your subscription.',
            'Payments: when Kayé Plus exists, the payment service provider we choose.',
          ],
          'We may also disclose data to courts, authorities or other bodies when the law requires it or when necessary to protect someone’s rights, safety or life. In that case, we share only what is necessary.',
          'If Kayé is transferred to another entity (for example, in a reorganisation), your data passes to it with the same protections and we tell you beforehand.',
        ],
      },
      {
        id: 'ia',
        title: 'Artificial intelligence',
        body: [
          'We may use artificial intelligence to help summarise public news and prepare catalogue content, which the team reviews. We never send those services your personal data, your profile, your CV or your answers.',
          'The recommendations of careers and courses are calculated by rules and scores explained in the app itself, from what you answered. We do not take decisions that produce legal effects on you or significantly affect you by automated means alone: the recommendations are suggestions, and the decision is always yours.',
        ],
      },
      {
        id: 'transferencias',
        title: 'Transfers outside Angola',
        body: [
          'As our providers (hosting, Google, Sentry and others) handle data outside Angola, your data may be transferred to other countries. Under Law No. 22/11, international transfers are made with your consent, to countries or with adequate safeguards of protection, and are notified to the Data Protection Agency when the law requires it.',
          'By creating your account and accepting this policy, you consent to those transfers, which are necessary for the Service to work. If you do not agree, do not create an account; you can keep exploring what is open, without saving data.',
        ],
      },
      {
        id: 'conservacao',
        title: 'How long we keep it',
        body: [
          'We only keep data while it is needed for the purpose it was collected for:',
          [
            'Account, profile, results, path and CV: while your account exists. When you delete the account (Settings → “Delete my data”), we delete everything for good, including consents, notification subscriptions, messages and sessions.',
            'Interviews sent for feedback: encrypted on the server and deleted after 12 months.',
            'Waiting list: until the launch or until you ask to leave. If you ask, we remove the contact.',
            'Criticism and ideas: the time needed to read and handle them, and you can ask for removal at {email}.',
            'Technical logs: 14 days.',
            'Backups: up to 30 days. Deleted data disappears from the backups in that cycle.',
            'Proof of consents: while the account exists; deleting it deletes them too.',
          ],
          'We may keep data longer if the law requires it or if it is needed to defend a right in court, only for that time.',
        ],
      },
      {
        id: 'seguranca',
        title: 'How we protect your data',
        body: [
          'We use technical and organisational measures appropriate to the risk:',
          [
            'all communication is encrypted over HTTPS and the session uses a cookie protected against reading by scripts;',
            'interview data is encrypted on the server;',
            'only the minimum number of team members have access to the data, and changes made in the administration panel are logged;',
            'requests have limits against abuse and the links we send by email are signed and cannot be changed;',
            'technical logs store no personal data and the error service never receives it;',
            'the security controls have automated tests that fail if they stop working.',
          ],
          'No system is completely secure. Protect your side too: use a device with a lock, do not share the account and sign out on other people’s devices.',
        ],
      },
      {
        id: 'direitos',
        title: 'Your rights',
        body: [
          'Under Law No. 22/11, you have the right to be informed about the processing, to access the data we hold about you, to correct it, to delete it and to object to the processing, and to withdraw consent. In the app:',
          [
            'See and correct: in Profile, on the “Personal data” tab.',
            'Get a copy: in Settings, with “Download my data” (a file with everything we hold about you).',
            'Delete everything: in Settings, with “Delete my data”. It cannot be undone.',
            'Manage notices: in Settings, per channel and per type, or in the link in each email.',
          ],
          'For other requests (for example, to object to a processing, limit its use or ask what we do), write to {email}. We answer within 30 days. For your security, we may ask you to confirm your identity before acting. Requests are free, unless they are manifestly unfounded or excessive.',
        ],
      },
      {
        id: 'incidentes',
        title: 'If something goes wrong',
        body: [
          'If there is a security breach that puts your personal data at risk, we take immediate steps to contain it and notify the Data Protection Agency and the people affected, when the law requires it or when there is a risk to them, saying what happened, what data was affected and what they can do.',
        ],
      },
      {
        id: 'queixas',
        title: 'Complaints and the Data Protection Agency',
        body: [
          'If you think your data was not handled properly, talk to us first at {email}: we try to resolve it quickly. You always have the right to complain to the Data Protection Agency (APD) and to go to the courts.',
        ],
      },
      {
        id: 'alteracoes',
        title: 'Changes to this policy',
        body: [
          'When we change something important, such as the data we collect, the reason or who receives it, we tell you in the app and/or by email with reasonable notice and ask you to accept again. The date of the version in force is at the top of this page.',
        ],
      },
      {
        id: 'contacto',
        title: 'Contact',
        body: ['Questions or requests about your data: {email}.'],
      },
    ],
  },
  fr: {
    intro:
      'Quelles données personnelles Kayé traite, pourquoi, pendant combien de temps, avec qui elles sont partagées et ce que tu peux en faire.',
    summary: [
      'Nous demandons le minimum : ton prénom, ton année de naissance (jamais la date), ta province et ton niveau d’études. Seulement si tu le souhaites, aussi la filière que tu suis.',
      'Tu te connectes avec ton compte Google. Nous ne voyons jamais ton mot de passe Google.',
      'Nous ne vendons pas de données, il n’y a ni publicité ni traceurs publicitaires. Établissements et entreprises ne reçoivent jamais tes données, seulement des chiffres de groupes de 5 personnes ou plus.',
      'Les données sont sur des serveurs hors d’Angola, protégées et transmises en HTTPS. La photo et la couverture du profil restent sur ton appareil, sauf si tu publies la page de ta carte et choisis d’y montrer la photo.',
      'Moins de 18 ans : profil jamais public, pas de salaires, pas de promotions, et seulement avec l’accord du tuteur légal.',
      'Tu peux voir, corriger, télécharger et supprimer tes données quand tu veux, dans l’app. Tu peux te plaindre auprès de l’Agence de Protection des Données.',
    ],
    sections: [
      {
        id: 'responsavel',
        title: 'Qui est le responsable du traitement',
        body: [
          'Le responsable du traitement de tes données personnelles est Kayé, l’entité qui exploite la plateforme kayeangola.com et les applications de Kayé{operator}. Nous traitons tes données conformément à la Loi n° 22/11 du 17 juin sur la Protection des Données Personnelles, et à la législation angolaise applicable, y compris la Loi n° 23/11 du 20 juin sur les Communications Électroniques et les Services de la Société de l’Information.',
          'Pour toute demande ou question sur tes données, écris à {email}. L’autorité qui contrôle le respect de la loi est l’Agence de Protection des Données (APD).',
        ],
      },
      {
        id: 'ambito',
        title: 'À qui cela s’applique',
        body: [
          'Cette politique s’applique à toute personne qui utilise le site et les applications de Kayé, avec ou sans profil, et à toute personne qui nous laisse un contact sur la liste d’attente, nous envoie une critique ou demande un retour sur un entretien.',
          'Les « données personnelles » sont toute information qui t’identifie ou pourrait t’identifier, comme ton nom, ton email ou ce que tu écris dans ton profil. « Traiter » signifie collecter, conserver, utiliser, partager ou supprimer ces données.',
        ],
      },
      {
        id: 'dados',
        title: 'Quelles données nous traitons, pourquoi et sur quelle base',
        body: [
          'Nous ne traitons que les données dont nous avons besoin, et seulement pour ce que nous expliquons ici :',
          [
            'Compte Google : ton nom, ton email et un identifiant de compte, que nous recevons de Google quand tu te connectes. Ils servent à créer ton compte, savoir qui tu es quand tu reviens et te parler. Base : ton consentement et l’exécution du service demandé.',
            'Profil : ton prénom, ton année de naissance (pas la date), ta province et ton niveau d’études (le dernier niveau terminé) et, seulement si tu le souhaites, la filière que tu suis en ce moment (le niveau, le nom de la filière tel que tu l’écris et l’année où tu en es). Ils servent à te montrer des formations près de chez toi, ce qui te manque (et combien de temps) pour chaque métier, en comptant la filière que tu suis déjà, et à savoir si tu as moins de 18 ans, pour mieux te protéger. Base : ton consentement.',
            'Réponses et résultats : tes réponses au test d’orientation et aux atouts, les compétences que tu coches, les résultats des entraînements et des simulations (notes et résultats, jamais les bonnes ou mauvaises réponses question par question) et le défi du jour. Ils servent à calculer les métiers qui te correspondent et ton adéquation. Base : ton consentement.',
            'Ton parcours : métiers, formations, établissements et entreprises que tu enregistres, recherches récentes, échéances dont tu te fais rappeler, ton plan, ta progression dans les Kursos, ta série de jours, ce que tu as masqué et les personnes que tu as bloquées dans les commentaires. Ils servent à reprendre là où tu t’étais arrêté. Base : ton consentement.',
            'CV et carte de visite : ce que tu écris dans ton CV, y compris le contact que tu décides d’y mettre. Le CV est à toi et est conservé dans ton compte pour l’utiliser sur d’autres appareils. Seule la carte de visite que tu décides de publier est publique. Base : ton consentement.',
            'Entretiens avec retour : si tu décides de les envoyer, les réponses que tu as écrites, le domaine et le métier, et tes données de contact et de profil (nom, année de naissance, province, niveau d’études, contact et, si tu as moins de 18 ans, la confirmation du tuteur légal). L’équipe de Kayé les lit pour te donner un retour. Base : ton consentement, donné à l’envoi.',
            'Liste d’attente, critiques et idées : ton email ou ton numéro WhatsApp (et ton nom, si tu le donnes) et ce que tu nous écris. Ils servent à te prévenir du lancement ou de Kayé Plus, et à améliorer le Service. Base : ton consentement.',
            'Avis : si tu es d’accord, nous envoyons des messages par email ou des notifications sur ton appareil (rappels d’échéances, actualités). Nous conservons l’adresse ou l’abonnement de ton appareil pour cela. Base : ton consentement, par canal et par type.',
            'Preuve de tes consentements : nous conservons ce que tu as accepté, la version du texte, la date, où tu l’as accepté et ton adresse internet (IP) tronquée, sans le dernier nombre, pour prouver que tu as consenti. Base : obligation légale et intérêt légitime à démontrer le respect de la loi.',
            'Données techniques : l’adresse internet (IP) et le type d’appareil que le serveur voit quand tu utilises le Service, et les journaux techniques d’erreurs. Ils servent à la sécurité, à éviter les abus et à corriger les pannes. Ils ne conservent ni noms, ni emails, ni mots de passe et sont supprimés après 14 jours. Base : intérêt légitime à garder le Service sûr.',
          ],
          'Kayé Plus, quand il existera, exigera aussi les données nécessaires au paiement (par exemple, le montant, la date et le moyen de paiement choisi). Les données de la carte ou du compte de paiement restent chez le prestataire de paiement, pas chez nous.',
        ],
      },
      {
        id: 'nao-recolhemos',
        title: 'Ce que nous ne collectons pas',
        body: [
          'Nous ne demandons pas ton adresse, ton numéro de carte d’identité, ta date de naissance complète, ta localisation exacte, la liste de contacts de ton téléphone, ni de données sur la santé, la religion, l’origine ethnique, la vie sexuelle ou les opinions politiques ou syndicales. Nous te demandons de ne pas les écrire dans les champs libres, comme le CV, les réponses des entretiens ou les critiques.',
          'La photo et la couverture de ton profil sont recadrées et réduites sur l’appareil lui-même et notre serveur ne les reçoit pas. La seule exception est la page publique de la carte : si tu choisis d’y montrer ta photo, nous envoyons une petite copie, effacée quand tu désactives la page.',
          'Si tu charges ton CV en PDF ou colles son texte pour que Kayé trouve des compétences, le texte est lu uniquement sur ton appareil : il ne le quitte pas, nous ne le gardons pas et il ne va jamais vers Sentry. Seules les compétences que tu confirmes sont ajoutées à ton CV.',
        ],
      },
      {
        id: 'consentimento',
        title: 'Consentement et comment le retirer',
        body: [
          'La plupart de ce que nous faisons repose sur ton consentement : libre, spécifique, éclairé et univoque. Tu donnes ton consentement en créant le profil et, pour chaque canal d’avis et chaque fonction qui l’exige, au moment où tu l’utilises.',
          'Tu peux retirer ton consentement à tout moment : chaque email a un lien pour ne plus en recevoir, Paramètres a les interrupteurs de chaque canal, et tu peux supprimer le compte. Retirer le consentement n’affecte pas ce qui a été traité avant, mais nous cessons de traiter tes données pour cette finalité.',
        ],
      },
      {
        id: 'menores',
        title: 'Si tu as moins de 18 ans',
        body: [
          'Tu peux créer un profil à partir de 14 ans, avec la connaissance et l’autorisation de ton tuteur légal, que tu déclares en créant le profil. Pour les mineurs, nous traitons les données avec plus de soin :',
          [
            'le profil n’est jamais public et il n’y a pas de carte de visite publique ;',
            'nous ne montrons jamais de salaires ni ne demandons d’information sur les salaires ;',
            'nous n’envoyons ni promotions ni actualités marketing, seulement des avis de service, comme les rappels d’échéances que tu as enregistrées ;',
            'ils ne peuvent pas souscrire aux fonctions payantes ;',
            'toute personne sans année de naissance enregistrée est traitée comme mineure.',
          ],
          'Le tuteur légal peut nous demander, à {email}, de voir, corriger ou supprimer les données du mineur, et de retirer l’autorisation, et nous supprimons le compte.',
        ],
      },
      {
        id: 'aparelho',
        title: 'Ce qui reste sur ton appareil',
        body: [
          'Pour fonctionner, Kayé conserve sur ton appareil : ta progression (une copie locale, pour fonctionner sans internet), la photo et la couverture du profil, la langue, si la barre latérale est réduite, et le code et les images que l’app a déjà téléchargés (pour s’ouvrir plus vite et fonctionner sans réseau).',
          'La session du compte est conservée dans un cookie protégé (HttpOnly, uniquement en HTTPS), qui ne sert qu’à te garder dans le compte. Dans l’app Android, la session est un jeton conservé, chiffré, dans le stockage sécurisé du téléphone. Nous n’utilisons ni cookies publicitaires ni cookies d’analyse, et il n’y a pas de traceurs de tiers.',
          'Tu peux effacer ces données dans les paramètres de ton navigateur ou de ton appareil, ou en supprimant tes données dans Paramètres. Si tu le fais sans être connecté, tu perds ce qui n’était que sur l’appareil.',
        ],
      },
      {
        id: 'partilha',
        title: 'Avec qui nous partageons',
        body: [
          'Nous ne vendons ni ne louons de données personnelles. Les établissements et les entreprises qui apparaissent dans Kayé ne reçoivent jamais de données individuelles : quand nous montrons des statistiques, nous n’utilisons que des groupes de 5 personnes ou plus.',
          'Pour fournir le Service, nous utilisons des prestataires qui traitent des données pour notre compte (sous-traitants), avec qui nous avons des contrats ou des conditions qui les obligent à protéger les données et à les utiliser seulement pour ce que nous leur demandons :',
          [
            'Hébergement et email (Hostinger) : où fonctionnent le site, la base de données et l’envoi des emails du Service. Les serveurs sont hors d’Angola.',
            'Connexion (Google) : pour te connecter avec ton compte Google. Google a sa propre politique de confidentialité.',
            'Détection d’erreurs techniques (Sentry) : reçoit seulement des informations techniques sur les pannes, configuré pour ne jamais inclure de données personnelles.',
            'Notifications sur ton appareil : les services de notifications de ton navigateur ou système (par exemple, de Google, Apple ou Mozilla) livrent l’avis. Ils ne reçoivent que le texte de l’avis et l’adresse technique de ton abonnement.',
            'Paiements : quand Kayé Plus existera, le prestataire de services de paiement que nous choisirons.',
          ],
          'Nous pouvons aussi communiquer des données à des tribunaux, des autorités ou d’autres organismes quand la loi l’exige ou quand c’est nécessaire pour protéger les droits, la sécurité ou la vie de quelqu’un. Dans ce cas, nous ne partageons que le nécessaire.',
          'Si Kayé est transféré à une autre entité (par exemple, lors d’une réorganisation), tes données passent à elle avec les mêmes protections et nous te prévenons avant.',
        ],
      },
      {
        id: 'ia',
        title: 'Intelligence artificielle',
        body: [
          'Nous pouvons utiliser l’intelligence artificielle pour aider à résumer des actualités publiques et préparer du contenu du catalogue, que l’équipe relit. Nous n’envoyons jamais à ces services tes données personnelles, ton profil, ton CV ni tes réponses.',
          'Les recommandations de métiers et de formations sont calculées par des règles et des scores expliqués dans l’app elle-même, à partir de ce que tu as répondu. Nous ne prenons pas de décisions produisant des effets juridiques sur toi ou t’affectant de manière significative par des moyens uniquement automatisés : les recommandations sont des suggestions, et la décision est toujours la tienne.',
        ],
      },
      {
        id: 'transferencias',
        title: 'Transferts hors d’Angola',
        body: [
          'Comme nos prestataires (hébergement, Google, Sentry et autres) traitent des données hors d’Angola, tes données peuvent être transférées vers d’autres pays. Selon la Loi n° 22/11, les transferts internationaux se font avec ton consentement, vers des pays ou avec des garanties adéquates de protection, et sont notifiés à l’Agence de Protection des Données quand la loi l’exige.',
          'En créant ton compte et en acceptant cette politique, tu consens à ces transferts, qui sont nécessaires au fonctionnement du Service. Si tu n’es pas d’accord, ne crée pas de compte ; tu peux continuer à explorer ce qui est ouvert, sans enregistrer de données.',
        ],
      },
      {
        id: 'conservacao',
        title: 'Combien de temps nous conservons',
        body: [
          'Nous ne conservons les données que tant qu’elles sont nécessaires à la finalité pour laquelle elles ont été collectées :',
          [
            'Compte, profil, résultats, parcours et CV : tant que ton compte existe. Quand tu supprimes le compte (Paramètres → « Supprimer mes données »), nous supprimons tout définitivement, y compris les consentements, les abonnements aux notifications, les messages et les sessions.',
            'Entretiens envoyés pour retour : chiffrés sur le serveur et supprimés au bout de 12 mois.',
            'Liste d’attente : jusqu’au lancement ou jusqu’à ce que tu demandes à en sortir. Si tu demandes, nous retirons le contact.',
            'Critiques et idées : le temps nécessaire pour les lire et les traiter, et tu peux demander le retrait à {email}.',
            'Journaux techniques : 14 jours.',
            'Sauvegardes : jusqu’à 30 jours. Les données supprimées disparaissent des sauvegardes dans ce cycle.',
            'Preuve des consentements : tant que le compte existe ; le supprimer les supprime aussi.',
          ],
          'Nous pouvons conserver des données plus longtemps si la loi l’exige ou si elles sont nécessaires pour défendre un droit en justice, seulement pendant ce temps.',
        ],
      },
      {
        id: 'seguranca',
        title: 'Comment nous protégeons tes données',
        body: [
          'Nous utilisons des mesures techniques et organisationnelles adaptées au risque :',
          [
            'toute la communication est chiffrée en HTTPS et la session utilise un cookie protégé contre la lecture par des scripts ;',
            'les données des entretiens sont chiffrées sur le serveur ;',
            'seul le minimum de personnes de l’équipe a accès aux données, et les modifications faites dans le panneau d’administration sont journalisées ;',
            'les requêtes ont des limites contre les abus et les liens que nous envoyons par email sont signés et ne peuvent pas être modifiés ;',
            'les journaux techniques ne conservent pas de données personnelles et le service d’erreurs n’en reçoit jamais ;',
            'les contrôles de sécurité ont des tests automatiques qui échouent s’ils cessent de fonctionner.',
          ],
          'Aucun système n’est totalement sûr. Protège aussi ton côté : utilise un appareil verrouillé, ne partage pas le compte et déconnecte-toi sur les appareils d’autres personnes.',
        ],
      },
      {
        id: 'direitos',
        title: 'Tes droits',
        body: [
          'Selon la Loi n° 22/11, tu as le droit d’être informé du traitement, d’accéder aux données que nous avons sur toi, de les corriger, de les supprimer et de t’opposer au traitement, et de retirer ton consentement. Dans l’app :',
          [
            'Voir et corriger : dans Profil, onglet « Données personnelles ».',
            'Avoir une copie : dans Paramètres, avec « Télécharger mes données » (un fichier avec tout ce que nous avons sur toi).',
            'Tout supprimer : dans Paramètres, avec « Supprimer mes données ». On ne peut pas l’annuler.',
            'Gérer les avis : dans Paramètres, par canal et par type, ou dans le lien de chaque email.',
          ],
          'Pour d’autres demandes (par exemple, t’opposer à un traitement, en limiter l’usage ou demander ce que nous faisons), écris à {email}. Nous répondons sous 30 jours. Pour ta sécurité, nous pouvons te demander de confirmer ton identité avant d’agir. Les demandes sont gratuites, sauf si elles sont manifestement infondées ou excessives.',
        ],
      },
      {
        id: 'incidentes',
        title: 'Si quelque chose tourne mal',
        body: [
          'S’il y a une violation de sécurité qui met en danger tes données personnelles, nous prenons immédiatement des mesures pour la contenir et prévenons l’Agence de Protection des Données et les personnes concernées, quand la loi l’exige ou quand il y a un risque pour elles, en disant ce qui s’est passé, quelles données ont été touchées et ce qu’elles peuvent faire.',
        ],
      },
      {
        id: 'queixas',
        title: 'Réclamations et Agence de Protection des Données',
        body: [
          'Si tu penses que tes données n’ont pas été bien traitées, parle-nous d’abord à {email} : nous essayons de résoudre vite. Tu as toujours le droit de déposer une plainte auprès de l’Agence de Protection des Données (APD) et de saisir les tribunaux.',
        ],
      },
      {
        id: 'alteracoes',
        title: 'Modifications de cette politique',
        body: [
          'Quand nous changeons quelque chose d’important, comme les données que nous collectons, le motif ou qui les reçoit, nous te prévenons dans l’app et/ou par email avec un préavis raisonnable et te demandons d’accepter à nouveau. La date de la version en vigueur est en haut de cette page.',
        ],
      },
      {
        id: 'contacto',
        title: 'Contact',
        body: ['Questions ou demandes sur tes données : {email}.'],
      },
    ],
  },
}
