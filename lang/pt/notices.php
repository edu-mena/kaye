<?php

// The emails, the push notifications and the pages of the links in the emails. Portuguese is the source;
// en and fr have the same keys (tests/Feature/NoticeTextsTest.php).

return [
    'greeting' => 'Olá!',
    'greeting_name' => 'Olá, :name!',
    'signature' => 'A equipa do Kayé',
    'why' => 'Recebes este email porque o pediste no Kayé.',
    'unsubscribe' => 'Deixar de receber',

    'confirm' => [
        'subject' => 'Confirma o teu email no Kayé',
        'intro' => 'Pediste para te avisarmos quando o Kayé abrir. Confirma que este email é teu e que queres receber os nossos avisos.',
        'action' => 'Confirmar o email',
        'ignore' => 'Não foste tu? Ignora este email: sem confirmação, não te escrevemos mais.',
    ],

    'welcome' => [
        'subject' => 'Bem-vindo ao Kayé',
        'heading' => 'Está confirmado!',
        'intro' => 'Obrigado. Vamos avisar-te quando o Kayé abrir: carreiras, cursos, bolsas e prazos, tudo grátis e feito para Angola.',
        'action' => 'Conhecer o Kayé',
    ],

    'deadline' => [
        'heading' => 'Um prazo que guardaste está a chegar',
        'subject' => 'Faltam :days dias: :title',
        'body' => ':title fecha a :date. Ainda vais a tempo.',
        'action' => 'Ver os meus prazos',
    ],

    'plan' => [
        'heading' => 'O teu plano está à espera',
        'subject' => 'O teu plano para :career: esta semana dá um passo',
        'body' => 'O teu plano para :career está à espera. O próximo passo está na app, em O meu plano.',
        'action' => 'Ver o meu plano',
        'stop_hint' => 'Não queres este lembrete semanal?',
        'stop' => 'Deixar de receber',
    ],

    'session' => [
        'heading' => 'A tua sessão em grupo',
        'subject_day' => 'Amanhã: :title',
        'body_day' => 'A sessão ":title", com :mentor, é amanhã, :date, às :time (hora de Angola). A ligação da chamada está na app, em As minhas sessões.',
        'subject_soon' => 'Daqui a pouco: :title',
        'body_soon' => 'A sessão ":title", com :mentor, começa às :time (hora de Angola). Entra pela app, em As minhas sessões.',
        'subject_cancelled' => 'Cancelada: :title',
        'body_cancelled' => 'A sessão ":title", com :mentor, marcada para :date às :time, foi cancelada pela equipa do Kayé. Vê outras sessões na app.',
        'action' => 'Ver as minhas sessões',
    ],

    'digest' => [
        'heading' => 'Esta semana no Kayé',
        'empty' => 'Esta semana não houve notícias novas.',
        'action' => 'Ver as novidades',
    ],

    'notice' => [
        'action' => 'Abrir o Kayé',
    ],

    'feedback' => [
        'subject' => 'Resposta à tua mensagem',
        'original' => 'Escreveste-nos:',
    ],

    'pages' => [
        'site' => 'Ir para o Kayé',
        'confirmed_title' => 'Email confirmado',
        'confirmed_body' => 'Obrigado! Vamos avisar-te quando o Kayé abrir.',
        'unsubscribed_title' => 'Já não vais receber estes emails',
        'unsubscribed_body' => 'Retirámos o teu consentimento. Podes voltar a ligá-lo nas Definições da app, em "Avisos".',
        'invalid_title' => 'Este link não é válido',
        'invalid_body' => 'Pode ter expirado ou estar incompleto. Copia-o inteiro do email, ou inscreve-te de novo.',
    ],
];
