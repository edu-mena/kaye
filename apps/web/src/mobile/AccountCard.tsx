import { useTranslation } from 'react-i18next'
import { Icon } from '../components/icons'
import { SignInButton } from '../components/SignInButton'
import { ButtonLink } from '../components/ui/Button'
import { usePlus } from '../lib/plan'
import { useAccess } from '../state/access'
import { useAccount } from '../state/accountSync'
import { useUser } from '../state/userStore'

/**
 * "A minha conta": who is signed in and, only for someone who has the Plus, its name and until when. No price and
 * nothing to renew (docs/decisoes/0036).
 */
export function AccountCard() {
  const { t, i18n } = useTranslation()
  const { profile } = useUser()
  const { status, me } = useAccount()
  const { isPlus } = usePlus()
  const { plusUntil } = useAccess()
  const signedIn = status === 'signedIn'
  const name = profile?.name || me?.name || t('app.me.guest')

  return (
    <section aria-labelledby="my-account" className="rise rounded-card bg-coal p-5 text-white shadow-lift">
      <h2 id="my-account" className="text-sm font-semibold">
        {t('app.me.account')}
      </h2>
      <div className="mt-3 flex items-center gap-3">
        <span
          aria-hidden
          className="grid size-14 shrink-0 place-items-center rounded-full bg-white/10 text-2xl font-extrabold text-gold"
        >
          {profile?.name ? profile.name.charAt(0).toUpperCase() : <Icon name="user" className="size-6" />}
        </span>
        <div className="min-w-0">
          <p className="truncate text-xl font-extrabold">{name}</p>
          <p className="truncate text-xs font-light text-white/80">
            {signedIn ? me?.email : t('app.me.signInBody')}
          </p>
        </div>
      </div>

      {isPlus && plusUntil && (
        <p className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/20 px-4 py-3">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <Icon name="star" className="size-4 text-gold" />
            {t('nav.plus')}
          </span>
          <span className="text-xs font-light text-white/80">
            {t('app.me.until', {
              date: new Intl.DateTimeFormat(i18n.language, { dateStyle: 'long' }).format(new Date(plusUntil)),
            })}
          </span>
        </p>
      )}

      {signedIn ? (
        <ButtonLink to="/configuracoes" variant="onDarkOutline" className="mt-4 w-full">
          {t('app.me.manage')}
        </ButtonLink>
      ) : (
        status !== 'checking' && (
          <SignInButton next="/eu" variant="onDark" size="lg" className="mt-4 w-full" />
        )
      )}
    </section>
  )
}
