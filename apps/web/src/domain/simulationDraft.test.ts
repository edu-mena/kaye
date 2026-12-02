import { describe, expect, it } from 'vitest'
import { draftProblems, emptyDecision, emptyDraft, toProposal, type SimulationDraft } from './simulationDraft'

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
