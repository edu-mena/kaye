import { useTranslation } from 'react-i18next'
import { ButtonLink } from '../components/ui/Button'
import { Icon } from '../components/icons'
import { ProgressBar } from '../components/ui/ProgressBar'
import type { Course } from '../data/kursos/types'
import { KursoPicture } from '../features/kursos/KursoPicture'
import {
  isTopicLocked,
  percent,
  resumeStep,
  stepHref,
  useCurrentKurso,
  useTopicGate,
} from '../features/kursos/shared'
import type { KursoProgress } from '../state/userStore'

/** The Kurso left half-way, one tap from the next lesson; without one, the way to start. */
export function KursoCard() {
  const { t } = useTranslation()
  const current = useCurrentKurso()
  if (current) return <Continue {...current} />

  return (
    <section aria-labelledby="today-kurso" className="rounded-card bg-coal p-5 text-white shadow-lift">
      <h2 id="today-kurso" className="text-2xl leading-tight font-extrabold">
        {t('app.today.startKurso')}
      </h2>
      <p className="mt-1 text-sm font-light text-white/80">{t('app.today.startKursoBody')}</p>
      <ButtonLink to="/kursos" variant="onDark" size="lg" className="mt-4 w-full">
        {t('app.today.seeKursos')}
        <Icon name="arrowRight" className="size-4" />
      </ButtonLink>
    </section>
  )
}

function Continue({ course, share, progress }: { course: Course; share: number; progress: KursoProgress }) {
  const { t } = useTranslation()
  const gate = useTopicGate()
  const step = resumeStep(course, progress)
  const unit = course.units.find((entry) => entry.id === step?.unit)
  // Today's topic is done: the card says so and opens the course instead of the closed lesson.
  const locked = unit !== undefined && isTopicLocked(gate, unit.id, course, progress.done)
  const lesson = unit?.lessons?.find((entry) => entry.id === step?.lesson)?.title ?? t('kursos.review')
  const label = t('kursos.progress', { value: percent(share) })

  return (
    <section
      aria-labelledby="today-kurso"
      className="overflow-hidden rounded-card bg-coal text-white shadow-lift"
    >
      <div className="aspect-[2/1] overflow-hidden">
        <KursoPicture course={course} sizes="100vw" />
      </div>
      <div className="p-5">
        <p className="text-sm font-semibold text-gold">{t('kursos.continueTitle')}</p>
        <h2 id="today-kurso" className="mt-1 text-2xl leading-tight font-extrabold">
          {course.title}
        </h2>
        <p className="mt-1 text-sm font-light text-white/80">
          {locked ? t(gate.lockedNote) : t('app.today.nextLesson', { lesson })}
        </p>
        <div className="mt-4">
          <ProgressBar value={share} tone="gold" track="bg-white/15" label={label} />
          <p className="mt-1 text-xs text-white/80">{label}</p>
        </div>
        <ButtonLink
          to={locked || !step ? `/kursos/${course.id}` : stepHref(course, step)}
          variant="onDark"
          size="lg"
          className="mt-4 w-full"
        >
          {locked ? t('kursos.open') : t('kursos.continue')}
          <Icon name="arrowRight" className="size-4" />
        </ButtonLink>
      </div>
    </section>
  )
}
