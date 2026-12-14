import { useEffect, useEffectEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GuideHints } from '../../components/GuideHints'
import { Icon } from '../../components/icons'
import { BarList } from '../../components/ui/BarList'
import { Button } from '../../components/ui/Button'
import { Chip } from '../../components/ui/Chip'
import { PageHeader } from '../../components/ui/PageHeader'
import { Panel } from '../../components/ui/Panel'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { Segmented } from '../../components/ui/Segmented'
import { ThumbBar } from '../../components/ui/ThumbBar'
import {
  ATTENTION_SECONDS,
  averageSeconds,
  buildSession,
  FULL_QUESTIONS,
  FULL_SECONDS,
  LEVELS,
  overall,
  PRACTICE_QUESTIONS,
  reviewKey,
  ROUND_QUESTIONS,
  type Answer,
  type Level,
  type Mode,
  type Question,
  type Scores,
  score,
  share,
  SKILLS,
  type Skill,
  weakSkills,
} from '../../domain/psychotech'
import { questionPoints } from '../../domain/hints'
import { todayIso } from '../../domain/scholarships'
import { dueKeys, withReviewBonus } from '../../domain/spacedReview'
import { useFocus } from '../../lib/focusMode'
import { shareFile } from '../../lib/shareFile'
import { usePlus } from '../../lib/plan'
import { getUser, userActions, useUser } from '../../state/userStore'
import { PlusGate } from '../plus/PlusGate'
import { useHintTexts } from './questionWords'
import { QuestionView } from './QuestionView'
import { storyImage } from './storyImage'

type Session = { mode: Mode; level: Level; questions: Question[]; startedAt: number }
type Finished = { mode: Mode; level: Level; scores: Scores; points: number; timedOut: boolean }
/** An answer and the points it kept (fewer with each hint); `key`: the question in the spaced review. */
type Given = Answer & { points: number; key: string | null }
/** Practice only: the answer on screen while its correction shows (`picked` -1 when the time ran out). */
type Feedback = Given & { picked: number }

const TIPS = [1, 2, 3] as const
/** The modes with attention questions, which have their own clock. */
const WITH_ATTENTION = new Set<Mode>(['round', 'full', 'attention'])
const clock = (seconds: number) => {
  const whole = Math.max(0, Math.ceil(seconds))
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

/**
 * Treino psicotécnico (/treino): the kinds of questions of public competitions and scholarships,
 * generated from a seed. Practice only: never an IQ test, never an IQ number.
 */
export default function PsychotechPage() {
  const { t } = useTranslation()
  const [mode, setMode] = useState<Mode>('round')
  const [level, setLevel] = useState<Level>('medium')
  const [session, setSession] = useState<Session | null>(null)
  const [finished, setFinished] = useState<Finished | null>(null)
  useFocus(session !== null)

  const plus = usePlus()

  const start = (nextMode: Mode = mode) => {
    setMode(nextMode)
    setFinished(null)
    // "Treinar outra vez" on the result skips the setup screen, where the gate is: it must not skip the gate.
    if (plus.blocked('training')) return
    setSession({
      mode: nextMode,
      level,
      // A round starts with the mistakes due for review (ADR 0033).
      questions: buildSession(nextMode, level, Date.now(), dueKeys(getUser().reviews, todayIso(), 'p:')),
      startedAt: Date.now(),
    })
  }

  const finish = (answers: Given[], timedOut: boolean) => {
    if (!session) return
    const scores = score(answers)
    const points = answers.reduce((sum, answer) => sum + answer.points, 0)
    userActions.reviewAnswers(answers.flatMap(({ key, correct }) => (key === null ? [] : [{ key, correct }])))
    userActions.addPsychotech({
      at: new Date().toISOString(),
      mode: session.mode,
      level: session.level,
      scores,
      points,
    })
    plus.spendTrial('training')
    setFinished({ mode: session.mode, level: session.level, scores, points, timedOut })
    setSession(null)
  }

  return (
    <>
      {!session && (
        <PageHeader
          compact
          tour="psychotech"
          title={t('psychotech.title')}
          subtitle={t('psychotech.subtitle')}
        />
      )}
      {session ? (
        <Runner session={session} onFinish={finish} onQuit={() => setSession(null)} />
      ) : finished ? (
        <Result finished={finished} onAgain={() => setFinished(null)} onTrain={start} />
      ) : (
        <PlusGate feature="training">
          <Setup mode={mode} level={level} onMode={setMode} onLevel={setLevel} onStart={() => start()} />
        </PlusGate>
      )}
    </>
  )
}

/** "Ronda", "Simulação completa" or the skill's name. */
function useModeLabel() {
  const { t } = useTranslation()
  return (mode: Mode) =>
    t(mode === 'round' || mode === 'full' ? `psychotech.mode_${mode}` : `psychotech.skill_${mode}`)
}

type SetupProps = {
  mode: Mode
  level: Level
  onMode: (mode: Mode) => void
  onLevel: (level: Level) => void
  onStart: () => void
}

function Setup({ mode, level, onMode, onLevel, onStart }: SetupProps) {
  const { t, i18n } = useTranslation()
  const { psychotech: history } = useUser()
  const modeLabel = useModeLabel()
  const info = {
    round: t('psychotech.roundInfo', { count: ROUND_QUESTIONS }),
    full: t('psychotech.fullInfo', { count: FULL_QUESTIONS, minutes: FULL_SECONDS / 60 }),
  }

  return (
    <div className="space-y-4">
      <Panel id="psychotech-setup" icon="brain" title={t('psychotech.setupTitle')}>
        <div className="space-y-4">
          <Segmented
            label={t('psychotech.modeLabel')}
            options={(['round', 'full', ...SKILLS] as Mode[]).map((value) => ({
              value,
              label: modeLabel(value),
            }))}
            value={mode}
            onChange={(value) => value && onMode(value)}
          />
          <Segmented
            label={t('psychotech.levelLabel')}
            options={LEVELS.map((value) => ({ value, label: t(`psychotech.level_${value}`) }))}
            value={level}
            onChange={(value) => value && onLevel(value)}
          />
          <p className="text-sm font-light text-copy">
            {mode === 'round' || mode === 'full'
              ? info[mode]
              : `${t('psychotech.practiceInfo', { count: PRACTICE_QUESTIONS })} ${t(`psychotech.skillBody_${mode}`)}`}{' '}
            {WITH_ATTENTION.has(mode) && t('psychotech.attentionInfo', { seconds: ATTENTION_SECONDS[level] })}
          </p>
          <Button onClick={onStart}>{t('psychotech.start')}</Button>
          <p className="text-xs font-light text-muted">{t('psychotech.note')}</p>
        </div>
      </Panel>
      {history.length > 0 && (
        <Panel id="psychotech-history" icon="chart" title={t('psychotech.historyTitle')}>
          <BarList
            label={t('psychotech.historyTitle')}
            items={history.slice(0, 8).map((entry, index) => ({
              label: t('psychotech.historyLabel', {
                date: new Date(entry.at).toLocaleDateString(i18n.language),
                mode: modeLabel(entry.mode),
                level: t(`psychotech.level_${entry.level}`),
              }),
              value: overall(entry.scores),
              valueLabel: `${Math.round(overall(entry.scores) * 100)}%`,
              emphasized: index === 0,
            }))}
          />
        </Panel>
      )}
    </div>
  )
}

type RunnerProps = {
  session: Session
  onFinish: (answers: Given[], timedOut: boolean) => void
  onQuit: () => void
}

function Runner({ session, onFinish, onQuit }: RunnerProps) {
  const { t } = useTranslation()
  const [answers, setAnswers] = useState<Given[]>([])
  const [hintsUsed, setHintsUsed] = useState(0)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [questionStartedAt, setQuestionStartedAt] = useState(session.startedAt)
  const [now, setNow] = useState(session.startedAt)
  const { questions, mode, level } = session
  const question = questions[answers.length]
  const full = mode === 'full'
  const sessionLeftAt = (at: number) => FULL_SECONDS - (at - session.startedAt) / 1000
  const attentionLeftAt = (at: number) => ATTENTION_SECONDS[level] - (at - questionStartedAt) / 1000
  // While a practice correction shows, the question's clock stops where it was answered.
  const shownAt = feedback ? questionStartedAt + (feedback.ms ?? ATTENTION_SECONDS[level] * 1000) : now
  const sessionLeft = sessionLeftAt(now)
  const attentionLeft = attentionLeftAt(shownAt)

  const record = (answer: Given) => {
    const next = [...answers, answer]
    if (next.length === questions.length) return onFinish(next, false)
    setAnswers(next)
    setHintsUsed(0)
    setFeedback(null)
    setQuestionStartedAt(Date.now())
  }

  /** The simulation moves on at once, as in the real tests; practice shows the correction first. */
  const settle = (picked: number, ms: number | null) => {
    if (!question) return
    const correct = picked === question.answer
    const given = {
      skill: question.skill,
      correct,
      ms,
      points: withReviewBonus(questionPoints(correct, hintsUsed), question.review),
      key: reviewKey(question),
    }
    if (full) record(given)
    else setFeedback({ ...given, picked })
  }

  // Each tick of the clock checks the time limits, so running out of time is handled where time passes.
  const onTick = useEffectEvent((at: number) => {
    if (!question || feedback) return
    if (full && sessionLeftAt(at) <= 0) {
      // Out of time: what was not answered counts as wrong.
      const rest = questions
        .slice(answers.length)
        .map((item) => ({ skill: item.skill, correct: false, ms: null, points: 0, key: reviewKey(item) }))
      onFinish([...answers, ...rest], true)
    } else if (question.skill === 'attention' && attentionLeftAt(at) <= 0) {
      settle(-1, null)
    }
  })

  useEffect(() => {
    const timer = window.setInterval(() => {
      const at = Date.now()
      setNow(at)
      onTick(at)
    }, 250)
    return () => window.clearInterval(timer)
  }, [])

  if (!question) return null

  const answer = (index: number) => settle(index, Date.now() - questionStartedAt)

  const timer =
    question.skill === 'attention'
      ? { label: t('psychotech.questionLeft'), value: clock(attentionLeft) }
      : full
        ? { label: t('psychotech.timeLeft'), value: clock(sessionLeft) }
        : { label: t('psychotech.elapsed'), value: clock((shownAt - questionStartedAt) / 1000) }

  return (
    <Panel
      id="psychotech-question"
      icon="brain"
      title={`${t(`psychotech.skill_${question.skill}`)} · ${t('assessment.progress', { current: answers.length + 1, total: questions.length })}`}
      action={
        <span className="text-right text-xs font-light text-muted">
          {timer.label}{' '}
          <span className="text-base font-semibold text-night tabular-nums" role="timer">
            {timer.value}
          </span>
          {full && question.skill === 'attention' && (
            <span className="block tabular-nums">
              {t('psychotech.timeLeft')} {clock(sessionLeft)}
            </span>
          )}
        </span>
      }
    >
      <ProgressBar
        value={answers.length / questions.length}
        label={t('assessment.progress', { current: answers.length + 1, total: questions.length })}
        className="mb-5"
      />
      {question.review && (
        <p className="mb-4">
          <Chip tone="gold">{t('guide.reviewBadge')}</Chip>
        </p>
      )}
      <QuestionView
        key={answers.length}
        question={question}
        onAnswer={answer}
        picked={feedback?.picked ?? null}
      />
      {!full && (
        <Hints
          question={question}
          used={hintsUsed}
          onUse={() => setHintsUsed((used) => used + 1)}
          outcome={feedback}
        />
      )}
      <ThumbBar className="mt-6 flex flex-wrap gap-3">
        {feedback && (
          <Button onClick={() => record(feedback)}>
            {answers.length + 1 === questions.length ? t('psychotech.finish') : t('psychotech.next')}
            <Icon name="arrowRight" className="size-4" />
          </Button>
        )}
        <Button variant="ghost" size="sm" onClick={onQuit}>
          {t('psychotech.quit')}
        </Button>
      </ThumbBar>
    </Panel>
  )
}

type HintsProps = Omit<Parameters<typeof GuideHints>[0], 'hints'> & { question: Question }

/** The guide and the hints of a practice question, made from the question itself. */
function Hints({ question, ...rest }: HintsProps) {
  return <GuideHints hints={useHintTexts(question)} {...rest} />
}

type ResultProps = { finished: Finished; onAgain: () => void; onTrain: (mode: Mode) => void }

function Result({ finished, onAgain, onTrain }: ResultProps) {
  const { t } = useTranslation()
  const [sharing, setSharing] = useState(false)
  const { profile } = useUser()
  const { scores } = finished
  const rows = SKILLS.flatMap((skill) => {
    const entry = scores[skill]
    return entry ? [{ skill, entry }] : []
  })
  const weak = weakSkills(scores)
  const totals = rows.reduce(
    (sum, { entry }) => ({ correct: sum.correct + entry.correct, total: sum.total + entry.total }),
    { correct: 0, total: 0 },
  )
  const skillName = (skill: Skill) => t(`psychotech.skill_${skill}`)
  const modeLabel = useModeLabel()

  /** A story image with the score, for the person to post: the app's best advertising. */
  const shareStory = async () => {
    setSharing(true)
    try {
      const url = `${window.location.host}/treino`
      const blob = await storyImage({
        name: profile?.name.trim().split(/\s+/).slice(0, 2).join(' ') ?? '',
        kicker: t('psychotech.title'),
        score: `${Math.round(overall(scores) * 100)}%`,
        summary: t('psychotech.storySummary', {
          ...totals,
          mode: modeLabel(finished.mode),
          level: t(`psychotech.level_${finished.level}`),
        }),
        skills: rows.map(({ skill, entry }) => ({
          label: skillName(skill),
          value: share(entry),
          valueLabel: `${entry.correct}/${entry.total}`,
        })),
        cta: t('psychotech.storyCta'),
        url,
      })
      if (blob) await shareFile(blob, 'kaye-psicotecnico.png', t('psychotech.shareText', { url }))
    } finally {
      setSharing(false)
    }
  }

  return (
    <div className="space-y-4">
      <Panel id="psychotech-result" icon="chart" title={t('psychotech.resultTitle')}>
        <p className="mb-4 text-base font-normal text-night">
          {t('psychotech.resultSummary', totals)} {t('guide.earned', { count: finished.points })}{' '}
          {finished.timedOut && t('psychotech.timeUp')}
        </p>
        <BarList
          label={t('psychotech.scoresLabel')}
          items={rows.map(({ skill, entry }) => ({
            label: skillName(skill),
            value: share(entry),
            valueLabel: t('psychotech.scoreValue', {
              correct: entry.correct,
              total: entry.total,
              seconds: averageSeconds(entry).toFixed(1),
            }),
            emphasized: weak.includes(skill),
          }))}
        />
      </Panel>
      <Panel id="psychotech-tips" icon="target" title={t('psychotech.tipsTitle')}>
        {weak.length === 0 ? (
          <p className="text-sm font-light text-copy">{t('psychotech.noTips')}</p>
        ) : (
          <div className="space-y-4">
            {weak.map((skill) => (
              <div key={skill}>
                <h3 className="text-sm font-semibold text-night">{skillName(skill)}</h3>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm font-light text-copy">
                  {TIPS.map((n) => (
                    <li key={n}>{t(`psychotech.tip_${skill}_${n}`)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </Panel>
      <div className="flex flex-wrap gap-3">
        {finished.mode === 'round' && (
          <Button onClick={() => onTrain('round')}>
            {t('psychotech.moreRound')}
            <Icon name="arrowRight" className="size-4" />
          </Button>
        )}
        <Button
          variant={finished.mode === 'round' ? 'secondary' : 'primary'}
          onClick={() => void shareStory()}
          disabled={sharing}
        >
          <Icon name="share" className="size-4" />
          {t('psychotech.share')}
        </Button>
        <Button variant="secondary" onClick={onAgain}>
          {t('psychotech.again')}
        </Button>
        {weak[0] && (
          <Button variant="secondary" onClick={() => onTrain(weak[0])}>
            {t('psychotech.trainSkill', { skill: skillName(weak[0]) })}
          </Button>
        )}
      </div>
    </div>
  )
}
