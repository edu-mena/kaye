import type { LegalDoc } from './LegalDocument'

// The public page Google Play asks for (docs/play-store.md): how to delete an account without the app.
// It says what Accounts::delete and eraseEverything() do today; change them and this text together.

export const DELETION: LegalDoc = {
  pt: {
    intro: 'Como apagar a tua conta Kayé e os dados dela, na app, no site ou por email.',
    summary: [
      'Podes apagar a conta tu, na app ou no site, em Configurações → «Apagar os meus dados». É imediato e não dá para desfazer.',
      'Não precisas da app: entra no site com a mesma conta Google, ou escreve-nos.',
      'Por email, respondemos no prazo de 30 dias.',
    ],
    sections: [
      {
        id: 'tu',
        title: 'Apagar tu a conta',
        body: [
          [
            'Na app Kayé: separador «Eu» → «Configurações» → «Apagar os meus dados» → confirma.',
            'No site kayeangola.com: entra com a tua conta Google → «Configurações» → «Apagar os meus dados» → confirma.',
          ],
          'Se não houver rede, nada é apagado: tenta outra vez.',
        ],
      },
      {
        id: 'email',
        title: 'Pedir por email',
        body: [
          'Se não consegues entrar, escreve para {email} a partir do email da tua conta Google, com o assunto «Apagar a minha conta». Podemos pedir-te que confirmes que a conta é tua. Não custa nada.',
          'Também podes usar este endereço para pedir que apaguemos só parte dos teus dados.',
        ],
      },
      {
        id: 'apagado',
        title: 'O que é apagado',
        body: [
          'Ao apagar a conta, apagamos de vez:',
          [
            'a conta (nome, email e identificador do Google) e o perfil;',
            'os resultados, o percurso, o CV e o que guardaste;',
            'os comentários, o pseudónimo e os pontos do ranking;',
            'os consentimentos, as subscrições de notificações, as mensagens e as sessões abertas;',
            'a página pública do cartão que tenhas criado, se apagares a partir do aparelho onde a criaste.',
          ],
        ],
      },
      {
        id: 'fica',
        title: 'O que fica, e por quanto tempo',
        body: [
          [
            'Entrevistas e CVs que enviaste para feedback: não estão ligados à conta. Ficam cifrados e são apagados 12 meses depois do envio, ou antes, se pedires por email.',
            'Lista de espera e críticas ou ideias que nos deixaste: até pedires a remoção por email.',
            'Cópias de segurança: até 30 dias.',
            'Registos técnicos: 14 dias.',
          ],
          'Uma página pública do cartão criada noutro aparelho desliga-se nesse aparelho, ou pede-nos por email e envia a ligação.',
        ],
      },
    ],
  },
  en: {
    intro: 'How to delete your Kayé account and its data, in the app, on the website or by email.',
    summary: [
      'You can delete the account yourself, in the app or on the website, under Settings → “Delete my data”. It happens at once and cannot be undone.',
      'You do not need the app: sign in on the website with the same Google account, or write to us.',
      'By email, we answer within 30 days.',
    ],
    sections: [
      {
        id: 'tu',
        title: 'Delete the account yourself',
        body: [
          [
            'In the Kayé app: “Me” tab → “Settings” → “Delete my data” → confirm.',
            'On kayeangola.com: sign in with your Google account → “Settings” → “Delete my data” → confirm.',
          ],
          'With no connection, nothing is deleted: try again.',
        ],
      },
      {
        id: 'email',
        title: 'Ask by email',
        body: [
          'If you cannot sign in, write to {email} from the email of your Google account, with the subject “Delete my account”. We may ask you to confirm the account is yours. It is free.',
          'You can use the same address to ask us to delete only part of your data.',
        ],
      },
      {
        id: 'apagado',
        title: 'What is deleted',
        body: [
          'When you delete the account, we delete for good:',
          [
            'the account (name, email and Google identifier) and the profile;',
            'your results, your path, your CV and what you saved;',
            'your comments, your pseudonym and your ranking points;',
            'your consents, notification subscriptions, messages and open sessions;',
            'the public card page you created, if you delete from the device where you created it.',
          ],
        ],
      },
      {
        id: 'fica',
        title: 'What stays, and for how long',
        body: [
          [
            'Interviews and CVs you sent for feedback: they are not linked to the account. They stay encrypted and are deleted 12 months after you sent them, or earlier if you ask by email.',
            'The waiting list and the feedback or ideas you left us: until you ask by email to remove them.',
            'Backups: up to 30 days.',
            'Technical logs: 14 days.',
          ],
          'A public card page created on another device is turned off on that device, or ask us by email and send the link.',
        ],
      },
    ],
  },
  fr: {
    intro: 'Comment supprimer ton compte Kayé et ses données, dans l’app, sur le site ou par email.',
    summary: [
      'Tu peux supprimer le compte toi-même, dans l’app ou sur le site, dans Paramètres → « Effacer mes données ». C’est immédiat et irréversible.',
      'Tu n’as pas besoin de l’app : connecte-toi sur le site avec le même compte Google, ou écris-nous.',
      'Par email, nous répondons sous 30 jours.',
    ],
    sections: [
      {
        id: 'tu',
        title: 'Supprimer le compte toi-même',
        body: [
          [
            'Dans l’app Kayé : onglet « Moi » → « Paramètres » → « Effacer mes données » → confirme.',
            'Sur kayeangola.com : connecte-toi avec ton compte Google → « Paramètres » → « Effacer mes données » → confirme.',
          ],
          'Sans réseau, rien n’est effacé : réessaie.',
        ],
      },
      {
        id: 'email',
        title: 'Demander par email',
        body: [
          'Si tu n’arrives pas à te connecter, écris à {email} depuis l’email de ton compte Google, avec l’objet « Supprimer mon compte ». Nous pouvons te demander de confirmer que le compte est à toi. C’est gratuit.',
          'La même adresse sert à demander la suppression d’une partie seulement de tes données.',
        ],
      },
      {
        id: 'apagado',
        title: 'Ce qui est supprimé',
        body: [
          'Quand tu supprimes le compte, nous effaçons définitivement :',
          [
            'le compte (nom, email et identifiant Google) et le profil ;',
            'tes résultats, ton parcours, ton CV et ce que tu as enregistré ;',
            'tes commentaires, ton pseudonyme et tes points du classement ;',
            'tes consentements, les abonnements aux notifications, les messages et les sessions ouvertes ;',
            'la page publique de ta carte, si tu supprimes depuis l’appareil où tu l’as créée.',
          ],
        ],
      },
      {
        id: 'fica',
        title: 'Ce qui reste, et combien de temps',
        body: [
          [
            'Les entretiens et les CV envoyés pour avoir un retour : ils ne sont pas liés au compte. Ils restent chiffrés et sont effacés 12 mois après l’envoi, ou avant si tu le demandes par email.',
            'La liste d’attente et les avis ou idées que tu nous as laissés : jusqu’à ce que tu demandes leur retrait par email.',
            'Copies de sauvegarde : jusqu’à 30 jours.',
            'Journaux techniques : 14 jours.',
          ],
          'Une page publique de carte créée sur un autre appareil se désactive sur cet appareil, ou demande-le-nous par email avec le lien.',
        ],
      },
    ],
  },
}
