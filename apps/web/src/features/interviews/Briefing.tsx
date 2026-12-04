import { useQuery } from '@tanstack/react-query'
import { type ReactNode, useEffect, useEffectEvent, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TypedText } from '../../components/TypedText'
import { Button } from '../../components/ui/Button'
import { SelectField } from '../../components/ui/Field'
import { Panel } from '../../components/ui/Panel'
import { type CareerBank, loadCareerBank } from '../../data/interviews/bank'
import { useCompanies } from '../../data/queries'
import type { Company } from '../../data/types'
import { LEVELS, type Level } from '../../domain/interviewBank'
import { useTypewriter } from '../../lib/useTypewriter'
import { Guide } from '../onboarding/Guide'

type BriefingProps = {
  career: { slug: string; name: string }
  /** The company the person came from, if it hires for this career. */
  companyId?: string | null
  onStart: (bank: CareerBank, level: Level) => void
  /** The bank has no questions for this career (or could not be loaded). */
  onMissing: () => void
  onBack: () => void
}

/**
 * Before the interview, the Kayé guide introduces it: the career, the company if there is one,
 * what to expect and a few tips. The person picks the level of the post.
 */
export function Briefing({ career, companyId, onStart, onMissing, onBack }: BriefingProps) {
  const { t } = useTranslation()
  const bank = useQuery({
    queryKey: ['interview-bank', career.slug],
    queryFn: () => loadCareerBank(career.slug),
    // A file that failed to load will not load a second later: fall back at once.
    retry: false,
  })
  const { data: companies = [] } = useCompanies()
  const hiring = companies.filter((company) => company.careers.includes(career.slug))
  const [level, setLevel] = useState<Level>('junior')
  const [picked, setPicked] = useState(companyId ?? '')
  const company = hiring.find((item) => item.id === picked)

  const missing = bank.isError || (bank.isSuccess && !bank.data)
  const giveUp = useEffectEvent(onMissing)
  useEffect(() => {
    if (missing) giveUp()
  }, [missing])

  // Loading, or waiting for the page to fall back: the way back is always there.
  if (!bank.data) {
    return (
      <Focused>
        <Panel id="interview-brief" icon="message" title={t('interviews.briefTitle')}>
          <p className="text-sm font-light text-muted">{t('interviews.briefLoading')}</p>
          <Button variant="ghost" className="mt-4" onClick={onBack}>
            {t('interviews.back')}
          </Button>
        </Panel>
      </Focused>
    )
  }
  const loaded = bank.data

  return (
    <Focused>
      <Panel id="interview-brief" icon="message" title={t('interviews.briefTitle')}>
        <Speech
          key={`${career.slug}-${company?.id ?? ''}`}
          career={career.name}
          company={company}
          briefing={loaded.group.briefing}
        />

        <fieldset className="mt-6">
          <legend className="text-base font-semibold text-night">{t('interviews.levelTitle')}</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {LEVELS.map((item) => (
              <label
                key={item}
                className={`flex cursor-pointer flex-col gap-1 rounded-card p-4 shadow-card transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold has-[:focus-visible]:ring-offset-2 ${
                  level === item ? 'bg-blue text-white' : 'bg-surface text-night'
                }`}
              >
                <input
                  type="radio"
                  name="interview-level"
                  value={item}
                  checked={level === item}
                  onChange={() => setLevel(item)}
                  className="sr-only"
                />
                <span className="text-sm font-semibold">{t(`interviews.level_${item}`)}</span>
                <span className="text-sm">{loaded.titles[item]}</span>
                <span className={`text-xs font-light ${level === item ? 'text-white/80' : 'text-muted'}`}>
                  {t(`interviews.levelHint_${item}`)}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {hiring.length > 0 && (
          <SelectField
            className="mt-5"
            label={t('interviews.companyLabel')}
            placeholder={t('interviews.companyNone')}
            options={hiring.map((item) => ({ value: item.id, label: item.name }))}
            value={company?.id ?? ''}
            onChange={(event) => setPicked(event.target.value)}
          />
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => onStart(loaded, level)}>{t('interviews.briefStart')}</Button>
          <Button variant="ghost" onClick={onBack}>
            {t('interviews.back')}
          </Button>
        </div>
      </Panel>
    </Focused>
  )
}

/**
 * Takes the keyboard focus when the briefing opens: the card that opened it is gone, and the
 * focus must not fall back to the top of the page.
 */
function Focused({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    box.current?.focus()
  }, [])
  return (
    <div ref={box} tabIndex={-1} className="outline-none">
      {children}
    </div>
  )
}

type SpeechProps = { career: string; company?: Company; briefing: string }

/**
 * What the guide says, typed as it speaks. The group's briefing is written in Portuguese only
 * (docs/entrevistas): in English and French the guide says the rest, in one language.
 */
function Speech({ career, company, briefing }: SpeechProps) {
  const { t, i18n } = useTranslation()
  const portuguese = i18n.language.startsWith('pt')
  const text = [
    t('interviews.briefIntro', { career }),
    company &&
      t('interviews.briefCompany', {
        company: company.name,
        sector: t(`companies.sector_${company.sector}`),
        summary: company.summary,
      }),
    portuguese && briefing,
    t('interviews.briefTips'),
    t('interviews.briefLuck'),
  ]
    .filter(Boolean)
    .join(' ')
  const typing = useTypewriter(text)
  return (
    <div className="flex items-start gap-3">
      <Guide size="md" speaking={!typing.done} />
      <div className="min-w-0 flex-1 rounded-2xl rounded-tl-sm bg-ash-100 p-4">
        <TypedText
          text={text}
          shown={typing.shown}
          done={typing.done}
          onSkip={typing.skip}
          className="text-sm leading-relaxed font-light text-copy"
        />
      </div>
    </div>
  )
}
