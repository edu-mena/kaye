import { useQuery } from '@tanstack/react-query'
import { ACCOUNTS } from '../../data/account'
import { getInstitutionProfile, type InstitutionProfile } from '../../data/ads'
import { useAccount } from '../../state/accountSync'

/** The institution the signed-in account speaks for (ADR 0030); null without accounts, a session or the link. */
export function useInstitution(): { institution: InstitutionProfile | null; isPending: boolean } {
  const account = useAccount()
  const enabled = ACCOUNTS && account.status === 'signedIn'
  const query = useQuery({
    queryKey: ['institution', 'me', account.me?.id],
    queryFn: getInstitutionProfile,
    enabled,
  })
  return { institution: enabled ? (query.data ?? null) : null, isPending: enabled && query.isPending }
}
