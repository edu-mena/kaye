import { useTranslation } from 'react-i18next'
import { Icon } from '../components/icons'
import { dismissSignInProblem, useSignInProblem } from '../state/accountSync'

/** Why the sign-in did not happen, over whichever screen asked for it. Nothing while there is no problem. */
export function SignInNotice() {
  const { t } = useTranslation()
  const problem = useSignInProblem()
  if (!problem) return null
  return (
    <div
      role="alert"
      className="fixed inset-x-3 bottom-24 z-50 flex items-center gap-3 rounded-card border-2 border-blue bg-surface p-4 text-sm text-night shadow-card"
    >
      <p className="min-w-0 flex-1">{t(`signInProblem.${problem}`)}</p>
      <button
        type="button"
        aria-label={t('common.close')}
        onClick={dismissSignInProblem}
        className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-ash-100"
      >
        <Icon name="close" className="size-4" />
      </button>
    </div>
  )
}
