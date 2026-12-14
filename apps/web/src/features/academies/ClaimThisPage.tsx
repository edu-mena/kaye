import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { SignInButton } from '../../components/SignInButton'
import { Button, ButtonLink } from '../../components/ui/Button'
import { TextAreaField, TextField } from '../../components/ui/Field'
import { ACCOUNTS } from '../../data/account'
import { listMyClaims, sendClaim } from '../../data/institution'
import { ApiError } from '../../lib/api'
import { isNativeApp } from '../../lib/platform'
import { useAccount } from '../../state/accountSync'
import { useInstitution } from '../ads/useInstitution'

/** What the server takes (InstitutionClaimController). */
const ROLE = { min: 3, max: 120 }
const MESSAGE = { min: 20, max: 500 }

/**
 * "Trabalho aqui" (ADR 0031): someone who works at the institution asks to speak for its page. The team checks who
 * they are outside the app and links the account; meanwhile the box says what happened to the ask. Only the build
 * with accounts, never a minor, and nothing for an account that already speaks for another institution.
 */
export function ClaimThisPage({ id, name }: { id: string; name: string }) {
  const { t } = useTranslation()
  const account = useAccount()
  const signedIn = ACCOUNTS && account.status === 'signedIn'
  const { institution, isPending } = useInstitution()
  const claims = useQuery({ queryKey: ['institution-claims'], queryFn: listMyClaims, enabled: signedIn })
  const [open, setOpen] = useState(false)

  if (!ACCOUNTS || account.me?.minor) return null
  // Until the server says which institution the account speaks for, nothing: it may be another.
  if (isPending || (institution && institution.id !== id)) return null
  // The institution's own screen is not in the Android app.
  if (institution && isNativeApp()) return null

  const claim = claims.data?.find((item) => item.institution.id === id)
  const body = institution ? (
    <ButtonLink to="/instituicao" size="sm" variant="secondary">
      {t('claim.manage')}
    </ButtonLink>
  ) : !signedIn ? (
    <SignInButton next={`/academias/${id}`}>{t('claim.signIn')}</SignInButton>
  ) : claim && claim.status !== 'refused' ? (
    <p className="text-sm font-normal text-night">{t(`claim.status_${claim.status}`)}</p>
  ) : open ? (
    <ClaimForm id={id} onDone={() => setOpen(false)} />
  ) : (
    <>
      {claim?.note && (
        <p className="mb-3 text-sm font-light text-copy">{t('claim.refused', { note: claim.note })}</p>
      )}
      <Button size="sm" variant="secondary" onClick={() => setOpen(true)}>
        {t('claim.open')}
      </Button>
    </>
  )

  return (
    <section
      aria-label={t('claim.title', { name })}
      className="rounded-card bg-surface p-6 shadow-card sm:p-8"
    >
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-night">
        <Icon name="building" className="size-4" />
        {t('claim.title', { name })}
      </p>
      <p className="mb-4 text-sm font-light text-copy">{t('claim.explain')}</p>
      {body}
    </section>
  )
}

function ClaimForm({ id, onDone }: { id: string; onDone: () => void }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [role, setRole] = useState('')
  const [message, setMessage] = useState('')
  const [tried, setTried] = useState(false)
  const ok = { role: role.trim().length >= ROLE.min, message: message.trim().length >= MESSAGE.min }
  const send = useMutation({
    mutationFn: () => sendClaim(id, { role: role.trim(), message: message.trim() }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['institution-claims'] })
      onDone()
    },
  })
  const status = send.error instanceof ApiError ? send.error.status : 0
  const failure = !send.error
    ? null
    : status === 422
      ? t('claim.textRefused')
      : status === 409
        ? t('claim.conflict')
        : status === 403
          ? t('claim.adultsOnly')
          : t('mentorSim.sendFailed')

  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault()
        setTried(true)
        if (ok.role && ok.message) send.mutate()
      }}
    >
      <TextField
        label={t('claim.role')}
        value={role}
        maxLength={ROLE.max}
        error={tried && !ok.role ? t('mentorSim.tooShort', { min: ROLE.min }) : null}
        onChange={(event) => setRole(event.target.value)}
      />
      <TextAreaField
        label={t('claim.message')}
        hint={t('claim.messageHint')}
        value={message}
        rows={4}
        maxLength={MESSAGE.max}
        error={tried && !ok.message ? t('mentorSim.tooShort', { min: MESSAGE.min }) : null}
        onChange={(event) => setMessage(event.target.value)}
      />
      {failure && <p className="text-sm font-normal text-coral">{failure}</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" size="sm" disabled={send.isPending}>
          {t(send.isPending ? 'mentorSim.sending' : 'claim.send')}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onDone} disabled={send.isPending}>
          {t('mentorSim.cancel')}
        </Button>
      </div>
    </form>
  )
}
