import type { CSSProperties, ReactNode } from 'react'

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
