import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ReviewState } from '../../components/ReviewState'
import { Button } from '../../components/ui/Button'
import { CheckboxField, SelectField } from '../../components/ui/Field'
import { Panel } from '../../components/ui/Panel'
import { sendCv } from '../../data/mentor'
import { useCareers } from '../../data/queries'
import type { CvDocument } from '../../data/types'
import { isMinor } from '../../domain/education'
import { sentToday } from '../../domain/interviews'
import { ApiError } from '../../lib/api'
import { userActions, useUser } from '../../state/userStore'

/** Each one is read by a person: two a day keeps the reviews possible. */
const CV_REVIEWS_PER_DAY = 2

type Problem = 'cvReview.tooMany' | 'cvReview.notReady' | 'cvReview.sendFailed'

/** Nothing to review yet: the server wants at least a summary, a job, a course, a project or a skill. */
const hasSomethingToReview = (cv: CvDocument['cv']) =>
  Boolean(cv.summary.trim()) ||
  cv.experience.length + cv.education.length + cv.projects.length + cv.skills.length > 0

/**
 * "Pedir revisão a um mentor" (ADR 0030), in the CV editor: the CV goes to the mentors of the chosen profession. The
 * server keeps the text only: the contact, the links and the surname are taken off here, before sending, and again
 * there. Minors confirm that their guardian knows. The review comes back under the CV, with the id the server gave.
 */
export function CvReviewPanel({ document }: { document: CvDocument }) {
  const { t, i18n } = useTranslation()
  const { profile, cvReviews = [] } = useUser()
  const { data: careers = [] } = useCareers()
  const detailed = careers
    .filter((career) => career.detailed)
    .toSorted((a, b) => a.name.localeCompare(b.name))
  const [open, setOpen] = useState(false)
  const [career, setCareer] = useState(document.target?.career ?? '')
  const [consent, setConsent] = useState(false)
  const [guardian, setGuardian] = useState(profile?.guardianInformed ?? false)
  const [sending, setSending] = useState(false)
  const [problem, setProblem] = useState<Problem | null>(null)
  const minor = profile ? isMinor(profile.birthYear) : false
  const left = Math.max(0, CV_REVIEWS_PER_DAY - sentToday(cvReviews))
  const picked = detailed.find((option) => option.slug === career)
  const ready =
    Boolean(profile && picked) && consent && (!minor || guardian) && hasSomethingToReview(document.cv)

  const send = async () => {
    if (!profile || !picked || !ready) return
    setSending(true)
    setProblem(null)
    try {
      const { id } = await sendCv({
        career: { slug: picked.slug, name: picked.name },
        locale: i18n.language.slice(0, 2),
        candidate: { birthYear: profile.birthYear, guardianInformed: guardian },
        // The contact, the links and the surname never leave the device.
        cv: { ...document.cv, name: document.cv.name.trim().split(/\s+/)[0] ?? '', contact: '', links: [] },
      })
      userActions.addCvReview({ at: new Date().toISOString(), id, career: picked.name })
      setOpen(false)
      setConsent(false)
    } catch (failure) {
      const status = failure instanceof ApiError ? failure.status : 0
      setProblem(
        status === 429 ? 'cvReview.tooMany' : status === 422 ? 'cvReview.notReady' : 'cvReview.sendFailed',
      )
    } finally {
      setSending(false)
    }
  }

  if (!profile) return null
  return (
    <Panel id="cv-review" icon="users" title={t('cvReview.title')}>
      <p className="text-sm font-light text-copy">{t('cvReview.intro')}</p>
      {!open ? (
        <>
          <p className={`mt-3 text-sm ${left === 0 ? 'font-normal text-coral' : 'font-light text-muted'}`}>
            {left === 0 ? t('cvReview.limitReached') : t('cvReview.limitLeft', { count: left })}
          </p>
          <Button className="mt-3" size="sm" disabled={left === 0} onClick={() => setOpen(true)}>
            {t('cvReview.ask')}
          </Button>
        </>
      ) : (
        <div className="mt-4 space-y-4">
          <SelectField
            label={t('cvReview.career')}
            placeholder={t('cvReview.pickCareer')}
            options={detailed.map((option) => ({ value: option.slug, label: option.name }))}
            value={career}
            onChange={(event) => setCareer(event.target.value)}
          />
          {!hasSomethingToReview(document.cv) && (
            <p className="text-sm font-normal text-coral">{t('cvReview.nothingYet')}</p>
          )}
          <CheckboxField
            label={t('cvReview.consent')}
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
          />
          {minor && (
            <CheckboxField
              label={t('cvReview.guardian')}
              checked={guardian}
              onChange={(event) => setGuardian(event.target.checked)}
            />
          )}
          {problem && <p className="text-sm font-normal text-coral">{t(problem)}</p>}
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => void send()} disabled={!ready || sending}>
              {t(sending ? 'cvReview.sending' : 'cvReview.send')}
            </Button>
            <Button variant="ghost" onClick={() => setOpen(false)} disabled={sending}>
              {t('cvReview.cancel')}
            </Button>
          </div>
          <p className="text-xs font-light text-muted">{t('cvReview.privacy')}</p>
        </div>
      )}
      {cvReviews.length > 0 && (
        <ul className="mt-4 divide-y divide-line text-sm font-light text-copy">
          {cvReviews.slice(0, 5).map((entry) => (
            <li key={entry.id} className="flex items-center justify-between gap-3 py-2">
              <span>
                {new Date(entry.at).toLocaleDateString(i18n.language)} · {entry.career}
              </span>
              <ReviewState kind="cv" id={entry.id} />
            </li>
          ))}
        </ul>
      )}
    </Panel>
  )
}
