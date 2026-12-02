import { useCareers } from '../../data/queries'
/** The name of a career by its slug, from the catalogue; the slug itself while it loads or when it is unknown. */
export function useCareerName(): (slug: string) => string {
  const { data: catalogue = [] } = useCareers()
  return (slug) => catalogue.find((career) => career.slug === slug)?.name ?? slug
}
