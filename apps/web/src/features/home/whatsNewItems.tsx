import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { PhotoImg } from '../../components/PhotoImg'
import {
  CertificateScene,
  FairScene,
  FormulaScene,
  LeagueScene,
  PhysicsScene,
  RoundScene,
} from '../../components/StudyScenes'
import { findSubject, writtenTopics } from '../../data/prep'
import { isMinor } from '../../domain/education'
import { todayIso } from '../../domain/scholarships'
import { useUser } from '../../state/userStore'
import { KURSO_SHELF } from '../kursos/catalogue'
import { TEST_PHOTOS } from '../tests/testPhotos'

/** The day of these news, and the last day they show: two weeks later they are no longer new. */
export const WHATS_NEW_DATE = '2026-12-05'
export const WHATS_NEW_UNTIL = '2026-12-19'

export type WhatsNewItem = {
  id: string
  to: string
  title: string
  body: string
  picture: ReactNode
}

const topicCount = (id: string) => {
  const subject = findSubject(id)
  return subject ? writtenTopics(subject).length : 0
}

const kursoPhoto = KURSO_SHELF.programacao?.photo

/**
 * What came out on the last release day, each with its picture and a link to try it: the row "Novo no Kayé" and the
 * guide's presentation (WhatsNewPopup) show the same list. Empty after WHATS_NEW_UNTIL. A subject with no written
 * topic is left out; the ranking is for adults, so a minor does not see it.
 */
export function useWhatsNewItems(): WhatsNewItem[] {
  const { t } = useTranslation()
  const { profile } = useUser()
  if (todayIso() > WHATS_NEW_UNTIL) return []

  const minor = profile ? isMinor(profile.birthYear) : false
  const math = topicCount('matematica-engenharia')
  const physics = topicCount('fisica-engenharia')
  const items: (WhatsNewItem & { show: boolean })[] = [
    {
      id: 'math',
      to: '/preparacao/matematica-engenharia',
      title: t('whatsNew.mathTitle'),
      body: t('whatsNew.mathBody', { count: math }),
      picture: <FormulaScene />,
      show: math > 0,
    },
    {
      id: 'physics',
      to: '/preparacao/fisica-engenharia',
      title: t('whatsNew.physicsTitle'),
      body: t('whatsNew.physicsBody', { count: physics }),
      picture: <PhysicsScene />,
      show: physics > 0,
    },
    {
      id: 'round',
      to: '/preparacao',
      title: t('whatsNew.roundTitle'),
      body: t('whatsNew.roundBody'),
      picture: <RoundScene />,
      show: true,
    },
    {
      id: 'kursos',
      to: '/kursos',
      title: t('whatsNew.kursosTitle'),
      body: t('whatsNew.kursosBody'),
      picture: kursoPhoto ? (
        <PhotoImg photo={kursoPhoto} sizes="18rem" className="size-full object-cover" />
      ) : null,
      show: true,
    },
    {
      id: 'certificate',
      to: '/kursos',
      title: t('whatsNew.certificateTitle'),
      body: t('whatsNew.certificateBody'),
      picture: <CertificateScene />,
      show: true,
    },
    {
      id: 'exams',
      to: '/exames-de-acesso',
      title: t('whatsNew.examsTitle'),
      body: t('whatsNew.examsBody'),
      picture: <PhotoImg photo={TEST_PHOTOS.accessExams} sizes="18rem" className="size-full object-cover" />,
      show: true,
    },
    {
      id: 'fairs',
      to: '/novidades?tipo=eventos',
      title: t('whatsNew.fairsTitle'),
      body: t('whatsNew.fairsBody'),
      picture: <FairScene />,
      show: true,
    },
    {
      id: 'ranking',
      to: '/ranking',
      title: t('whatsNew.rankingTitle'),
      body: t('whatsNew.rankingBody'),
      picture: <LeagueScene />,
      show: !minor,
    },
  ]
  return items.filter((item) => item.show).map(({ show: _show, ...item }) => item)
}
