import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Chip } from '../../components/ui/Chip'
import { CheckboxField, SelectField, TextAreaField, TextField } from '../../components/ui/Field'
import { Panel } from '../../components/ui/Panel'
import { listSimulationProposals, sendSimulationProposal } from '../../data/mentor'
import { useCareers } from '../../data/queries'
import {
  draftProblems,
  emptyDecision,
  emptyDraft,
  emptyMoment,
  emptyOption,
  LIMITS,
  newUid,
  toProposal,
  type DraftMoment,
  type DraftProblem,
  type SimulationDraft,
  type StepKind,
} from '../../domain/simulationDraft'
import { ApiError } from '../../lib/api'

const STATUS_TONE = { received: 'neutral', accepted: 'success', refused: 'coral' } as const
const STEP_KINDS: StepKind[] = ['course', 'academy', 'internship']

/**
 * The working days a mentor proposes (ADR 0030): the ones sent, with what the team answered, and the form to write
 * one for one of their professions. Nothing here is public: the team accepts it into a draft, and a reviewer
 * publishes it.
 */
export function MentorSimulations({ careers }: { careers: string[] }) {
  const { t, i18n } = useTranslation()
  const [writing, setWriting] = useState(false)
  const proposals = useQuery({ queryKey: ['mentor', 'simulations'], queryFn: listSimulationProposals })
  const { data: catalogue = [] } = useCareers()
  const nameOf = (slug: string) => catalogue.find((career) => career.slug === slug)?.name ?? slug

  if (writing) {
    return (
      <ProposalForm
        careers={careers.map((slug) => ({ value: slug, label: nameOf(slug) }))}
        onDone={() => setWriting(false)}
      />
    )
  }
  return (
    <div className="mt-6 space-y-4">
      <Card tone="gray" className="space-y-3">
        <p className="text-sm font-light text-copy">{t('mentorSim.intro')}</p>
        <Button size="sm" onClick={() => setWriting(true)}>
          <Icon name="plus" className="size-4" />
          {t('mentorSim.write')}
        </Button>
      </Card>
      {proposals.isError && <p className="text-sm font-normal text-coral">{t('mentorReview.loadFailed')}</p>}
      {proposals.data?.length === 0 && <p className="text-sm font-light text-muted">{t('mentorSim.none')}</p>}
      {proposals.data && proposals.data.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {proposals.data.map((proposal) => (
            <li key={proposal.id}>
              <Card className="flex h-full flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-semibold text-night">{proposal.title}</h2>
                  <Chip tone={STATUS_TONE[proposal.status]}>{t(`mentorSim.status_${proposal.status}`)}</Chip>
                </div>
                <p className="text-sm font-light text-copy">
                  {nameOf(proposal.career)} · {new Date(proposal.sentAt).toLocaleDateString(i18n.language)}
                </p>
                {proposal.note && (
                  <p className="rounded-2xl bg-ash-100 p-3 text-sm font-light text-copy">
                    {t('mentorSim.note', { note: proposal.note })}
                  </p>
                )}
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

type Option = { value: string; label: string }

function ProposalForm({ careers, onDone }: { careers: Option[]; onDone: () => void }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [draft, setDraft] = useState<SimulationDraft>(() =>
    emptyDraft(careers.length === 1 ? (careers[0]?.value ?? '') : ''),
  )
  const [tried, setTried] = useState(false)
  const problems = draftProblems(draft)
  const send = useMutation({
    mutationFn: () => sendSimulationProposal(toProposal(draft)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['mentor', 'simulations'] })
      onDone()
    },
  })
  const status = send.error instanceof ApiError ? send.error.status : 0
  const change = (patch: Partial<SimulationDraft>) => setDraft((current) => ({ ...current, ...patch }))
  const setMoment = (index: number, patch: Partial<DraftMoment>) =>
    change({ moments: draft.moments.map((moment, at) => (at === index ? { ...moment, ...patch } : moment)) })
  const has = (key: DraftProblem['key'], moment?: number) =>
    tried &&
    problems.some((problem) => problem.key === key && (!('moment' in problem) || problem.moment === moment))

  return (
    <form
      noValidate
      className="mt-6 space-y-4"
      onSubmit={(event) => {
        event.preventDefault()
        setTried(true)
        if (problems.length === 0) send.mutate()
      }}
    >
      <Panel id="sim-about" icon="document" title={t('mentorSim.aboutTitle')}>
        <div className="space-y-4">
          <SelectField
            label={t('mentorSim.career')}
            placeholder={t('mentorSim.pickCareer')}
            options={careers}
            value={draft.career}
            error={has('career') ? t('mentorSim.required') : null}
            onChange={(event) => change({ career: event.target.value })}
          />
          <TextField
            label={t('mentorSim.title')}
            hint={t('mentorSim.titleHint')}
            value={draft.title}
            maxLength={LIMITS.title.max}
            error={has('title') ? t('mentorSim.tooShort', { min: LIMITS.title.min }) : null}
            onChange={(event) => change({ title: event.target.value })}
          />
          <TextAreaField
            label={t('mentorSim.intro_label')}
            value={draft.intro}
            maxLength={LIMITS.intro.max}
            error={has('intro') ? t('mentorSim.tooShort', { min: LIMITS.intro.min }) : null}
            onChange={(event) => change({ intro: event.target.value })}
          />
          <TextField
            label={t('mentorSim.minutes')}
            type="number"
            inputMode="numeric"
            min={LIMITS.minutes.min}
            max={LIMITS.minutes.max}
            value={draft.minutes}
            error={has('minutes') ? t('mentorSim.minutesRange', LIMITS.minutes) : null}
            onChange={(event) => change({ minutes: event.target.value })}
          />
        </div>
      </Panel>

      {draft.moments.map((moment, index) => (
        <MomentFields
          key={moment.uid}
          index={index}
          moment={moment}
          has={has}
          onChange={(patch) => setMoment(index, patch)}
          onRemove={
            draft.moments.length > LIMITS.moments.min
              ? () => change({ moments: draft.moments.filter((_, at) => at !== index) })
              : undefined
          }
        />
      ))}
      {draft.moments.length < LIMITS.moments.max && (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => change({ moments: [...draft.moments, emptyMoment()] })}
        >
          <Icon name="plus" className="size-4" />
          {t('mentorSim.addMoment')}
        </Button>
      )}

      <Panel id="sim-asks" icon="check" title={t('mentorSim.asksTitle')}>
        <div className="space-y-3">
          {draft.asks.map((ask, index) => (
            <TextField
              key={ask.uid}
              label={t('mentorSim.ask', { number: index + 1 })}
              value={ask.text}
              maxLength={LIMITS.ask}
              onChange={(event) =>
                change({
                  asks: draft.asks.map((item) =>
                    item.uid === ask.uid ? { ...item, text: event.target.value } : item,
                  ),
                })
              }
            />
          ))}
          {has('asks') && (
            <p className="text-sm font-normal text-coral">
              {t('mentorSim.asksRequired', { min: LIMITS.asks.min })}
            </p>
          )}
          {draft.asks.length < LIMITS.asks.max && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => change({ asks: [...draft.asks, { uid: newUid(), text: '' }] })}
            >
              {t('mentorSim.addAsk')}
            </Button>
          )}
        </div>
      </Panel>

      <Panel id="sim-next" icon="arrowRight" title={t('mentorSim.nextTitle')}>
        <div className="space-y-3">
          {draft.next.map((step, index) => (
            <div key={step.uid} className="grid gap-3 sm:grid-cols-[12rem_1fr]">
              <SelectField
                label={t('mentorSim.nextKind')}
                placeholder={t('mentorSim.nextKind')}
                options={STEP_KINDS.map((kind) => ({ value: kind, label: t(`mentorSim.kind_${kind}`) }))}
                value={step.kind}
                onChange={(event) =>
                  change({
                    next: draft.next.map((item, at) =>
                      at === index ? { ...item, kind: event.target.value as StepKind } : item,
                    ),
                  })
                }
              />
              <TextField
                label={t('mentorSim.nextText')}
                value={step.text}
                maxLength={LIMITS.step}
                onChange={(event) =>
                  change({
                    next: draft.next.map((item, at) =>
                      at === index ? { ...item, text: event.target.value } : item,
                    ),
                  })
                }
              />
            </div>
          ))}
          {has('next') && <p className="text-sm font-normal text-coral">{t('mentorSim.nextRequired')}</p>}
          {draft.next.length < LIMITS.next.max && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => change({ next: [...draft.next, { uid: newUid(), kind: 'course', text: '' }] })}
            >
              {t('mentorSim.addNext')}
            </Button>
          )}
        </div>
      </Panel>

      <p className="text-xs font-light text-muted">{t('mentorSim.rules')}</p>
      {tried && problems.length > 0 && (
        <p role="alert" className="text-sm font-normal text-coral">
          {t('mentorSim.fixFirst', { count: problems.length })}
        </p>
      )}
      {send.isError && (
        <p className="text-sm font-normal text-coral">
          {t(
            status === 422
              ? 'mentorSim.refused'
              : status === 409
                ? 'mentorSim.tooMany'
                : 'mentorSim.sendFailed',
          )}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={send.isPending}>
          {t(send.isPending ? 'mentorSim.sending' : 'mentorSim.send')}
        </Button>
        <Button type="button" variant="ghost" onClick={onDone} disabled={send.isPending}>
          {t('mentorSim.cancel')}
        </Button>
      </div>
    </form>
  )
}

type MomentFieldsProps = {
  index: number
  moment: DraftMoment
  has: (key: DraftProblem['key'], moment?: number) => boolean
  onChange: (patch: Partial<DraftMoment>) => void
  onRemove?: () => void
}

/** One moment of the day: when, what happens and, if it has one, the decision with its options. */
function MomentFields({ index, moment, has, onChange, onRemove }: MomentFieldsProps) {
  const { t } = useTranslation()
  const number = index + 1
  const decision = moment.decision
  const setOption = (at: number, field: 'text' | 'result' | 'why', value: string) =>
    decision &&
    onChange({
      decision: {
        ...decision,
        options: decision.options.map((option, i) => (i === at ? { ...option, [field]: value } : option)),
      },
    })

  return (
    <Panel
      id={`sim-moment-${number}`}
      icon="clock"
      title={t('mentorSim.moment', { number })}
      action={
        onRemove && (
          <Button type="button" variant="ghost" size="xs" onClick={onRemove}>
            {t('mentorSim.removeMoment', { number })}
          </Button>
        )
      }
    >
      <div className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
          <TextField
            label={t('mentorSim.time', { number })}
            placeholder="08:00"
            value={moment.time}
            maxLength={5}
            error={has('momentTime', number) ? t('mentorSim.timeFormat') : null}
            onChange={(event) => onChange({ time: event.target.value })}
          />
          <TextField
            label={t('mentorSim.momentTitle', { number })}
            value={moment.title}
            maxLength={LIMITS.momentTitle}
            error={has('momentTitle', number) ? t('mentorSim.required') : null}
            onChange={(event) => onChange({ title: event.target.value })}
          />
        </div>
        <TextAreaField
          label={t('mentorSim.momentText', { number })}
          value={moment.text}
          maxLength={LIMITS.momentText.max}
          error={has('momentText', number) ? t('mentorSim.tooShort', { min: LIMITS.momentText.min }) : null}
          onChange={(event) => onChange({ text: event.target.value })}
        />
        <CheckboxField
          label={t('mentorSim.hasDecision', { number })}
          checked={decision !== null}
          onChange={(event) => onChange({ decision: event.target.checked ? emptyDecision() : null })}
        />
        {decision && (
          <div className="space-y-3 border-l-2 border-blue pl-3">
            <TextField
              label={t('mentorSim.question', { number })}
              value={decision.question}
              maxLength={LIMITS.question}
              onChange={(event) => onChange({ decision: { ...decision, question: event.target.value } })}
            />
            {decision.options.map((option, at) => (
              <fieldset key={option.uid} className="space-y-2 rounded-2xl bg-ash-100 p-3">
                <legend className="text-xs font-semibold text-muted">
                  {t('mentorSim.option', { number: at + 1 })}
                </legend>
                <TextField
                  label={t('mentorSim.optionText', { moment: number, option: at + 1 })}
                  value={option.text}
                  maxLength={LIMITS.optionText}
                  onChange={(event) => setOption(at, 'text', event.target.value)}
                />
                <TextField
                  label={t('mentorSim.optionResult', { moment: number, option: at + 1 })}
                  value={option.result}
                  maxLength={LIMITS.optionResult}
                  onChange={(event) => setOption(at, 'result', event.target.value)}
                />
                <TextField
                  label={t('mentorSim.optionWhy', { moment: number, option: at + 1 })}
                  value={option.why}
                  maxLength={LIMITS.optionResult}
                  onChange={(event) => setOption(at, 'why', event.target.value)}
                />
              </fieldset>
            ))}
            {has('decision', number) && (
              <p className="text-sm font-normal text-coral">{t('mentorSim.decisionIncomplete')}</p>
            )}
            <div className="flex flex-wrap gap-2">
              {decision.options.length < LIMITS.options.max && (
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={() =>
                    onChange({ decision: { ...decision, options: [...decision.options, emptyOption()] } })
                  }
                >
                  {t('mentorSim.addOption')}
                </Button>
              )}
              {decision.options.length > LIMITS.options.min && (
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={() =>
                    onChange({ decision: { ...decision, options: decision.options.slice(0, -1) } })
                  }
                >
                  {t('mentorSim.removeOption')}
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </Panel>
  )
}
