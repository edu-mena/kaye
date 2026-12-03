import { describe, expect, it } from 'vitest'
import { byCompany } from '../../domain/internships'
import { listAcademies, listCareers, listCompanies } from '../source'
import type { Company } from '../types'
import { INTERNSHIPS } from './internships'

// The company sheets as the app shows them (card + directory + sourced profile), and the corrections of 30/11/2026
// asked for in the TikTok comments (docs/recolha-de-dados.md, "Empresas").

const company = async (id: string): Promise<Company> => {
  const found = (await listCompanies()).find((candidate) => candidate.id === id)
  if (!found) throw new Error(`no company ${id}`)
  return found
}

const DRILLING = new Set(['engenheiro-de-perfuracao', 'engenheiro-de-petroleos', 'geologo', 'geofisico'])

describe('company sheets', () => {
  it('have unique ids, https sources and posts tied to careers that exist', async () => {
    const companies = await listCompanies()
    const slugs = new Set((await listCareers()).map((career) => career.slug))
    expect(new Set(companies.map((item) => item.id)).size).toBe(companies.length)
    expect(companies.filter((item) => item.sources.length === 0).map((item) => item.id)).toEqual([])
    const insecure = companies.flatMap((item) =>
      [
        ...item.sources,
        ...(item.insights ?? []).flatMap((note) => (note.source ? [note.source] : [])),
        ...(item.roles ?? []).flatMap((post) => (post.source ? [post.source] : [])),
      ]
        .filter((link) => !link.url.startsWith('https://'))
        .map((link) => `${item.id}: ${link.url}`),
    )
    expect(insecure).toEqual([])
    const unknown = companies.flatMap((item) =>
      (item.roles ?? [])
        .flatMap((post) => post.careers)
        .filter((slug) => !slugs.has(slug))
        .map((slug) => `${item.id}: ${slug}`),
    )
    expect(unknown).toEqual([])
  })

  it('Chevron: the sale of its Block 14 share to Etu Energias, with its source', async () => {
    const chevron = await company('chevron')
    expect(chevron.summary).toContain('Etu Energias')
    const note = chevron.insights?.find((insight) => insight.title === 'O Bloco 14 vai mudar de dono')
    expect(note?.source?.url).toContain('offshore-mag.com')
    expect(note?.text).toContain('Trident Energy')
  })

  it('Angola LNG: Azule Energy as the partner that holds the BP and Eni stakes', async () => {
    const lng = await company('angola-lng')
    expect(lng.summary).toContain('Azule Energy')
    expect(lng.summary).not.toMatch(/a BP e a Eni\.$/)
    expect(lng.sources.map((source) => source.url)).toContain('https://angolalng.com/about-angola-lng')
  })

  it('SBM Offshore: FPSO posts, no drilling or exploration ones', async () => {
    const sbm = await company('sbm-offshore-angola')
    const careers = (sbm.roles ?? []).flatMap((post) => post.careers)
    expect(careers).toContain('operador-de-producao-petrolifera')
    expect(careers.filter((slug) => DRILLING.has(slug))).toEqual([])
    expect((sbm.roles ?? []).map((post) => post.title)).not.toContain('Geociências')
    const sourced = (sbm.roles ?? []).filter((post) => post.source?.url.includes('careers.sbmoffshore.com'))
    expect(sourced).toHaveLength(2)
  })

  it('TotalEnergies: a real description instead of the job count, with its blocks and staff', async () => {
    const total = await company('totalenergies')
    expect(total.summary).not.toMatch(/^Publicou \d+ vagas/)
    expect(total.summary).toContain('Bloco 17')
    expect(total.employees?.source.url).toBe('https://totalenergies.com/angola')
    expect(total.people?.map((person) => person.name)).toContain('Martin Deffontaines')
  })

  it('Clínica Girassol: part of the Sonangol group, with the source', async () => {
    const girassol = await company('clinica-girassol')
    expect(girassol.summary).toContain('Sonangol')
    const note = girassol.insights?.find((insight) => insight.title === 'Do grupo Sonangol')
    expect(note?.source?.url).toContain('expansao.co.ao')
    expect(girassol.founded?.value).toBe('2008')
  })

  it('Omatapalo: a group from Lubango with more than construction', async () => {
    const omatapalo = await company('grupo-omatapalo')
    expect(omatapalo.founded?.value).toContain('2003')
    expect(omatapalo.activities).toEqual(expect.arrayContaining(['Agro-indústria', 'Minas', 'Pesca']))
    expect(omatapalo.summary).toContain('Lubango')
  })

  it('ANPG: the Block 18 internship as a way in, on the sheet and in its internships', async () => {
    const anpg = await company('agencia-nacional-de-petroleo-gas-e-biocombustiveis-anpg')
    const note = anpg.insights?.find((insight) => insight.title === 'Estágio com a Azule Energy (Bloco 18)')
    expect(note?.text).toContain('Mumala')
    expect(note?.source?.url).toContain('opais.ao')
    expect(byCompany(INTERNSHIPS, anpg.id).map((internship) => internship.id)).toEqual(['dw-bloco18-estagio'])
  })

  it('adds SONILS, SOGESTER and SGA, each with a source and SOGESTER kept apart from Sonangol', async () => {
    const sonils = await company('sonils')
    const sogester = await company('sogester')
    const sga = await company('sociedade-gestora-de-aeroportos-sga')
    expect(sonils.founded?.value).toBe('1995')
    expect(sonils.summary).toContain('Sonangol')
    expect(sogester.summary).toContain('Não é uma empresa da Sonangol')
    expect(sga.summary).toContain('18')
    for (const item of [sonils, sogester, sga]) {
      expect(item.careersSourced).toBe(false)
      expect(item.estimated).toBe(true)
    }
  })

  it('CFMA: the STCW course also under transport and offshore work', async () => {
    const cfma = (await listAcademies()).find(
      (academy) => academy.id === 'centro-de-formacao-maritima-de-angola',
    )
    const stcw = cfma?.offers.find((offer) => offer.name === 'Formação marítima e certificação STCW')
    expect(stcw?.areas).toEqual(['ciencias_vida', 'transportes', 'mecanica_offshore'])
  })
})
