import { describe, expect, it } from 'vitest'
import { getAcademy, getCourse, listCareers } from '../source.demo'
import { TEACHING_COURSE_DECREES } from './teachingCourseDecrees'

// Metalomecânica was missing from the catalogue (a user asked for it on 2026-12-01).
describe('Metalomecânica in the catalogue', () => {
  it('is a médio course at the industrial institutes, estimated, leading to the metalwork trades', async () => {
    const course = await getCourse('tecnico-de-metalomecanica')
    expect(course?.name).toBe('Metalomecânica')
    const imil = await getAcademy('instituto-medio-industrial-de-luanda')
    const offer = imil?.offers.find((o) => o.course.id === 'tecnico-de-metalomecanica')
    expect(offer).toMatchObject({ level: 'medio_tecnico', estimated: true })
    expect(offer?.careers).toEqual(['serralheiro', 'soldador-industrial', 'tecnico-de-manutencao-mecanica'])
  })

  it('has the teaching degree at the ISCED de Luanda, sourced to its decree', async () => {
    const isced = await getAcademy('instituto-superior-de-ciencias-de-educacao-de-luanda')
    const offer = isced?.offers.find((o) => o.name === 'Ensino de Metalomecânica')
    expect(offer).toMatchObject({ level: 'licenciatura', careers: ['professor-do-ensino-tecnico'] })
    expect(offer?.recognition?.url).toContain('decreto-executivo-n-o-55-24')
  })

  it('lists the eight teaching degrees of decree 55/24 at the ISCED de Luanda', async () => {
    const isced = await getAcademy('instituto-superior-de-ciencias-de-educacao-de-luanda')
    const fromDecree =
      isced?.offers.filter((o) => o.recognition?.url.includes('decreto-executivo-n-o-55-24')) ?? []
    expect(fromDecree.map((o) => o.name)).toEqual(TEACHING_COURSE_DECREES.map((course) => course.name))
    expect(fromDecree).toHaveLength(8)
    expect(new Set(fromDecree.map((o) => o.course.id)).size).toBe(8)
  })

  it('links only careers that exist', async () => {
    const slugs = new Set((await listCareers()).map((career) => career.slug))
    const careers = TEACHING_COURSE_DECREES.flatMap((course) => course.careers)
    expect(careers.filter((slug) => !slugs.has(slug))).toEqual([])
  })
})
