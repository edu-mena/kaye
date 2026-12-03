import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { TextAreaField, TextField } from '../../components/ui/Field'
import type { ProposalExtras } from '../../data/institution'
import { ApiError } from '../../lib/api'

type ProposalFormProps = {
  /** The fields of this proposal. */
  children: ReactNode
  /** How many fields changed: nothing is sent without one. */
  changed: number
  /** What the person got wrong before sending, already in their language; null when it is fine. */
  problem?: string | null
  send: (extras: ProposalExtras) => Promise<unknown>
  onDone: () => void
}

/**
 * The end of every proposal an institution sends (ADR 0031 and 0032): where it can be checked, a word for the
 * reviewer, why it was not sent, and the buttons. Sent, the page is read again with the proposal waiting.
 */
export function ProposalForm({ children, changed, problem = null, send, onDone }: ProposalFormProps) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [source, setSource] = useState('')
  const [note, setNote] = useState('')
  const [tried, setTried] = useState(false)
  const mutation = useMutation({
    mutationFn: () =>
      send({
        ...(source.trim() ? { source: source.trim() } : {}),
        ...(note.trim() ? { note: note.trim() } : {}),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['institution-page'] })
      onDone()
    },
  })
  const status = mutation.error instanceof ApiError ? mutation.error.status : 0
  const failure =
    tried && changed === 0
      ? t('ourPage.nothingChanged')
      : tried && problem
        ? problem
        : !mutation.error
          ? null
          : status === 422
            ? t('ourPage.invalid')
            : t('mentorSim.sendFailed')

  return (
    <form
      noValidate
      className="mt-4 space-y-4"
      onSubmit={(event) => {
        event.preventDefault()
        setTried(true)
        if (changed > 0 && !problem) mutation.mutate()
      }}
    >
      {children}
      <TextField
        label={t('ourPage.source')}
        hint={t('ourPage.sourceHint')}
        type="url"
        inputMode="url"
        placeholder="https://"
        value={source}
        onChange={(event) => setSource(event.target.value)}
      />
      <TextAreaField
        label={t('ourPage.note')}
        value={note}
        rows={2}
        maxLength={500}
        onChange={(event) => setNote(event.target.value)}
      />
      {failure && <p className="text-sm font-normal text-coral">{failure}</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={mutation.isPending}>
          {t(mutation.isPending ? 'mentorSim.sending' : 'ourPage.send')}
        </Button>
        <Button type="button" variant="ghost" onClick={onDone} disabled={mutation.isPending}>
          {t('mentorSim.cancel')}
        </Button>
      </div>
    </form>
  )
}
