<?php

return [
    'greeting' => 'Hello!',
    'greeting_name' => 'Hello, :name!',
    'signature' => 'The Kayé team',
    'why' => 'You get this email because you asked for it on Kayé.',
    'unsubscribe' => 'Unsubscribe',

    'confirm' => [
        'subject' => 'Confirm your email on Kayé',
        'intro' => 'You asked us to tell you when Kayé opens. Confirm that this email is yours and that you want our notices.',
        'action' => 'Confirm my email',
        'ignore' => 'Not you? Ignore this email: without a confirmation we will not write again.',
    ],

    'welcome' => [
        'subject' => 'Welcome to Kayé',
        'heading' => 'You are confirmed!',
        'intro' => 'Thank you. We will tell you when Kayé opens: careers, courses, scholarships and deadlines, all free and made for Angola.',
        'action' => 'Discover Kayé',
    ],

    'deadline' => [
        'heading' => 'A deadline you saved is coming up',
        'subject' => ':days days left: :title',
        'body' => ':title closes on :date. There is still time.',
        'action' => 'See my deadlines',
    ],

    'plan' => [
        'heading' => 'Your plan is waiting',
        'subject' => 'Your plan for :career: take a step this week',
        'body' => 'Your plan for :career is waiting. The next step is in the app, under My plan.',
        'action' => 'See my plan',
        'stop_hint' => "Don't want this weekly reminder?",
        'stop' => 'Stop receiving it',
    ],

    'study' => [
        'heading' => 'It is your study time',
        'lines' => [
            '1% today: 3 minutes are enough',
            'One topic today, one step closer to the exam',
            'A little every day beats a lot at once',
            'Your study time is here: one short round and it is done',
            'Today still counts: 3 minutes of Preparation',
            'A little study each day takes you further',
            'What you learn today stays for the exam',
        ],
        'body' => "You haven't studied today yet. One 3-minute round in Preparation is enough for the day to count.",
        'action' => 'Study now',
        'stop_hint' => 'Want to change the time or stop receiving it? In the app, under Settings or Notifications.',
    ],

    'session' => [
        'heading' => 'Your group session',
        'subject_day' => 'Tomorrow: :title',
        'body_day' => 'The session ":title", with :mentor, is tomorrow, :date, at :time (Angola time). The link of the call is in the app, in My sessions.',
        'subject_soon' => 'Soon: :title',
        'body_soon' => 'The session ":title", with :mentor, starts at :time (Angola time). Join from the app, in My sessions.',
        'subject_cancelled' => 'Cancelled: :title',
        'body_cancelled' => 'The session ":title", with :mentor, set for :date at :time, was cancelled by the Kayé team. See other sessions in the app.',
        'action' => 'See my sessions',
    ],

    'digest' => [
        'heading' => 'This week on Kayé',
        'empty' => 'There was no new news this week.',
        'action' => 'See the news',
    ],

    'notice' => [
        'action' => 'Open Kayé',
    ],

    'feedback' => [
        'subject' => 'A reply to your message',
        'original' => 'You wrote to us:',
    ],

    'pages' => [
        'site' => 'Go to Kayé',
        'confirmed_title' => 'Email confirmed',
        'confirmed_body' => 'Thank you! We will tell you when Kayé opens.',
        'unsubscribed_title' => 'You will no longer get these emails',
        'unsubscribed_body' => 'We withdrew your consent. You can turn it back on in the app\'s Settings, under "Notices".',
        'invalid_title' => 'This link is not valid',
        'invalid_body' => 'It may have expired or be incomplete. Copy all of it from the email, or sign up again.',
    ],
];
