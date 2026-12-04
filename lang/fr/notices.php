<?php

return [
    'greeting' => 'Bonjour !',
    'greeting_name' => 'Bonjour, :name !',
    'signature' => 'L\'équipe Kayé',
    'why' => 'Tu reçois cet email parce que tu l\'as demandé sur Kayé.',
    'unsubscribe' => 'Se désabonner',

    'confirm' => [
        'subject' => 'Confirme ton email sur Kayé',
        'intro' => 'Tu nous as demandé de te prévenir quand Kayé ouvrira. Confirme que cet email est le tien et que tu veux recevoir nos avis.',
        'action' => 'Confirmer mon email',
        'ignore' => 'Ce n\'est pas toi ? Ignore cet email : sans confirmation, nous ne t\'écrirons plus.',
    ],

    'welcome' => [
        'subject' => 'Bienvenue sur Kayé',
        'heading' => 'C\'est confirmé !',
        'intro' => 'Merci. Nous te préviendrons quand Kayé ouvrira : métiers, formations, bourses et délais, tout gratuit et fait pour l\'Angola.',
        'action' => 'Découvrir Kayé',
    ],

    'deadline' => [
        'heading' => 'Un délai que tu as gardé approche',
        'subject' => 'Plus que :days jours : :title',
        'body' => ':title ferme le :date. Il est encore temps.',
        'action' => 'Voir mes délais',
    ],

    'plan' => [
        'heading' => 'Ton plan t’attend',
        'subject' => 'Ton plan pour :career : cette semaine, fais un pas',
        'body' => 'Ton plan pour :career t’attend. La prochaine étape est dans l’app, dans Mon plan.',
        'action' => 'Voir mon plan',
        'stop_hint' => 'Tu ne veux plus ce rappel hebdomadaire ?',
        'stop' => 'Ne plus le recevoir',
    ],

    'study' => [
        'heading' => 'C’est ton heure d’étude',
        'lines' => [
            '1 % aujourd’hui : 3 minutes suffisent',
            'Un sujet aujourd’hui, un pas de plus vers l’examen',
            'Un peu chaque jour vaut mieux que beaucoup d’un coup',
            'Ton heure d’étude est arrivée : une courte manche et c’est fait',
            'Aujourd’hui compte encore : 3 minutes de Préparation',
            'Étudier un peu chaque jour mène plus loin',
            'Ce que tu apprends aujourd’hui reste pour l’examen',
        ],
        'body' => 'Tu n’as pas encore étudié aujourd’hui. Une manche de 3 minutes dans la Préparation suffit pour que la journée compte.',
        'action' => 'Étudier maintenant',
        'stop_hint' => 'Tu veux changer l’heure ou ne plus le recevoir ? Dans l’app, dans Paramètres ou Notifications.',
    ],

    'session' => [
        'heading' => 'Ta session en groupe',
        'subject_day' => 'Demain : :title',
        'body_day' => 'La session « :title », avec :mentor, a lieu demain, :date, à :time (heure de l’Angola). Le lien de l’appel est dans l’app, dans Mes sessions.',
        'subject_soon' => 'Bientôt : :title',
        'body_soon' => 'La session « :title », avec :mentor, commence à :time (heure de l’Angola). Entre depuis l’app, dans Mes sessions.',
        'subject_cancelled' => 'Annulée : :title',
        'body_cancelled' => 'La session « :title », avec :mentor, prévue le :date à :time, a été annulée par l’équipe de Kayé. Vois d’autres sessions dans l’app.',
        'action' => 'Voir mes sessions',
    ],

    'digest' => [
        'heading' => 'Cette semaine sur Kayé',
        'empty' => 'Pas de nouvelles cette semaine.',
        'action' => 'Voir les nouveautés',
    ],

    'notice' => [
        'action' => 'Ouvrir Kayé',
    ],

    'feedback' => [
        'subject' => 'Réponse à ton message',
        'original' => 'Tu nous as écrit :',
    ],

    'pages' => [
        'site' => 'Aller sur Kayé',
        'confirmed_title' => 'Email confirmé',
        'confirmed_body' => 'Merci ! Nous te préviendrons quand Kayé ouvrira.',
        'unsubscribed_title' => 'Tu ne recevras plus ces emails',
        'unsubscribed_body' => 'Nous avons retiré ton consentement. Tu peux le réactiver dans les Réglages de l\'app, sous « Avis ».',
        'invalid_title' => 'Ce lien n\'est pas valide',
        'invalid_body' => 'Il a peut-être expiré ou il est incomplet. Copie-le en entier depuis l\'email, ou inscris-toi à nouveau.',
    ],
];
