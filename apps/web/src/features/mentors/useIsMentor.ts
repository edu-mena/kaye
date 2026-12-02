import { useQuery } from '@tanstack/react-query'
import { ACCOUNTS } from '../../data/account'
import { isMentor } from '../../data/mentor'
import { useAccount } from '../../state/accountSync'

/** The signed-in person is a mentor the team linked (ADR 0030). False without accounts, a session or the link. */
export function useIsMentor(): { isMentor: boolean; isPending: boolean } {
  const account = useAccount()
  const enabled = ACCOUNTS && account.status === 'signedIn'
  const query = useQuery({ queryKey: ['mentor', 'me', account.me?.id], queryFn: isMentor, enabled })
  return { isMentor: enabled && query.data === true, isPending: enabled && query.isPending }
}
