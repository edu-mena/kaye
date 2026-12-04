<?php

/*
|--------------------------------------------------------------------------
| Collected news (docs/fontes-de-noticias.md)
|--------------------------------------------------------------------------
|
| `php artisan kaye:fetch-news` reads these feeds every 2 hours. Only a source whose robots.txt and terms were
| read and allow it is listed; the others stay out, with the reason, in the doc.
*/

return [

    /** Request limits: seconds per request, items read from each source and kept per run, bytes per answer. */
    'timeout' => 15,
    'max_items_per_source' => 40,
    'max_new_per_run' => 60,
    'max_bytes' => 2_000_000,
    'pause_seconds' => 3,

    /**
     * The summary of each piece, written by the Claude API from the article's text (docs/decisoes/0023). Without a
     * key nothing is sent and the pieces keep the feed's lead. Only the public article text leaves the server.
     */
    'ai' => [
        'key' => (string) env('ANTHROPIC_API_KEY', ''),
        'model' => (string) env('NEWS_AI_MODEL', 'claude-haiku-5-5'),
        'url' => 'https://api.anthropic.com/v1/messages',
        'timeout' => 40,
        'max_per_run' => 15,
        'max_attempts' => 3,
        'max_page_bytes' => 1_500_000,
        'max_text_chars' => 8000,
        'min_text_chars' => 300,
    ],

    /** The robot's name, as the scrapers' (scrapers/jobs/http.py). */
    'user_agent' => 'KayeBot/1.0 (+https://github.com/edu-mena/kaye)',

    /** @var list<array{id: string, name: string, type: 'rss'|'sitemap', url: string}> */
    'sources' => [
        ['id' => 'novo-jornal', 'name' => 'Novo Jornal', 'type' => 'sitemap', 'url' => 'https://novojornal.co.ao/google_news.ashx'],
        ['id' => 'expansao', 'name' => 'Expansão', 'type' => 'sitemap', 'url' => 'https://expansao.co.ao/google_news.ashx'],
        ['id' => 'maptss', 'name' => 'MAPTSS', 'type' => 'rss', 'url' => 'https://maptss.gov.ao/feed/'],
    ],

    /**
     * Sections that are not news for Kayé: paid content (nothing paid enters Kayé), cartoons and sport. Opinion stays (Eduardo, 4/12/2026). Matched in the link's path.
     *
     * @var list<string>
     */
    'excluded_paths' => ['/patrocinado/', '/cartoon/', '/desporto/'],

    /**
     * Words that make a piece about training, work, grants, public competitions or careers (no accents, lowercase).
     * Matched as whole words or phrases.
     *
     * @var list<string>
     */
    'topics' => [
        'bolsa de estudo', 'bolsas de estudo', 'bolsas de merito', 'bolsas internas', 'bolsas externas', 'bolseiro',
        'bolseiros', 'concurso publico', 'concursos publicos',
        'emprego', 'empregos', 'desemprego', 'vagas', 'recrutamento', 'estagio', 'estagios', 'formacao profissional',
        'formacao', 'ensino superior', 'universidade', 'universidades', 'instituto superior', 'politecnico', 'curso',
        'cursos', 'exame de acesso', 'exames de acesso', 'ano lectivo', 'ano letivo', 'primeiro emprego',
        'empreendedorismo', 'carreira', 'carreiras', 'qualificacao', 'competencias', 'escola superior',
        'ensino tecnico', 'tecnico-profissional', 'exame de admissao', 'exames de admissao',
    ],

    /**
     * Sectors of the catalogue whose employers fill the crime and politics pages (ministries, courts, hospitals): their
     * name alone does not make a piece about work; it needs a word of `topics` too.
     *
     * @var list<string>
     */
    'topic_needed_sectors' => ['estado', 'justica', 'saude'],

    /**
     * Career names that are also common words ("livro físico", "indústria química"): a piece is not linked to them.
     *
     * @var list<string>
     */
    'ambiguous_careers' => ['fisico', 'quimico', 'matematico', 'estatistico', 'farmaceutico', 'interprete'],

    /**
     * Words of each area of the catalogue (slugs as in `areas`), no accents, lowercase.
     *
     * @var array<string, list<string>>
     */
    'area_keywords' => [
        'technology' => ['tecnologia', 'informatica', 'software', 'programacao', 'ciberseguranca', 'inteligencia artificial', 'telecomunicacoes', 'digital'],
        'engineering' => ['engenharia', 'engenheiro', 'engenheiros', 'construcao civil', 'electricidade', 'eletricidade'],
        'oil_mining' => ['petroleo', 'petrolifero', 'gas natural', 'mineracao', 'diamantes', 'sonangol'],
        'health' => ['saude', 'medico', 'medicos', 'enfermagem', 'enfermeiro', 'enfermeiros', 'hospital', 'hospitais', 'farmacia'],
        'education' => ['educacao', 'professores', 'professor', 'escola', 'escolas', 'ensino', 'alunos', 'estudantes'],
        'business' => ['economia', 'gestao', 'contabilidade', 'banca', 'banco', 'bancos', 'financas', 'seguros', 'comercio'],
        'legal' => ['direito', 'juridico', 'tribunal', 'advocacia', 'advogado', 'advogados', 'justica'],
        'public' => ['administracao publica', 'funcao publica', 'concurso publico', 'concursos publicos', 'servico publico'],
        'communication' => ['comunicacao social', 'jornalismo', 'jornalista', 'marketing', 'publicidade', 'audiovisual'],
        'agriculture' => ['agricultura', 'agricola', 'agro', 'pecuaria', 'pescas', 'agropecuaria'],
        'hospitality' => ['turismo', 'hotelaria', 'hotel', 'hoteis', 'restauracao', 'gastronomia'],
        'logistics' => ['logistica', 'transportes', 'transporte', 'portos', 'aviacao', 'caminho de ferro'],
        'sciences' => ['ciencia', 'ciencias', 'investigacao cientifica', 'investigadores', 'biologia', 'quimica'],
    ],

];
