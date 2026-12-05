import type { UserData } from '../state/userStore'

/** True while the question about the areas (InterestGate) is open: other dialogs (the news) wait for it. */
export const asksForAreas = ({ interestAreas, discovery }: Pick<UserData, 'interestAreas' | 'discovery'>) =>
  interestAreas === null && discovery === null
