import { useQuery } from '@tanstack/react-query'
import { ACCOUNTS } from '../../data/account'
import { getMentorProfile, type MentorProfile } from '../../data/mentor'
import { useAccount } from '../../state/accountSync'

/** The signed-in person is a mentor the team linked (ADR 0030). False without accounts, a session or the link. */
export function useIsMentor(): { isMentor: boolean; isPending: boolean; profile: MentorProfile | null } {
  const account = useAccount()
  const enabled = ACCOUNTS && account.status === 'signedIn'
  const query = useQuery({ queryKey: ['mentor', 'me', account.me?.id], queryFn: getMentorProfile, enabled })
  const profile = enabled ? (query.data ?? null) : null
  return { isMentor: profile !== null, isPending: enabled && query.isPending, profile }
}
