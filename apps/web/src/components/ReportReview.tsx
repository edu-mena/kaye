import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { reportReview, REPORT_REASONS, type ReportReason } from '../data/mentor'
import { Button } from './ui/Button'
import { SelectField, TextAreaField } from './ui/Field'

type ReportReviewProps = { kind: 'interview' | 'cv'; id: string }

/**
 * "Denunciar esta revisão" (ADR 0030): why, and a few words for the team if the person wants. Sent, the server holds
 * the review at once: the thanks stay on screen, and the next read says it is waiting again. No `<form>`: it can sit inside the CV editor's form.
 */
export function ReportReview({ kind, id }: ReportReviewProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState<ReportReason | ''>('')
  const [text, setText] = useState('')
  const report = useMutation({
    mutationFn: () =>
      reportReview(kind, id, {
        reason: reason as ReportReason,
        ...(text.trim() ? { text: text.trim() } : {}),
      }),
  })

  if (report.isSuccess)
    return <p className="mt-2 text-xs font-normal text-night">{t('reviewReport.thanks')}</p>
  if (!open) {
    return (
      <Button type="button" variant="ghost" size="xs" className="mt-2" onClick={() => setOpen(true)}>
        {t('reviewReport.open')}
      </Button>
    )
  }
  return (
    <div className="mt-3 space-y-3 border-t border-line pt-3">
      <SelectField
        label={t('reviewReport.reason')}
        placeholder={t('reviewReport.pickReason')}
        options={REPORT_REASONS.map((value) => ({ value, label: t(`reviewReport.reason_${value}`) }))}
        value={reason}
        onChange={(event) => setReason(event.target.value as ReportReason)}
      />
      <TextAreaField
        label={t('reviewReport.text')}
        value={text}
        maxLength={300}
        onChange={(event) => setText(event.target.value)}
      />
      {report.isError && <p className="text-sm font-normal text-coral">{t('reviewReport.failed')}</p>}
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          disabled={!reason || report.isPending}
          onClick={() => report.mutate()}
        >
          {t('reviewReport.send')}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={report.isPending}
          onClick={() => setOpen(false)}
        >
          {t('mentorSim.cancel')}
        </Button>
      </div>
    </div>
  )
}
