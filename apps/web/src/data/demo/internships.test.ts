import { describe, expect, it } from 'vitest'
import { byCompany } from '../../domain/internships'
import { listCompanies } from '../source'
import { INTERNSHIPS } from './internships'

describe('internships data', () => {
  it('has unique ids, a source each and only companies that exist', async () => {
    expect(new Set(INTERNSHIPS.map((internship) => internship.id)).size).toBe(INTERNSHIPS.length)
    const companies = new Set((await listCompanies()).map((company) => company.id))
    expect(INTERNSHIPS.filter((internship) => internship.sources.length === 0)).toEqual([])
    const unknown = INTERNSHIPS.filter(
      (internship) => internship.companyId !== undefined && !companies.has(internship.companyId),
    )
    expect(unknown).toEqual([])
  })

  it('lists the two BFA programmes on the company: a paid trainee and an unpaid internship from 18', () => {
    const bfa = byCompany(INTERNSHIPS, 'bfa')
    expect(bfa.map((internship) => internship.id)).toEqual(['bfa-futuro-bfa', 'bfa-estagio-academico'])
    const [trainee, internship] = bfa
    expect(trainee).toMatchObject({ kind: 'trainee', paid: true, durationMonths: 12, deadline: null })
    expect(internship).toMatchObject({ paid: false, durationMonths: 3, minAge: 18, deadline: null })
    expect(internship?.audience).toEqual(['finalista', 'recem_formado'])
  })
})
