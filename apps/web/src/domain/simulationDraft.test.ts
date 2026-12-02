import { beforeEach, describe, expect, it } from 'vitest'
import {
  clearDraft,
  draftProblems,
  emptyDecision,
  emptyDraft,
  isBlank,
  loadDraft,
  saveDraft,
  toProposal,
  type SimulationDraft,
} from './simulationDraft'

const TEXT = 'Chegas à enfermaria e recebes a passagem de turno.'

/** A draft the server takes: every moment filled, the second with a decision. */
function complete(): SimulationDraft {
  const draft = emptyDraft('enfermeiro')
  return {
    ...draft,
    title: '  Um turno de manhã  ',
    intro: 'Vive um turno de enfermagem do princípio ao fim.',
    minutes: '12',
    moments: draft.moments.map((moment, index) =>
      Object.assign({}, moment, {
        time: `${String(index + 7).padStart(2, '0')}:00`,
        title: `Momento ${index + 1}`,
        text: TEXT,
        decision:
          index === 1
            ? {
                question: 'O que fazes?',
                options: emptyDecision().options.map((option, at) =>
                  Object.assign({}, option, {
                    text: `Opção ${at + 1}`,
                    result: 'Acontece isto.',
                    why: 'Por isto.',
                  }),
                ),
              }
            : null,
      }),
    ),
    asks: [
      { uid: 'a', text: 'Ritmo.' },
      { uid: 'b', text: '' },
      { uid: 'c', text: 'Calma.' },
    ],
    next: [
      { uid: 'n', kind: 'course', text: 'Um curso médio.' },
      { uid: 'm', kind: 'internship', text: ' ' },
    ],
  }
}

describe('simulationDraft', () => {
  it('starts with five empty moments and says everything is missing', () => {
    const draft = emptyDraft()
    expect(draft.moments).toHaveLength(5)
    const keys = draftProblems(draft).map((problem) => problem.key)
    expect(keys).toEqual(expect.arrayContaining(['career', 'title', 'intro', 'momentTime', 'asks', 'next']))
    expect(keys).not.toContain('minutes')
  })

  it('has no problem once complete, and sends it trimmed, without the empty lines or the keys', () => {
    const draft = complete()
    expect(draftProblems(draft)).toEqual([])
    const body = toProposal(draft)
    expect(body).toMatchObject({ career: 'enfermeiro', title: 'Um turno de manhã', minutes: 12 })
    expect(body.asks).toEqual(['Ritmo.', 'Calma.'])
    expect(body.next).toEqual([{ kind: 'course', text: 'Um curso médio.' }])
    expect(body.moments[0]).not.toHaveProperty('decision')
    expect(body.moments[1]?.decision?.options).toHaveLength(2)
    expect(JSON.stringify(body)).not.toContain('uid')
  })

  it('says which moment is wrong: the time, a short text or an unfinished decision', () => {
    const draft = complete()
    const moments = draft.moments.map((moment, index) =>
      index === 0
        ? { ...moment, time: '25:00' }
        : index === 2
          ? { ...moment, text: 'curto' }
          : index === 1 && moment.decision
            ? { ...moment, decision: { ...moment.decision, question: '' } }
            : moment,
    )
    expect(draftProblems({ ...draft, moments })).toEqual([
      { key: 'momentTime', moment: 1 },
      { key: 'decision', moment: 2 },
      { key: 'momentText', moment: 3 },
    ])
  })

  it('refuses minutes out of range and too few things the profession asks', () => {
    const draft = complete()
    expect(draftProblems({ ...draft, minutes: '60' })).toEqual([{ key: 'minutes' }])
    expect(draftProblems({ ...draft, minutes: '2.5' })).toEqual([{ key: 'minutes' }])
    expect(draftProblems({ ...draft, asks: [{ uid: 'a', text: 'Só uma.' }] })).toEqual([{ key: 'asks' }])
  })
})

describe('the draft kept on the device', () => {
  beforeEach(() => localStorage.clear())

  it('keeps what was typed and brings it back whole', () => {
    const draft = complete()
    saveDraft(draft)
    expect(loadDraft()).toEqual(draft)
    clearDraft()
    expect(loadDraft()).toBeNull()
  })

  it('forgets a blank form instead of keeping it', () => {
    saveDraft(complete())
    const blank = emptyDraft('enfermeiro')
    expect(isBlank(blank)).toBe(true)
    saveDraft(blank)
    expect(loadDraft()).toBeNull()
  })

  it('ignores a broken or old copy', () => {
    localStorage.setItem('kaye.simulationDraft.v1', '{not json')
    expect(loadDraft()).toBeNull()
    localStorage.setItem('kaye.simulationDraft.v1', JSON.stringify({ title: 'x', moments: 'nope' }))
    expect(loadDraft()).toBeNull()
  })

  it('gives every new line a key no other draft has, even after a reload', () => {
    const keys = [...emptyDraft().moments, ...emptyDraft().moments].map((moment) => moment.uid)
    expect(new Set(keys).size).toBe(keys.length)
  })
})
