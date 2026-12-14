import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { Button, ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { TabPanel, Tabs } from '../../components/ui/Tabs'
import { getRanking, MODALITIES, type Modality, type Ranking } from '../../data/ranking'
import { achievements, totalXp } from '../../domain/achievements'
import { untilClose, zoneOf } from '../../domain/leagues'
import { isNativeApp } from '../../lib/platform'
import { beginSignIn, useAccount } from '../../state/accountSync'
import { useUser } from '../../state/userStore'
import { PseudonymForm } from './PseudonymForm'

/** The person's own XP: what every state of the ranking still shows (minors see only this). */
function useMyXp(): number {
  const user = useUser()
  return totalXp(achievements(user), user.daily, user.ranked)
}

/** A plain message in a card: a title, a line and, sometimes, what to do next. */
function Message({ title, body, children }: { title: string; body?: string; children?: ReactNode }) {
  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-extrabold text-night">{title}</h2>
      {body && <p className="text-sm font-light text-copy">{body}</p>}
      {children}
    </Card>
  )
}

function MyXp() {
  const { t } = useTranslation()
  return <p className="text-sm font-semibold text-night">{t('ranking.yourXp', { xp: useMyXp() })}</p>
}

/** "A semana fecha em 2 d e 5 h": the countdown to Monday 00:00 in Angola. */
function Countdown({ endsAt }: { endsAt: string }) {
  const { t } = useTranslation()
  const left = untilClose(endsAt)
  return (
    <p className="flex items-center gap-1.5 text-sm font-light text-white/80">
      <Icon name="clock" className="size-4" />
      {t('ranking.closesIn', {
        time:
          left.days > 0
            ? t('ranking.countdownDays', { days: left.days, hours: left.hours })
            : t('ranking.countdownHours', { hours: left.hours, minutes: left.minutes }),
      })}
    </p>
  )
}

/** The goal of the week: points to go up, already among those who go up, or the top level. */
function Goal({ ranking }: { ranking: Extract<Ranking, { status: 'ok' }> }) {
  const { t } = useTranslation()
  const goal =
    ranking.toPromote === null
      ? ranking.moves === 0
        ? t('ranking.smallLeague')
        : t('ranking.topTier')
      : ranking.toPromote === 0
        ? t('ranking.inPromotion')
        : t('ranking.toPromote', { count: ranking.toPromote })
  return <p className="text-sm font-semibold">{goal}</p>
}

function League({ ranking }: { ranking: Extract<Ranking, { status: 'ok' }> }) {
  const { t } = useTranslation()
  const size = ranking.league.length
  return (
    <div className="space-y-4">
      <Card tone="coal" className="space-y-2">
        <p className="text-xs font-semibold tracking-wide text-gold uppercase">
          {t('ranking.tier', { tier: ranking.tier })}
        </p>
        <p className="text-2xl font-extrabold">
          {t('ranking.position', { position: ranking.position, count: ranking.points })}
        </p>
        <Goal ranking={ranking} />
        <Countdown endsAt={ranking.endsAt} />
      </Card>
      <section aria-labelledby="ranking-league">
        <h2 id="ranking-league" className="mb-2 px-1 text-sm font-semibold text-night">
          {t('ranking.leagueTitle', { count: size })}
        </h2>
        <ol className="divide-y divide-line overflow-hidden rounded-2xl bg-surface shadow-card">
          {ranking.league.map((row) => {
            const zone = zoneOf(row, { size, moves: ranking.moves, tier: ranking.tier })
            return (
              <li
                key={row.position}
                aria-current={row.me ? 'true' : undefined}
                className={`flex items-center gap-3 px-4 py-2.5 text-sm ${row.me ? 'bg-blue/10 font-semibold' : ''}`}
              >
                <span className="w-7 shrink-0 text-right font-semibold text-muted tabular-nums">
                  {row.position}
                </span>
                <span className="min-w-0 flex-1 truncate text-night">
                  {row.pseudonym}
                  {row.me && (
                    <span className="ml-1.5 text-xs font-light text-muted">({t('ranking.me')})</span>
                  )}
                </span>
                {zone && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${zone === 'up' ? 'bg-success/15 text-success' : 'bg-coral/10 text-coral'}`}
                  >
                    {zone === 'up' ? t('ranking.zoneUp') : t('ranking.zoneDown')}
                  </span>
                )}
                <span className="shrink-0 text-night tabular-nums">
                  {t('ranking.points', { count: row.points })}
                </span>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}

/** One modality: its league, or why there is none (a pseudonym to choose, a community still growing). */
function ModalityRanking({ modality }: { modality: Modality }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const ranking = useQuery({ queryKey: ['ranking', modality], queryFn: () => getRanking(modality) })

  if (ranking.isPending) return <p className="text-sm font-light text-muted">{t('ranking.loading')}</p>
  if (ranking.isError)
    return (
      <Message title={t('ranking.loadFailed')}>
        <Button variant="secondary" size="sm" onClick={() => void ranking.refetch()}>
          {t('ranking.retry')}
        </Button>
      </Message>
    )

  switch (ranking.data.status) {
    case 'adults_only':
      return (
        <Message title={t('ranking.adultsOnly')}>
          <MyXp />
        </Message>
      )
    case 'pseudonym_needed':
      return (
        <Message title={t('ranking.pseudonymNeeded')} body={t('ranking.pseudonymNeededBody')}>
          <PseudonymForm onSaved={() => void queryClient.invalidateQueries({ queryKey: ['ranking'] })} />
        </Message>
      )
    case 'growing':
      return (
        <Message
          title={t('ranking.growing')}
          body={t('ranking.growingBody', { modality: t(`ranking.modality_${modality}`) })}
        >
          <MyXp />
          <ButtonLink to="/" size="sm">
            {t('ranking.playToday')}
          </ButtonLink>
        </Message>
      )
    case 'ok':
      return <League ranking={ranking.data} />
  }
}

/** The leagues of an adult with an account, one tab per modality (the one played on the home first). */
function Leagues() {
  const { t } = useTranslation()
  const { challengeModality } = useUser()
  const [modality, setModality] = useState<Modality>(challengeModality ?? 'general')
  return (
    <>
      <Tabs
        label={t('ranking.modalities')}
        idPrefix="ranking"
        tabs={MODALITIES.map((id) => ({ id, label: t(`ranking.modality_${id}`) }))}
        value={modality}
        onChange={setModality}
        className="mb-4"
      />
      <TabPanel idPrefix="ranking" id={modality} variant="bare">
        <ModalityRanking modality={modality} />
      </TabPanel>
    </>
  )
}

function Body() {
  const { t } = useTranslation()
  const { status, me } = useAccount()
  switch (status) {
    case 'off':
      return <Message title={t('ranking.noAccounts')} />
    case 'checking':
      return <p className="text-sm font-light text-muted">{t('ranking.loading')}</p>
    case 'signedOut':
      return (
        <Message title={t('ranking.signInTitle')} body={t('ranking.signInBody')}>
          <Button size="sm" onClick={() => beginSignIn('/ranking')}>
            {t('ranking.signIn')}
          </Button>
        </Message>
      )
    case 'signedIn':
      // A minor never asks the server for a league: they only ever see their own XP.
      return me?.minor ? (
        <Message title={t('ranking.adultsOnly')}>
          <MyXp />
        </Message>
      ) : (
        <Leagues />
      )
  }
}

/** Ranking Kayé (/ranking): the person's weekly league in each modality of the daily challenge (ADR 0033). */
export default function RankingPage() {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader compact title={t('ranking.title')} subtitle={t('ranking.subtitle')} />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          <Body />
        </div>
        <section aria-labelledby="ranking-rules" className="rounded-2xl bg-ash-100 p-5">
          <h2 id="ranking-rules" className="text-sm font-semibold text-night">
            {t('ranking.rulesTitle')}
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm font-light text-copy">
            {(['rulesServer', 'rulesPoints', 'rulesCap', 'rulesWeek', 'rulesPublic'] as const).map((key) => (
              <li key={key}>
                {t(key === 'rulesCap' && isNativeApp() ? 'ranking.rulesCapApp' : `ranking.${key}`)}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
