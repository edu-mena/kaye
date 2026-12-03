import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Chip } from '../../components/ui/Chip'
import type { MentorWorkItem } from '../../data/mentor'

const TONE = {
  received: 'neutral',
  accepted: 'success',
  published: 'success',
  scheduled: 'success',
  refused: 'coral',
  cancelled: 'coral',
} as const

type MentorWorkListProps = {
  /** The list from the server; undefined while it loads. */
  items: MentorWorkItem[] | undefined
  failed: boolean
  careerName: (slug: string) => string
  /** The texts of this kind of work: `${prefix}.intro`, `.write`, `.none`, `.status_*` and `.note`. */
  prefix: 'mentorSim' | 'mentorPost' | 'mentorSession' | 'ads'
  onWrite: () => void
}

/**
 * The mentor's own work of one kind (ADR 0030): what it is for, the button to write one, and each one sent with
 * what the team answered.
 */
export function MentorWorkList({ items, failed, careerName, prefix, onWrite }: MentorWorkListProps) {
  const { t, i18n } = useTranslation()
  return (
    <div className="mt-6 space-y-4">
      <Card tone="gray" className="space-y-3">
        <p className="text-sm font-light text-copy">{t(`${prefix}.intro`)}</p>
        <Button size="sm" onClick={onWrite}>
          <Icon name="plus" className="size-4" />
          {t(`${prefix}.write`)}
        </Button>
      </Card>
      {failed && <p className="text-sm font-normal text-coral">{t('mentorReview.loadFailed')}</p>}
      {items?.length === 0 && <p className="text-sm font-light text-muted">{t(`${prefix}.none`)}</p>}
      {items && items.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.id}>
              <Card className="flex h-full flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-semibold text-night">{item.title}</h2>
                  <Chip tone={TONE[item.status]}>{t(`${prefix}.status_${item.status}`)}</Chip>
                </div>
                <p className="text-sm font-light text-copy">
                  {careerName(item.career)} · {new Date(item.sentAt).toLocaleDateString(i18n.language)}
                </p>
                {item.detail && <p className="text-sm font-normal text-night">{item.detail}</p>}
                {item.note && (
                  <p className="rounded-2xl bg-ash-100 p-3 text-sm font-light text-copy">
                    {t(`${prefix}.note`, { note: item.note })}
                  </p>
                )}
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
