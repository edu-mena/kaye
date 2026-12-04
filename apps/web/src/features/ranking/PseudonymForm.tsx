import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { TextField } from '../../components/ui/Field'
import { PSEUDONYM_PATTERN, putPseudonym } from '../../data/ranking'
import { ApiError } from '../../lib/api'
import { setMyPseudonym, useAccount } from '../../state/accountSync'

/** The message for a refusal of the server, or for a name that breaks the rule before it is sent. */
function useRefusal() {
  const { t, i18n } = useTranslation()
  const date = (day: string) => new Date(`${day}T12:00:00Z`).toLocaleDateString(i18n.language)
  return (error: unknown): string => {
    if (!(error instanceof ApiError)) return t('ranking.pseudonymFailed')
    switch (error.code) {
      case 'taken':
        return t('ranking.pseudonymTaken')
      case 'forbidden':
        return t('ranking.pseudonymForbidden')
      case 'too_soon':
        return typeof error.body.opensOn === 'string'
          ? t('ranking.pseudonymTooSoon', { date: date(error.body.opensOn) })
          : t('ranking.pseudonymFailed')
      default:
        return error.status === 422 ? t('ranking.pseudonymInvalid') : t('ranking.pseudonymFailed')
    }
  }
}

/**
 * The public name in the ranking (ADR 0033), for adults with an account only: it says that it is public,
 * checks the rule before sending, and shows the server's refusal (taken, not allowed, too soon).
 */
export function PseudonymForm({ onSaved }: { onSaved?: () => void }) {
  const { t } = useTranslation()
  const { status, me } = useAccount()
  const refusal = useRefusal()
  const [value, setValue] = useState(me?.pseudonym ?? '')
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  if (status !== 'signedIn' || !me || me.minor) return null

  async function save(event: FormEvent) {
    event.preventDefault()
    setSaved(false)
    const pseudonym = value.trim()
    if (!PSEUDONYM_PATTERN.test(pseudonym)) {
      setError(t('ranking.pseudonymInvalid'))
      return
    }
    setSaving(true)
    setError(null)
    try {
      const answer = await putPseudonym(pseudonym)
      setMyPseudonym(answer.pseudonym)
      setSaved(true)
      onSaved?.()
    } catch (caught) {
      setError(refusal(caught))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={(event) => void save(event)} className="space-y-3" noValidate>
      <p className="rounded-xl bg-gold/15 px-3 py-2 text-sm text-night">{t('ranking.pseudonymPublic')}</p>
      <TextField
        label={t('ranking.pseudonymLabel')}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        maxLength={20}
        error={error}
        hint={t('ranking.pseudonymRules')}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="sm" disabled={saving || value.trim() === (me.pseudonym ?? '')}>
          {t('ranking.pseudonymSave')}
        </Button>
        <output className="text-sm font-semibold text-success">{saved && t('ranking.pseudonymSaved')}</output>
      </div>
    </form>
  )
}
