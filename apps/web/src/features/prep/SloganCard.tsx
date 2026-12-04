import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { ROUND_SECONDS } from '../../domain/prep'

/** The small cards floating beside the slogan: what is studied here, a little each day. */
const FORMULAS = [
  { text: '+1%', className: 'top-5 right-[30%] rotate-[-6deg] bg-gold text-night not-italic' },
  { text: 'f′(x) = 2x', className: 'top-6 right-6 rotate-[5deg] bg-surface text-blue' },
  { text: 'F = m · a', className: 'bottom-5 right-[22%] rotate-[3deg] bg-blue text-white' },
  { text: '∫ x dx', className: 'right-[44%] bottom-6 rotate-[-3deg] bg-white/10 text-white' },
]

/** "Melhora 1% por dia": the daily minimum is a round of 3 minutes, and it already counts the day. */
export function SloganCard({ round }: { round?: { to: string; done: boolean } }) {
  const { t } = useTranslation()
  return (
    <Card
      tone="coal"
      className={`relative flex flex-col gap-3 overflow-hidden sm:flex-row sm:items-center sm:justify-between ${
        round ? '' : 'sm:min-h-40 sm:p-7'
      }`}
    >
      {/* On the Preparação page only: on a subject's page, the button to the round sits on that side. */}
      {!round && (
        <div
          aria-hidden="true"
          data-scene="slogan"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block"
        >
          {FORMULAS.map((formula, index) => (
            <span
              key={formula.text}
              style={{ animationDelay: `${index * 0.6}s` }}
              className={`absolute animate-float rounded-xl px-3 py-1.5 font-serif text-sm font-semibold whitespace-nowrap italic shadow-lift ${formula.className}`}
            >
              {formula.text}
            </span>
          ))}
        </div>
      )}
      <div className="relative">
        <p className={`font-extrabold text-gold ${round ? 'text-xl' : 'text-2xl sm:text-3xl'}`}>
          {t('prep.slogan')}
        </p>
        <p className="mt-1 max-w-md text-sm text-white/80">
          {t('prep.sloganBody', { count: ROUND_SECONDS / 60 })}
        </p>
      </div>
      {round &&
        (round.done ? (
          <p className="flex items-center gap-2 font-semibold text-white">
            <Icon name="check" className="size-4 text-success" />
            {t('prep.roundDone')}
          </p>
        ) : (
          <ButtonLink to={round.to} variant="onDark">
            {t('prep.roundStart')}
          </ButtonLink>
        ))}
    </Card>
  )
}
