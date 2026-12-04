# Entrevistas por carreira

Banco de perguntas do simulador de entrevistas, por **grupo de carreiras** e por **nível**. É a fonte de que sai o código (`apps/web/src/data/demo/interviews*`); primeiro escreve-se e revê-se aqui, depois passa-se para os dados.

**Estado (4/12/2026):** completo. 107 grupos, 3854 perguntas (pelo menos 15 por nível em cada carreira), mais 38 perguntas por especialidade (Medicina clínica, Cirurgia) e por disciplina (Ensino secundário). Ficheiros por área: [Tecnologia](tecnologia.md), [Saúde](saude.md), [Gestão](gestao.md), [Direito e Público](direito-e-publico.md), [Ciências sociais e Humanidades](ciencias-sociais-e-humanidades.md), [Comunicação e Artes](comunicacao-e-artes.md), [Ciências](ciencias.md), [Educação](educacao.md), [Engenharia](engenharia.md), [Petróleo e Minas](petroleo-e-minas.md), [Agro e Ambiente](agro-e-ambiente.md), [Logística](logistica.md), [Hotelaria](hotelaria.md).

## Na app

O simulador (`/entrevistas`) lê este banco. Depois de editar estes ficheiros, corre `npm run interviews:build` em `apps/web`: gera `src/data/interviews` (o índice e um JSON por área). O teste `src/data/interviews/bank.test.ts` falha enquanto o JSON e o Markdown forem diferentes, e também se alguma carreira do catálogo não tiver grupo ou tiver menos de 15 perguntas num nível.

Ao escolher uma profissão, o Kayé apresenta a entrevista (a profissão, a empresa se a pessoa veio de uma, a frase "Apresentação do Kayé" do grupo e dicas) e a pessoa escolhe o nível. A entrevista tem 7 perguntas: 2 gerais, 2 das comuns do grupo (com as de especialidade ou disciplina da carreira) e 3 do nível. O entrevistador veste a roupa do grupo e escreve a pergunta letra a letra ("Mostrar tudo" salta; quem pede menos movimento ao sistema vê tudo de uma vez).

Uma pergunta com etiqueta, como "(Cardiologia)" ou "(Mobile)", só sai às carreiras cujo nome a diz; as que nenhum nome diz ("UCI", "Bloco", "Porto", "Comandante", "Pastelaria", "Línguas estrangeiras") têm a lista em `src/domain/interviewBank.ts`.

## Regras

- **Grupos.** Carreiras tão parecidas que um recrutador faria as mesmas perguntas ficam no mesmo grupo. Cada carreira está em exactamente um grupo.
- **Três níveis.** Júnior (primeiro emprego, até ~2 anos), Pleno (~2 a 6 anos, trabalha sozinho) e Sénior (6+ anos, decide, orienta outros). Cada grupo diz o título do cargo em cada nível, com o nome que se usa em Angola (por exemplo "Médico interno", "Oficial de pedreiro", "Encarregado").
- **Pelo menos 15 perguntas por nível.** Cada grupo tem perguntas **comuns aos três níveis** (a mesma pergunta, mas espera-se uma resposta mais funda à medida que o nível sobe) e perguntas **só do nível**. Comuns + do nível ≥ 15.
- **De nicho.** As perguntas gerais ("Fala-me de ti", "Porque queres trabalhar aqui?") já existem no simulador e não se repetem aqui. Aqui só entra o que se pergunta *a esta profissão*: técnica, casos práticos, situações do dia a dia, ética da profissão.
- **Angola.** Leis, instituições, equipamentos e realidades do mercado angolano quando importam (por exemplo a Lei Geral do Trabalho, o IRT, a AGT, a ANPG, os cortes de energia, o calor, a falta de material).
- **Nunca "a empresa X pergunta isto".** São perguntas que qualquer recrutador da área pode fazer. Na apresentação antes da entrevista, o Kayé diz o que a empresa faz (dos dados da ficha) e "numa empresa como esta, espera perguntas sobre A, B e C".

## Formato de cada pergunta

```
1. **Pergunta.**
   *Avalia:* o que o recrutador quer saber.
   *Boa resposta:* os pontos que uma boa resposta toca, no nível certo.
```

Na passagem para os dados, a *Boa resposta* dá a resposta modelo e os erros comuns.

## Roupa do entrevistador

O personagem 2D muda de roupa conforme o grupo. São estas as roupas, e cada grupo diz qual usa:

| Código | Roupa |
|---|---|
| `fato` | Fato e gravata ou blazer: banca, direito, gestão, diplomacia |
| `casual` | Camisa ou polo de escritório, sem gravata: tecnologia, marketing, design |
| `bata` | Bata branca com estetoscópio: medicina, farmácia, laboratório |
| `farda-saude` | Farda de enfermagem (pijama hospitalar): enfermagem, técnicos de saúde |
| `obra` | Capacete branco e colete refletor: construção, engenharia de campo |
| `offshore` | Fato-macaco laranja e capacete: petróleo, minas, ofícios industriais |
| `cozinha` | Jaleca de chefe: cozinha, pastelaria |
| `campo` | Chapéu e camisa de campo: agricultura, ambiente, pescas |
| `farda` | Farda institucional: polícia, aviação civil, marinha |
| `professor` | Camisa e casaco de malha: ensino, formação |
| `criativo` | Roupa informal com cor: artes, audiovisual, moda, beleza |

## Mapa: carreira → grupo

As 256 carreiras do catálogo, em 107 grupos. A coluna "Estado" diz se as perguntas já estão escritas.

| Área | Grupo | Carreiras (slug) | Júnior / Pleno / Sénior | Roupa | Estado |
|---|---|---|---|---|---|
| [Tecnologia](tecnologia.md) | TEC-01 Frontend e Mobile | desenvolvedor-frontend, desenvolvedor-mobile | Desenvolvedor Frontend/Mobile Júnior / Desenvolvedor Pleno / Desenvolvedor Sénior | casual | Escrito |
| Tecnologia | TEC-02 Backend e Full-stack | desenvolvedor-backend, desenvolvedor-full-stack | Desenvolvedor Backend Júnior / Desenvolvedor Pleno / Desenvolvedor Sénior ou Tech Lead | casual | Escrito |
| Tecnologia | TEC-03 QA e Testes | engenheiro-de-qa | Testador (QA) Júnior / Engenheiro de QA / QA Lead | casual | Escrito |
| Tecnologia | TEC-04 Análise de Dados e BI | analista-de-dados, analista-de-bi | Analista de Dados Júnior / Analista Pleno / Analista Sénior ou Líder de BI | casual | Escrito |
| Tecnologia | TEC-05 Ciência de Dados | cientista-de-dados | Cientista de Dados Júnior / Cientista de Dados / Cientista de Dados Sénior | casual | Escrito |
| Tecnologia | TEC-06 Engenharia de Dados e Bases de Dados | engenheiro-de-dados, administrador-de-base-de-dados | DBA ou Engenheiro de Dados Júnior / Pleno / Sénior | casual | Escrito |
| Tecnologia | TEC-07 Sistemas e Redes | administrador-de-sistemas, administrador-de-redes | Técnico de Sistemas e Redes / Administrador de Sistemas ou Redes / Arquitecto de Infraestrutura | casual | Escrito |
| Tecnologia | TEC-08 DevOps e Cloud | engenheiro-devops | Técnico DevOps Júnior / Engenheiro DevOps / Engenheiro DevOps Sénior | casual | Escrito |
| Tecnologia | TEC-09 Suporte e Hardware | tecnico-de-suporte, tecnico-de-hardware | Técnico de Helpdesk / Técnico de Suporte N2 / Responsável de Suporte | casual | Escrito |
| Tecnologia | TEC-10 Cibersegurança | analista-de-ciberseguranca | Analista SOC Júnior / Analista de Cibersegurança / Especialista ou Líder de Segurança | casual | Escrito |
| Tecnologia | TEC-11 Telecomunicações | tecnico-de-telecomunicacoes, engenheiro-de-telecomunicacoes | Técnico de Campo de Telecomunicações / Engenheiro de Rede / Engenheiro Sénior de Telecomunicações | obra | Escrito |
| Tecnologia | TEC-12 Design UI/UX | designer-ui-ux | Designer UI/UX Júnior / Designer de Produto / Designer Sénior ou Líder de Design | criativo | Escrito |
| Tecnologia | TEC-13 Design Gráfico e Multimédia | designer-grafico | Designer Gráfico Júnior / Designer Gráfico / Director de Arte | criativo | Escrito |
| Tecnologia | TEC-14 Análise de Sistemas e Produto | analista-de-sistemas, product-manager | Analista de Negócio Júnior / Analista ou Product Manager / Product Manager Sénior | casual | Escrito |
| Tecnologia | TEC-15 Projetos de TI e Agilidade | gestor-de-projetos-de-ti, scrum-master | Assistente de Projeto de TI / Gestor de Projeto ou Scrum Master / Gestor de Programa ou Agile Coach | casual | Escrito |
| Tecnologia | TEC-16 Gestão de TI | gestor-de-ti | Coordenador de TI / Gestor de TI / Director de Sistemas de Informação | fato | Escrito |
| [Saúde](saude.md) | SAU-01 Medicina clínica | medico-clinica-geral, medico-internista, medico-cardiologista, medico-neurologista, medico-dermatologista, medico-psiquiatra | Médico interno / Médico especialista / Chefe de serviço | bata | Escrito |
| Saúde | SAU-02 Pediatria | medico-pediatra | Interno de Pediatria / Pediatra / Chefe de serviço de Pediatria | bata | Escrito |
| Saúde | SAU-03 Saúde materna | medico-ginecologista-obstetra, parteira | Parteira ou Interno de GO / Parteira ou Obstetra / Parteira-chefe ou Chefe de serviço | bata | Escrito |
| Saúde | SAU-04 Cirurgia | cirurgiao-geral, medico-ortopedista, medico-urologista, medico-otorrinolaringologista, medico-oftalmologista | Interno de especialidade cirúrgica / Cirurgião especialista / Chefe de serviço de Cirurgia | bata | Escrito |
| Saúde | SAU-05 Anestesia e Cuidados Intensivos | medico-anestesista, medico-intensivista | Interno / Anestesista ou Intensivista / Director de UCI ou Bloco | bata | Escrito |
| Saúde | SAU-06 Imagiologia | medico-radiologista, tecnico-radiologia | Técnico de Radiologia ou Interno / Técnico ou Radiologista / Coordenador de Imagiologia | bata | Escrito |
| Saúde | SAU-07 Saúde pública | medico-saude-publica, tecnico-saude-publica, tecnico-saude-ambiental | Técnico de Saúde Pública / Técnico ou Médico de Saúde Pública / Coordenador de Programa | farda-saude | Escrito |
| Saúde | SAU-08 Enfermagem | enfermeiro, tecnico-medio-enfermagem | Enfermeiro recém-formado / Enfermeiro / Enfermeiro-chefe | farda-saude | Escrito |
| Saúde | SAU-09 Enfermagem de cuidados críticos e bloco | enfermeiro-cuidados-intensivos, instrumentista-cirurgico | Enfermeiro de UCI ou Instrumentista júnior / Enfermeiro especializado / Enfermeiro-chefe de UCI ou Bloco | farda-saude | Escrito |
| Saúde | SAU-10 Laboratório clínico | tecnico-analises-clinicas, tecnico-anatomia-patologica | Técnico de Laboratório / Técnico Especialista / Responsável de Laboratório | bata | Escrito |
| Saúde | SAU-11 Cardiopneumologia | cardiopneumologista | Cardiopneumologista júnior / Cardiopneumologista / Coordenador de Exames | farda-saude | Escrito |
| Saúde | SAU-12 Electromedicina | tecnico-electromedicina | Técnico de Electromedicina / Técnico Especialista / Responsável de Equipamentos Médicos | casual | Escrito |
| Saúde | SAU-13 Farmácia | farmaceutico, tecnico-farmacia | Técnico de Farmácia ou Farmacêutico júnior / Farmacêutico / Director Técnico | bata | Escrito |
| Saúde | SAU-14 Informação médica | delegado-informacao-medica | Delegado de Informação Médica / Delegado Sénior / Gestor de Produto ou de Zona | fato | Escrito |
| Saúde | SAU-15 Reabilitação | fisioterapeuta, ortoprotesico, ortoptista | Terapeuta júnior / Terapeuta / Coordenador de Reabilitação | farda-saude | Escrito |
| Saúde | SAU-16 Nutrição | nutricionista | Nutricionista júnior / Nutricionista / Coordenador de Nutrição | bata | Escrito |
| Saúde | SAU-17 Saúde oral | medico-dentista, tecnico-estomatologia | Técnico ou Dentista júnior / Médico Dentista / Director Clínico | bata | Escrito |
| [Ciências sociais](ciencias-sociais-e-humanidades.md) | SOC-01 Psicologia | psicologo-clinico, psicologo-escolar, psicologo-forense | Psicólogo júnior / Psicólogo / Psicólogo coordenador | casual | Escrito |
| [Gestão](gestao.md) | GES-01 Contabilidade e Fiscalidade | contabilista, tecnico-de-contabilidade, tecnico-de-impostos | Técnico de Contabilidade / Contabilista / Contabilista-chefe ou Director Fiscal | fato | Escrito |
| Gestão | GES-02 Auditoria e Compliance | auditor, auditor-interno, tecnico-de-compliance | Auditor Assistente / Auditor Sénior (na prática, Pleno) / Gerente de Auditoria ou Compliance Officer | fato | Escrito |
| Gestão | GES-03 Finanças empresariais | analista-financeiro, controller-de-gestao, tesoureiro | Analista Financeiro Júnior / Analista ou Controller / Director Financeiro | fato | Escrito |
| Gestão | GES-04 Risco, Investimento e Actuariado | analista-de-risco, analista-de-investimentos, actuario | Analista Júnior / Analista / Gestor de Risco ou Actuário Responsável | fato | Escrito |
| Gestão | GES-05 Crédito e Cobranças | analista-de-credito, tecnico-de-cobrancas | Técnico de Cobranças ou Analista Júnior / Analista de Crédito / Chefe de Crédito | fato | Escrito |
| Gestão | GES-06 Banca de retalho | gestor-de-clientes-bancario, operador-de-caixa-bancario | Caixa / Gestor de Clientes / Gerente de Balcão | fato | Escrito |
| Gestão | GES-07 Seguros | tecnico-de-seguros, mediador-de-seguros | Técnico de Seguros Júnior / Técnico ou Mediador / Gestor de Sinistros ou de Carteira | fato | Escrito |
| Gestão | GES-08 Gestão e Consultoria | gestor-de-empresas, consultor-de-gestao | Consultor Júnior ou Trainee / Consultor ou Gestor / Director ou Manager | fato | Escrito |
| Gestão | GES-09 Apoio administrativo | assistente-administrativo, secretario-executivo | Assistente Administrativo / Secretário Executivo / Assistente de Direcção | fato | Escrito |
| Gestão | GES-10 Compras e Procurement | tecnico-de-compras, tecnico-de-procurement | Comprador Júnior / Técnico de Procurement / Responsável de Compras e Contratos | fato | Escrito |
| Gestão | GES-11 Recursos Humanos | tecnico-de-recursos-humanos, gestor-de-recursos-humanos, tecnico-de-recrutamento, tecnico-de-salarios, psicologo-do-trabalho | Técnico de RH Júnior / Técnico de RH / Director de RH | fato | Escrito |
| Gestão | GES-12 Vendas | tecnico-comercial, gestor-comercial, comercial-de-ti, gestor-de-loja | Vendedor ou Técnico Comercial / Gestor de Conta ou de Loja / Director Comercial | fato | Escrito |
| Gestão | GES-13 Marketing | gestor-de-marketing, gestor-de-marketing-digital, gestor-de-redes-sociais | Assistente de Marketing / Gestor de Marketing / Director de Marketing | casual | Escrito |
| Gestão | GES-14 Comércio internacional e Alfândega | tecnico-de-comercio-internacional, despachante-aduaneiro | Técnico de Importação / Despachante ou Técnico / Responsável de Comércio Externo | fato | Escrito |
| Gestão | GES-15 Economia | economista, analista-de-estudos-economicos | Economista Júnior / Economista / Economista-chefe | fato | Escrito |
| Gestão | GES-16 Gestão de projetos | gestor-de-projectos, coordenador-de-projectos, planeador-de-projectos, gestor-de-programas-e-portfolio | Assistente ou Planeador Júnior / Gestor de Projeto / Gestor de Programa ou PMO | fato | Escrito |
| [Direito](direito-e-publico.md) | DIR-01 Advocacia e Consultoria jurídica | advogado, jurista | Advogado estagiário ou Jurista Júnior / Advogado ou Jurista / Sócio ou Director Jurídico | fato | Escrito |
| Direito | DIR-02 Magistratura | juiz, procurador | Auditor de justiça (INEJ) / Juiz ou Procurador / Juiz ou Procurador de instância superior | fato | Escrito |
| Direito | DIR-03 Registos e Notariado | conservador-dos-registos, notario | Adjunto / Conservador ou Notário / Conservador ou Notário de 1.ª classe | fato | Escrito |
| Direito | DIR-04 Oficial de justiça | oficial-de-justica | Oficial de diligências / Escrivão / Escrivão de direito ou Secretário judicial | fato | Escrito |
| Direito | DIR-05 Mediação de conflitos | mediador-de-conflitos | Mediador estagiário / Mediador / Coordenador de Centro de Mediação | fato | Escrito |
| [Público](direito-e-publico.md) | PUB-01 Administração pública | tecnico-superior-de-administracao-publica, tecnico-de-contratacao-publica | Técnico Superior de 3.ª / Técnico Superior de 1.ª / Chefe de Departamento | fato | Escrito |
| Público | PUB-02 Relações internacionais | diplomata, tecnico-de-cooperacao-internacional, analista-politico | Adido ou Técnico Júnior / Secretário de Embaixada ou Técnico / Conselheiro ou Coordenador | fato | Escrito |
| Público | PUB-03 Polícia e Investigação criminal | investigador-criminal, oficial-de-policia, perito-criminalista | Subinspector ou Agente / Inspector ou Oficial / Superintendente ou Chefe de Brigada | farda | Escrito |
| Ciências sociais | SOC-02 Intervenção social | assistente-social, tecnico-de-salvaguardas-sociais | Técnico Social Júnior / Assistente Social ou Técnico de Salvaguardas / Coordenador Social | casual | Escrito |
| Ciências sociais | SOC-03 Investigação social | sociologo, antropologo, demografo, investigador-em-ciencias-sociais | Assistente de Investigação / Investigador / Investigador Principal | casual | Escrito |
| [Humanidades](ciencias-sociais-e-humanidades.md) | HUM-01 Património e Arquivos | historiador, arquivista, tecnico-de-patrimonio-cultural | Técnico de Arquivo ou Património / Técnico Superior / Director de Arquivo ou Museu | casual | Escrito |
| [Comunicação](comunicacao-e-artes.md) | COM-01 Jornalismo | jornalista | Jornalista estagiário / Jornalista / Editor ou Chefe de Redacção | casual | Escrito |
| Comunicação | COM-02 Comunicação institucional | tecnico-de-relacoes-publicas, assessor-de-comunicacao | Assistente de Comunicação / Assessor ou Técnico de RP / Director de Comunicação | fato | Escrito |
| Comunicação | COM-03 Audiovisual | editor-de-video, realizador | Assistente de Realização ou Editor Júnior / Editor ou Realizador / Realizador ou Director de Produção | criativo | Escrito |
| Comunicação | COM-04 Línguas | tradutor, interprete, revisor-de-textos, linguista | Tradutor ou Revisor Júnior / Tradutor ou Intérprete / Tradutor ou Intérprete Sénior, Coordenador | casual | Escrito |
| [Artes](comunicacao-e-artes.md) | ART-01 Artes performativas | actor, musico | Actor ou Músico em início / Profissional / Director artístico ou musical | criativo | Escrito |
| Artes | ART-02 Artes visuais e Gestão cultural | artista-plastico, gestor-cultural, gestor-desportivo | Assistente de Produção / Gestor ou Artista / Director de Centro Cultural, Clube ou Galeria | criativo | Escrito |
| Artes | ART-03 Moda e Confecção | designer-de-moda, costureiro | Ajudante de costura ou Designer Júnior / Costureiro ou Designer / Mestre Alfaiate ou Director Criativo | criativo | Escrito |
| [Ciências](ciencias.md) | CIE-01 Ciências da vida e Conservação | biologo, tecnico-de-conservacao-da-natureza | Técnico de Campo / Biólogo / Coordenador de Projecto de Conservação | campo | Escrito |
| Ciências | CIE-02 Laboratório: Química e Biotecnologia | quimico, biotecnologo | Técnico de Laboratório / Químico ou Biotecnólogo / Responsável de Laboratório | bata | Escrito |
| Ciências | CIE-03 Matemática, Física e Estatística | matematico, fisico, estatistico, investigador-cientifico | Estatístico ou Assistente Júnior / Estatístico ou Investigador / Investigador Principal | casual | Escrito |
| Ciências | CIE-04 Mar e Atmosfera | oceanografo, meteorologista | Técnico de Observação / Meteorologista ou Oceanógrafo / Previsor-chefe ou Investigador Principal | campo | Escrito |
| Ciências | CIE-05 Qualidade e Indústria alimentar | tecnico-de-qualidade-alimentar, engenheiro-agroalimentar | Técnico de Qualidade / Engenheiro Agro-Alimentar / Responsável de Qualidade ou de Produção | bata | Escrito |
| [Educação](educacao.md) | EDU-01 Infância, Primário e Educação especial | educador-de-infancia, professor-do-ensino-primario, professor-de-educacao-especial | Professor em início / Professor / Coordenador Pedagógico | professor | Escrito |
| Educação | EDU-02 Ensino secundário (comum + por disciplina) | professor-de-matematica, professor-de-lingua-portuguesa, professor-de-linguas-estrangeiras, professor-de-biologia, professor-de-quimica, professor-de-fisica, professor-de-historia, professor-de-geografia, professor-de-filosofia, professor-de-informatica, professor-do-ensino-tecnico | Professor em início / Professor / Coordenador de Disciplina | professor | Escrito |
| Educação | EDU-03 Gestão escolar e Pedagogia | pedagogo, especialista-de-administracao-da-educacao, director-escolar | Técnico Pedagógico / Pedagogo ou Subdirector / Director Escolar | fato | Escrito |
| Educação | EDU-04 Ensino superior e Formação | docente-do-ensino-superior, formador-profissional, formador-de-tic, tecnico-de-emprego-e-formacao | Assistente ou Formador Júnior / Docente ou Formador / Professor Associado ou Coordenador de Formação | professor | Escrito |
| Educação | EDU-05 Desporto | professor-de-educacao-fisica, treinador-desportivo, preparador-fisico | Treinador adjunto ou Professor em início / Treinador ou Preparador / Treinador principal | casual | Escrito |
| [Engenharia](engenharia.md) | ENG-01 Engenharia civil e Obra | engenheiro-civil, tecnico-de-obras, medidor-orcamentista | Técnico de Obra ou Engenheiro Júnior / Engenheiro de Obra / Director de Obra | obra | Escrito |
| Engenharia | ENG-02 Topografia | topografo | Auxiliar de Topografia / Topógrafo / Chefe de Topografia | obra | Escrito |
| Engenharia | ENG-03 Ofícios da construção | pedreiro, carpinteiro, serralheiro, canalizador | Ajudante / Oficial de 1.ª / Encarregado ou Mestre | obra | Escrito |
| Engenharia | ENG-04 Arquitectura e Urbanismo | arquitecto, urbanista, desenhador-projectista | Desenhador ou Arquitecto estagiário / Arquitecto ou Urbanista / Arquitecto coordenador | criativo | Escrito |
| Engenharia | ENG-05 Água e Saneamento | engenheiro-hidraulico, tecnico-de-recursos-hidricos | Técnico de Hidráulica / Engenheiro Hidráulico / Chefe de Projecto de Água | obra | Escrito |
| Engenharia | ENG-06 Mecânica e Manutenção industrial | engenheiro-mecanico, engenheiro-de-manutencao, engenheiro-mecatronico | Engenheiro Júnior / Engenheiro de Manutenção / Chefe de Manutenção | obra | Escrito |
| Engenharia | ENG-07 Produção industrial | engenheiro-de-producao-industrial | Engenheiro de Produção Júnior / Engenheiro de Produção / Director Fabril | obra | Escrito |
| Engenharia | ENG-08 Segurança no trabalho (HSE) | tecnico-de-seguranca-no-trabalho | Técnico HSE / Supervisor HSE / Gestor HSE | obra | Escrito |
| Engenharia | ENG-09 Electricidade | engenheiro-electrotecnico, tecnico-electricista | Electricista ou Engenheiro Júnior / Engenheiro ou Electricista de 1.ª / Chefe de Electricidade | obra | Escrito |
| Engenharia | ENG-10 Energia solar e renovável | engenheiro-de-energias-renovaveis, tecnico-de-paineis-solares | Instalador Solar / Engenheiro de Renováveis / Gestor de Projectos de Energia | obra | Escrito |
| Engenharia | ENG-11 Frio e Climatização | tecnico-de-frio | Ajudante de Frio / Técnico de Frio / Chefe de Equipa AVAC | obra | Escrito |
| [Petróleo e Minas](petroleo-e-minas.md) | OIL-01 Reservatório e Perfuração | engenheiro-de-petroleos, engenheiro-de-perfuracao | Graduate Engineer / Engenheiro de Petróleos ou Perfuração / Engenheiro Sénior ou Superintendente | offshore | Escrito |
| Petróleo e Minas | OIL-02 Processo, Refinação e Produção | engenheiro-de-processos-de-refinacao, engenheiro-quimico, operador-de-producao-petrolifera | Operador ou Engenheiro de Processo Júnior / Engenheiro de Processo ou Operador Sénior / Supervisor de Produção | offshore | Escrito |
| Petróleo e Minas | OIL-03 Minas e Geociências | engenheiro-de-minas, geologo, geofisico, engenheiro-metalurgico | Geólogo ou Engenheiro Júnior / Geólogo ou Engenheiro / Chefe de Mina ou Geólogo-chefe | offshore | Escrito |
| Petróleo e Minas | OIL-04 Ofícios industriais e Offshore | tecnico-de-manutencao-mecanica, mecanico-de-sonda, soldador-industrial, rigger-e-operador-de-grua, operador-de-maquinas-pesadas | Ajudante ou Roustabout / Técnico ou Operador / Chefe de Equipa ou Supervisor | offshore | Escrito |
| Petróleo e Minas | OIL-05 Instrumentação e Controlo | tecnico-de-instrumentacao | Técnico de Instrumentação Júnior / Técnico de Instrumentação / Supervisor de Instrumentação | offshore | Escrito |
| [Agro e Ambiente](agro-e-ambiente.md) | AGR-01 Agronomia e Produção agrícola | engenheiro-agronomo, tecnico-agropecuario, gestor-de-empresas-agricolas, agricultor-e-criador | Técnico Agrícola / Agrónomo ou Chefe de Fazenda / Director Agrícola | campo | Escrito |
| Agro e Ambiente | AGR-02 Florestas e Ambiente | engenheiro-florestal, engenheiro-do-ambiente, tecnico-de-ambiente | Técnico de Ambiente / Engenheiro do Ambiente ou Florestal / Gestor Ambiental | campo | Escrito |
| Agro e Ambiente | AGR-03 Veterinária e Zootecnia | medico-veterinario, zootecnico | Veterinário ou Zootécnico Júnior / Veterinário / Director Técnico ou Sanitário | campo | Escrito |
| Agro e Ambiente | AGR-04 Pescas e Aquicultura | tecnico-de-aquicultura, tecnico-de-pescas, biologo-marinho | Técnico de Pescas ou Aquicultura / Biólogo ou Técnico Sénior / Gestor de Aquacultura ou de Pescas | campo | Escrito |
| [Logística](logistica.md) | LOG-01 Logística e Armazém | gestor-de-logistica, tecnico-de-logistica | Fiel de Armazém ou Técnico / Técnico ou Gestor de Logística / Director de Logística | casual | Escrito |
| Logística | LOG-02 Transportes e Frota | tecnico-de-transportes, engenheiro-de-transportes, motorista-profissional | Motorista ou Técnico de Frota / Gestor de Frota ou Engenheiro / Director de Transportes | casual | Escrito |
| Logística | LOG-03 Portos e Marinha mercante | gestor-portuario, oficial-da-marinha-mercante | Praticante ou Técnico de Operações / Oficial ou Técnico de Operações / Comandante ou Chefe de Terminal | farda | Escrito |
| Logística | LOG-04 Aviação civil | inspector-de-aviacao-civil | Técnico de Aviação / Inspector / Inspector-chefe | farda | Escrito |
| Logística | LOG-05 Mecânica auto | mecanico-auto | Ajudante de Mecânico / Mecânico / Chefe de Oficina | offshore | Escrito |
| [Hotelaria](hotelaria.md) | HOT-01 Hotelaria e Restauração (gestão e recepção) | gestor-hoteleiro, recepcionista-de-hotel, gestor-de-restauracao | Recepcionista ou Empregado / Chefe de Recepção ou de Sala / Director de Hotel ou Restaurante | fato | Escrito |
| Hotelaria | HOT-02 Turismo | tecnico-de-turismo, guia-turistico | Guia ou Agente de Viagens / Técnico de Turismo / Gestor de Agência ou Operador | casual | Escrito |
| Hotelaria | HOT-03 Cozinha e Pastelaria | chefe-de-cozinha, cozinheiro, pasteleiro | Ajudante de Cozinha ou Commis / Cozinheiro ou Chefe de Partida / Chefe de Cozinha | cozinha | Escrito |
| Hotelaria | HOT-04 Beleza | cabeleireiro, esteticista | Assistente / Cabeleireiro ou Esteticista / Responsável de Salão | criativo | Escrito |
