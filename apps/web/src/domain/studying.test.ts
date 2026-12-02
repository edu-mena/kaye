import { describe, expect, it } from 'vitest'
import { CAREERS } from '../data/demo/careers'
import { isStepDone, isStepInProgress, quickestPathway, remainingSteps, type Studying } from './education'
import { careerFit } from './fit'
import { buildPlan, type PlanPerson, type PlanSources } from './plan'

// Someone who studies a degree now has not finished it, but is not at the start of it either.
const frontend = CAREERS[0]!
const university = frontend.pathways.find((pathway) => pathway.id === 'universitaria')!
const degree = university.steps.find((step) => step.kind === 'academico' && step.level === 'licenciatura')!
const portfolio = university.steps.find((step) => step.kind === 'portfolio')!
const studying = (year: number): Studying => ({
  level: 'licenciatura',
  course: 'Engenharia Informática',
  year,
})

describe('isStepInProgress', () => {
  it('is true only for the academic step of the level the person studies, until they finish it', () => {
    expect(isStepInProgress(degree, 'ii_ciclo', studying(2))).toBe(true)
    expect(isStepInProgress(degree, 'ii_ciclo', null)).toBe(false)
    expect(isStepInProgress(degree, 'ii_ciclo', { ...studying(2), level: 'medio_tecnico' })).toBe(false)
    expect(isStepInProgress(portfolio, 'ii_ciclo', studying(2))).toBe(false)
    // Already holds the degree (an old profile that was never corrected): nothing is under way.
    expect(isStepInProgress(degree, 'licenciatura', studying(2))).toBe(false)
  })

  it('never marks the step as done: finishing it is still ahead', () => {
    expect(isStepDone(degree, 'ii_ciclo')).toBe(false)
  })
})

describe('remainingSteps while studying', () => {
  const before = remainingSteps(university, 'ii_ciclo').months

  it('keeps the degree among the steps left but takes off the years already done', () => {
    const left = remainingSteps(university, 'ii_ciclo', studying(4))
    expect(left.steps).toContain(degree)
    expect(left.months.min).toBe(before.min - 36)
    expect(left.months.max).toBe((before.max ?? 0) - 36)
  })

  it('does not take off more than the step lasts', () => {
    const left = remainingSteps(university, 'ii_ciclo', studying(6))
    expect(left.months.min).toBe(before.min - 48)
    expect(left.months.max).toBe((before.max ?? 0) - 60)
  })

  it('changes nothing in the first year or without studying', () => {
    expect(remainingSteps(university, 'ii_ciclo', studying(1)).months).toEqual(before)
    expect(remainingSteps(university, 'ii_ciclo', null).months).toEqual(before)
  })

  it('shortens the quickest path and the fit the same way', () => {
    // Only the university path, so that the quickest one is the one that has the degree.
    const onlyDegree = { ...frontend, pathways: [university] }
    const plain = quickestPathway(onlyDegree, 'ii_ciclo')!
    const under = quickestPathway(onlyDegree, 'ii_ciclo', studying(4))!
    expect(under.months.min).toBe(plain.months.min - 36)
    const fit = careerFit(onlyDegree, {
      profile: null,
      education: 'ii_ciclo',
      studying: studying(4),
      skills: {},
    })
    expect(fit.education?.months).toEqual(under.months)
  })
})

describe('the plan of someone who studies the degree', () => {
  const sources: PlanSources = {
    courses: [],
    admissions: [],
    scholarships: [],
    internships: [],
    freeCourses: [],
  }
  const person: PlanPerson = { education: 'ii_ciclo', province: 'Luanda', skills: {}, since: '2026-12-01' }
  const ids = (change: Partial<PlanPerson>) =>
    buildPlan(frontend, university, { ...person, ...change }, sources, '2026-12-02').map((step) => step.id)

  const studyDegree = `study-${university.steps.indexOf(degree)}`

  it('asks to study the degree when the person has not started it', () => {
    expect(ids({})).toContain(studyDegree)
  })

  it('does not ask to study or apply for a degree the person is already doing', () => {
    expect(ids({ studying: studying(4) })).not.toContain(studyDegree)
  })
})
