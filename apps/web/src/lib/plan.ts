import { isMinor } from '../domain/education'
import { plusRunning, useAccess } from '../state/access'
import { userActions, useUser } from '../state/userStore'
import { isNativeApp } from './platform'

// Kayé Plus (docs/decisoes/0024): 1.999 Kz a month for what costs the team time to review. Exploring
// stays free. Nothing is charged yet (the payment method is undecided): the flag keeps all of this off.

export const PLUS_PRICE_KZ = 1999

export const PLUS_FEATURES = ['cv_pdf', 'training', 'simulations', 'interview_feedback'] as const
export type PlusFeature = (typeof PLUS_FEATURES)[number]

/** Read when asked, not at load: a test (or a build) can turn it on. */
const plusEnabled = () => import.meta.env.VITE_PLUS_ENABLED === 'true'

/**
 * What the person sees of the Plus, on the site and in the app: the one place that decides it. Adults only get the
 * promotion and the padlocks on the site: a minor (or someone whose age is not known) keeps the features of ADR 0024
 * free, with no commercial pressure, until there is a flow with a guardian.
 *
 * The app sells nothing (docs/decisoes/0036): it never promotes, it only says what is unavailable, and the server, not
 * the build, says whether the Plus is charged.
 */
export function usePlus() {
  const { profile, plusTrials } = useUser()
  const access = useAccess()
  const native = isNativeApp()
  const enabled = native ? access.charging : plusEnabled()
  const adult = profile !== null && !isMinor(profile.birthYear)
  const isPlus = adult && plusRunning(access.plusUntil)
  const trialUsed = (feature: PlusFeature) => plusTrials?.[feature] === true
  return {
    native,
    enabled,
    isPlus,
    /** The promotion (card, menu item, badges, price) may be shown: never in the app. */
    promotable: enabled && adult && !native,
    trialUsed,
    /** The feature is closed right now: the Plus is on, the person is an adult without it and used the free try. */
    blocked: (feature: PlusFeature) => enabled && adult && !isPlus && trialUsed(feature),
    /** Called when the person finishes the action: the free try is gone. */
    spendTrial: (feature: PlusFeature) => userActions.spendPlusTrial(feature),
  }
}
