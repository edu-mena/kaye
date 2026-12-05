import type { CSSProperties, ReactNode } from 'react'
import { Icon, type IconName } from './icons'

/*
 * Drawn pictures for the study pages (Testes, Preparação): a notebook page with sums, a physics
 * diagram, a sequence to complete, an interview in bubbles. Where a photo would be vague, these say
 * what the card is at a glance. Formulas and numbers read the same in every language, so there are
 * no words to translate. All decorative (the title next to them says what they mean); the small
 * movements stop for people who ask for less motion (index.css).
 */

type SceneProps = { className?: string }

/** Starts an animation later, so cards side by side do not move together. */
const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` })

function Scene({
  name,
  className = '',
  children,
}: {
  name: string
  className?: string
  children: ReactNode
}) {
  return (
    <div aria-hidden="true" data-scene={name} className={`relative size-full overflow-hidden ${className}`}>
      {children}
    </div>
  )
}

/** A small card with a formula, floating. */
function FloatCard({
  children,
  className,
  wait = 0,
}: {
  children: ReactNode
  className: string
  wait?: number
}) {
  return (
    <span
      style={delay(wait)}
      className={`absolute animate-float rounded-xl px-3 py-1.5 font-serif text-sm font-semibold whitespace-nowrap italic shadow-lift ${className}`}
    >
      {children}
    </span>
  )
}

/** A notebook page with the sums of the entrance exam: a function, its derivative, an integral. */
export function FormulaScene({ className = '' }: SceneProps) {
  return (
    <Scene name="formulas" className={`bg-gold-soft ${className}`}>
      <div className="absolute inset-x-[10%] top-[12%] -bottom-6 rotate-[-4deg] rounded-md bg-surface [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_23px,#d6deef_23px,#d6deef_24px)] shadow-lift">
        <span className="absolute inset-y-0 left-8 w-px bg-coral/50" />
        <div className="pt-1.5 pl-11 font-serif text-[15px] leading-6 text-blue italic">
          <p>f(x) = x² + 3x</p>
          <p>
            f′(x) = <span className="rounded bg-gold/60 px-1">2x + 3</span>
            <span className="ml-2 font-sans font-extrabold text-success not-italic">✓</span>
          </p>
          <p>∫₀¹ x dx = ½</p>
          <p>Δ = b² − 4ac</p>
        </div>
      </div>
      <FloatCard className="top-[8%] right-[6%] rotate-[5deg] bg-blue text-white">x = −b ± √Δ</FloatCard>
      <FloatCard wait={1.2} className="right-[7%] bottom-[12%] rotate-[-6deg] bg-gold text-night not-italic">
        +1%
      </FloatCard>
    </Scene>
  )
}

/** A block on a slope with its forces, on blueprint paper: the physics of the entrance exam. */
export function PhysicsScene({ className = '' }: SceneProps) {
  return (
    <Scene
      name="physics"
      className={`bg-blue [background-image:linear-gradient(rgb(255_255_255/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:22px_22px] ${className}`}
    >
      <svg viewBox="0 0 320 180" className="absolute inset-0 size-full" fill="none">
        <path d="M24 160 H236 L24 64 Z" className="fill-white/10 stroke-white/70" strokeWidth="2" />
        <path d="M200 160 A36 36 0 0 0 203 145" className="stroke-gold" strokeWidth="2" />
        <text x="182" y="154" className="fill-gold font-serif text-[13px] italic">
          θ
        </text>
        <g className="animate-slide">
          <g transform="translate(92 96) rotate(24.4)">
            <rect x="-20" y="-30" width="40" height="30" rx="4" className="fill-gold" />
            {/* Normal force, perpendicular to the slope. */}
            <path d="M0 -30 V-66 M-5 -59 L0 -66 L5 -59" className="stroke-white" strokeWidth="2.5" />
            <text x="7" y="-58" className="fill-white font-serif text-[13px] italic">
              N
            </text>
            {/* Pull along the slope. */}
            <path d="M20 -15 H56 M49 -20 L56 -15 L49 -10" className="stroke-white" strokeWidth="2.5" />
            <text x="44" y="-22" className="fill-white font-serif text-[13px] italic">
              F
            </text>
          </g>
          {/* Weight, straight down. */}
          <path d="M98 84 V128 M93 121 L98 128 L103 121" className="stroke-gold" strokeWidth="2.5" />
          <text x="106" y="126" className="fill-gold font-serif text-[13px] italic">
            mg
          </text>
        </g>
      </svg>
      <FloatCard className="top-[10%] right-[6%] rotate-[4deg] bg-gold text-night">F = m · a</FloatCard>
      <FloatCard wait={1} className="top-[38%] right-[12%] rotate-[-4deg] bg-surface text-blue">
        v = v₀ + a·t
      </FloatCard>
    </Scene>
  )
}

/** A sequence to complete and a pattern of shapes, as in the selection tests. */
export function PuzzleScene({ className = '' }: SceneProps) {
  const card =
    'grid size-12 place-items-center rounded-xl text-xl font-extrabold shadow-card sm:size-14 sm:text-2xl'
  return (
    <Scene name="puzzle" className={`grid place-items-center bg-ash-100 ${className}`}>
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-2.5">
          {['2', '4', '8'].map((value, index) => (
            <span
              key={value}
              style={delay(index * 0.4)}
              className={`${card} animate-float bg-surface text-night`}
            >
              {value}
            </span>
          ))}
          <span className={`${card} animate-float bg-gold text-night`} style={delay(1.2)}>
            ?
          </span>
        </div>
        <svg viewBox="0 0 184 36" className="w-40 sm:w-48">
          <path d="M18 4 L34 32 H2 Z" className="fill-blue" />
          <circle cx="66" cy="18" r="15" className="fill-coral" />
          <path d="M114 4 L130 32 H98 Z" className="fill-blue" />
          <rect
            x="148"
            y="3"
            width="32"
            height="30"
            rx="6"
            className="fill-none stroke-ash-500"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
        </svg>
      </div>
    </Scene>
  )
}

/** A person, as a round picture: skin, hair and shirt. */
function Avatar({
  skin,
  hair,
  shirt,
  className,
}: {
  skin: string
  hair: string
  shirt: string
  className: string
}) {
  return (
    <svg viewBox="0 0 40 40" className={`shrink-0 rounded-full bg-ash-200 ${className}`}>
      <path d="M7 40c1-9 6-13 13-13s12 4 13 13z" fill={shirt} />
      <circle cx="20" cy="17" r="8" fill={skin} />
      <path d="M12 16c0-6 3.5-9 8-9s8 3 8 9c-1.5-3-4.5-4.5-8-4.5s-6.5 1.5-8 4.5z" fill={hair} />
    </svg>
  )
}

/** A line standing for words, as in a wireframe. */
function Line({ width, tone }: { width: string; tone: string }) {
  return <span className={`block h-2 rounded-full ${width} ${tone}`} />
}

/** An interview in bubbles: the question, the answer being typed and the feedback in stars. */
export function InterviewScene({ className = '' }: SceneProps) {
  return (
    <Scene
      name="interview"
      className={`flex flex-col justify-center gap-2 bg-ash-100 px-[8%] pt-6 ${className}`}
    >
      <div className="flex items-end gap-2.5">
        <Avatar skin="#6b4226" hair="#1d1410" shirt="#021d6d" className="size-11" />
        <div className="flex items-center gap-3 rounded-2xl rounded-bl-sm bg-surface px-4 py-3 shadow-card">
          <span className="grid size-7 shrink-0 animate-float place-items-center rounded-full bg-gold text-sm font-extrabold text-night">
            ?
          </span>
          <span className="block space-y-1.5">
            <Line width="w-24" tone="bg-ash-300" />
            <Line width="w-14" tone="bg-ash-300" />
          </span>
        </div>
      </div>
      <div className="flex items-end justify-end gap-2.5">
        <div className="flex items-center gap-1.5 rounded-2xl rounded-br-sm bg-blue px-5 py-4 shadow-card">
          {[0, 0.2, 0.4].map((wait) => (
            <span key={wait} style={delay(wait)} className="size-2 animate-pulse rounded-full bg-white" />
          ))}
        </div>
        <Avatar skin="#4a2c1a" hair="#120c09" shirt="#b33a24" className="size-11" />
      </div>
      <span
        style={delay(0.8)}
        className="absolute top-[8%] right-[5%] rotate-[4deg] animate-float rounded-xl bg-surface px-3 py-1.5 text-sm tracking-widest text-gold shadow-lift"
      >
        ★★★★<span className="text-ash-300">★</span>
      </span>
    </Scene>
  )
}

/** The careers the person in the career test's picture thinks about, one after the other. */
const DREAMS: { icon: IconName; className: string }[] = [
  { icon: 'heart', className: 'text-coral' },
  { icon: 'helmet', className: 'text-gold-ink' },
  { icon: 'code', className: 'text-blue' },
  { icon: 'gavel', className: 'text-night' },
]

/** The careers floating around the person, small. */
const AROUND: { icon: IconName; className: string; wait: number }[] = [
  { icon: 'palette', className: 'top-[36%] left-[6%] bg-coral text-white', wait: 0 },
  { icon: 'plane', className: 'top-[10%] left-[12%] bg-surface text-blue', wait: 0.8 },
  { icon: 'chalkboard', className: 'right-[5%] bottom-[12%] bg-gold text-night', wait: 1.6 },
  { icon: 'leaf', className: 'top-[44%] right-[5%] bg-success text-white', wait: 2.4 },
]

/** A young person, thinking: the face, the hand under the chin, the eyes up to the thought bubble. */
function Thinker() {
  return (
    <svg viewBox="0 0 200 220" className="h-full w-auto sm:h-auto sm:w-full">
      <circle cx="100" cy="74" r="46" fill="#1d1410" />
      <ellipse cx="65" cy="96" rx="7" ry="10" fill="#5a3720" />
      <ellipse cx="135" cy="96" rx="7" ry="10" fill="#5a3720" />
      <rect x="88" y="120" width="24" height="34" rx="8" fill="#5a3720" />
      <path d="M28 220 C32 172 62 150 100 150 C138 150 168 172 172 220 Z" className="fill-gold" />
      <ellipse cx="100" cy="96" rx="34" ry="37" fill="#6b4226" />
      <path
        d="M68 78 C70 56 86 48 100 48 C116 48 130 56 132 78 C122 66 110 62 100 62 C90 62 78 66 68 78 Z"
        fill="#1d1410"
      />
      <path
        d="M82 80 q7 -5 14 -1 M106 79 q7 -4 14 1"
        stroke="#1d1410"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <g className="origin-center animate-blink [transform-box:fill-box]">
        <ellipse cx="89" cy="92" rx="5" ry="6" fill="#fff" />
        <ellipse cx="113" cy="92" rx="5" ry="6" fill="#fff" />
        <circle cx="91" cy="89" r="3" fill="#120c09" />
        <circle cx="115" cy="89" r="3" fill="#120c09" />
      </g>
      <path d="M94 116 q7 -3 14 1" stroke="#3a2214" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* The arm up to the chin. */}
      <path
        d="M58 220 C56 186 66 156 84 140"
        className="stroke-gold"
        strokeWidth="22"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="90" cy="134" rx="13" ry="10" fill="#5a3720" />
      <path d="M84 128 h12 M83 134 h13" stroke="#3a2214" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/** The career test: a young person thinking about what to be, careers going by in the thought bubble. */
export function VocationalScene({ className = '' }: SceneProps) {
  return (
    <Scene
      name="vocational"
      className={`bg-blue bg-[radial-gradient(circle_at_70%_30%,rgb(255_192_0/0.22),transparent_55%)] ${className}`}
    >
      <div className="absolute bottom-0 left-[14%] h-[74%] sm:left-[6%] sm:h-auto sm:w-[66%]">
        <Thinker />
      </div>
      {/* The thought: three dots up to a cloud. */}
      <span className="absolute top-[52%] left-[50%] size-2.5 animate-float rounded-full bg-white/80" />
      <span
        style={delay(0.3)}
        className="absolute top-[42%] left-[56%] size-4 animate-float rounded-full bg-white/90"
      />
      <div
        style={delay(0.6)}
        className="absolute top-[8%] left-[58%] grid size-24 animate-float place-items-center rounded-full bg-surface shadow-lift sm:size-28"
      >
        {DREAMS.map((dream, index) => (
          <span
            key={dream.icon}
            style={delay(index * 2)}
            className={`col-start-1 row-start-1 animate-think ${dream.className} ${
              index === 0 ? 'motion-reduce:animate-none' : 'motion-reduce:hidden'
            }`}
          >
            <Icon name={dream.icon} className="size-10 sm:size-12" />
          </span>
        ))}
      </div>
      {AROUND.map((item) => (
        <span
          key={item.icon}
          style={delay(item.wait)}
          className={`absolute grid size-10 animate-float place-items-center rounded-xl shadow-lift ${item.className}`}
        >
          <Icon name={item.icon} className="size-5" />
        </span>
      ))}
    </Scene>
  )
}

/** The round of 3 minutes: a timer, the reminder bell and the days the mistakes come back (1, 3 and 7). */
export function RoundScene({ className = '' }: SceneProps) {
  return (
    <Scene
      name="round"
      className={`grid place-items-center bg-coal bg-[radial-gradient(circle_at_30%_20%,rgb(255_192_0/0.18),transparent_55%)] ${className}`}
    >
      <div className="relative grid size-28 place-items-center sm:size-32">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90">
          <circle cx="50" cy="50" r="44" className="fill-none stroke-white/15" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r="44"
            pathLength="100"
            strokeDasharray="72 100"
            strokeLinecap="round"
            className="fill-none stroke-gold"
            strokeWidth="8"
          />
        </svg>
        <span className="font-display text-3xl font-extrabold text-white tabular-nums sm:text-4xl">3:00</span>
      </div>
      <span
        style={delay(0.4)}
        className="absolute top-[12%] left-[10%] grid size-10 rotate-[-8deg] animate-float place-items-center rounded-xl bg-gold-soft text-night shadow-lift"
      >
        <Icon name="bell" className="size-5" />
      </span>
      <FloatCard wait={1} className="top-[14%] right-[8%] rotate-[5deg] bg-gold text-night not-italic">
        +1%
      </FloatCard>
      <FloatCard wait={1.6} className="bottom-[12%] left-[8%] rotate-[3deg] bg-blue text-white not-italic">
        1 · 3 · 7
      </FloatCard>
    </Scene>
  )
}

const PODIUM = [
  { place: 2, height: 'h-14', skin: '#4a2c1a', hair: '#120c09', shirt: '#b33a24' },
  { place: 1, height: 'h-20', skin: '#6b4226', hair: '#1d1410', shirt: '#ffc000' },
  { place: 3, height: 'h-10', skin: '#5a3520', hair: '#1d1410', shirt: '#2f6b4f' },
]

/** The league of the week: a podium, the leader's star and the points of the daily challenge. */
export function LeagueScene({ className = '' }: SceneProps) {
  return (
    <Scene
      name="league"
      className={`flex items-end justify-center bg-blue bg-[radial-gradient(circle_at_50%_20%,rgb(255_192_0/0.25),transparent_60%)] px-[12%] ${className}`}
    >
      {PODIUM.map((step) => (
        <div key={step.place} className="flex w-1/3 max-w-24 flex-col items-center">
          {step.place === 1 && <Icon name="star" className="mb-1 size-6 animate-float fill-gold text-gold" />}
          <Avatar
            skin={step.skin}
            hair={step.hair}
            shirt={step.shirt}
            className="mb-1.5 size-10 sm:size-11"
          />
          <span
            className={`grid w-full place-items-start justify-center rounded-t-lg pt-1.5 text-lg font-extrabold ${step.height} ${
              step.place === 1 ? 'bg-gold text-night' : 'bg-white/90 text-blue'
            }`}
          >
            {step.place}
          </span>
        </div>
      ))}
      <span
        style={delay(0.8)}
        className="absolute top-[12%] right-[7%] grid size-10 rotate-[6deg] animate-float place-items-center rounded-xl bg-surface text-blue shadow-lift"
      >
        <Icon name="bolt" className="size-5" />
      </span>
    </Scene>
  )
}

/** A first conversation in English, in bubbles: what Inglês A1 teaches. The words are the lesson, not translated. */
export function EnglishScene({ className = '' }: SceneProps) {
  return (
    <Scene
      name="english"
      className={`flex flex-col justify-center gap-3 bg-blue bg-[radial-gradient(circle_at_80%_20%,rgb(255_192_0/0.2),transparent_55%)] px-[8%] ${className}`}
    >
      <div className="flex items-end gap-2.5">
        <Avatar skin="#5a3520" hair="#1d1410" shirt="#ffc000" className="size-10" />
        <p className="rounded-2xl rounded-bl-sm bg-surface px-4 py-2.5 font-semibold text-night shadow-card">
          Hi! I’m Joana.
        </p>
      </div>
      <div className="flex items-end justify-end gap-2.5">
        <p
          style={delay(0.5)}
          className="animate-float rounded-2xl rounded-br-sm bg-gold px-4 py-2.5 font-semibold text-night shadow-card"
        >
          Nice to meet you!
        </p>
        <Avatar skin="#4a2c1a" hair="#120c09" shirt="#b33a24" className="size-10" />
      </div>
      <FloatCard wait={1} className="top-[9%] left-[7%] rotate-[-5deg] bg-surface text-blue">
        I am · you are
      </FloatCard>
    </Scene>
  )
}

/** The certificate of a Kurso: a sheet with its night-blue band, the grade's seal and the code below. */
export function CertificateScene({ className = '' }: SceneProps) {
  return (
    <Scene
      name="certificate"
      className={`grid place-items-center bg-gold-soft bg-[radial-gradient(circle_at_80%_15%,rgb(2_29_109/0.12),transparent_55%)] ${className}`}
    >
      <div className="relative flex h-[68%] w-[74%] rotate-[-3deg] overflow-hidden rounded-md bg-surface shadow-lift">
        <div className="flex flex-1 flex-col justify-center gap-2 px-[8%]">
          <Line width="w-1/2" tone="bg-gold" />
          <Line width="w-5/6" tone="bg-night/80" />
          <Line width="w-2/3" tone="bg-ash-300" />
          <Line width="w-3/4" tone="bg-ash-300" />
          <span className="mt-1 font-mono text-[10px] font-semibold tracking-normal text-muted">
            KY-2026-0412
          </span>
        </div>
        <div className="flex w-[30%] flex-col items-center justify-center gap-1.5 bg-night">
          <span className="block h-2 w-2/3 rounded-full bg-white/30" />
          <span className="block h-2 w-1/2 rounded-full bg-white/30" />
          <span className="block h-2 w-2/3 rounded-full bg-white/30" />
        </div>
      </div>
      <span
        style={delay(0.5)}
        className="absolute right-[10%] bottom-[10%] grid size-14 animate-float place-items-center rounded-full bg-gold font-display text-sm font-extrabold text-night shadow-lift ring-4 ring-gold-soft"
      >
        92%
      </span>
      <span
        style={delay(1.2)}
        className="absolute top-[10%] left-[9%] grid size-10 rotate-[-8deg] animate-float place-items-center rounded-xl bg-blue text-white shadow-lift"
      >
        <Icon name="award" className="size-5" />
      </span>
    </Scene>
  )
}

const FAIR_DAYS = ['18', '14', '09']

/** The fairs of the year: three days on calendar cards (numbers only, nothing to translate), the year and a pin. */
export function FairScene({ className = '' }: SceneProps) {
  return (
    <Scene
      name="fairs"
      className={`flex items-center justify-center gap-3 bg-blue bg-[radial-gradient(circle_at_20%_20%,rgb(255_192_0/0.25),transparent_55%)] ${className}`}
    >
      {FAIR_DAYS.map((day, index) => (
        <span
          key={day}
          style={delay(index * 0.5)}
          className={`grid w-[22%] max-w-20 animate-float overflow-hidden rounded-xl bg-surface text-center shadow-lift ${
            index === 1 ? '-translate-y-2 rotate-[3deg]' : 'rotate-[-3deg]'
          }`}
        >
          <span className="block h-4 bg-coral" />
          <span className="py-2 font-display text-2xl font-extrabold text-night">{day}</span>
        </span>
      ))}
      <FloatCard wait={1} className="top-[10%] right-[8%] rotate-[5deg] bg-gold text-night not-italic">
        2027
      </FloatCard>
      <span
        style={delay(1.6)}
        className="absolute bottom-[10%] left-[8%] grid size-10 rotate-[-6deg] animate-float place-items-center rounded-xl bg-surface text-blue shadow-lift"
      >
        <Icon name="pin" className="size-5" />
      </span>
    </Scene>
  )
}
