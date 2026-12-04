import type { ReactNode } from 'react'
import type { GuideMood } from './guideMoods'

// The Kayé guide (ADR 0033): an original character, drawn like the interviewer (features/interviews/Interviewer.tsx),
// a young adult with round glasses and the brand's gold scarf. A guide, not a mascot: calm, never guilt or false
// urgency. Fixed colours, so it looks the same in the light and dark themes. Decorative: everything it "says" is
// the balloon's text, on the screen. With reduced motion it stays still (motion-safe).

const SKIN = '#6f4630'
const SKIN_SHADE = '#5a3824'
const HAIR = '#18130f'
const INK = '#16171b'
const NAVY = '#1b2a43'
const GOLD = '#ffc000'
const GOLD_DARK = '#d9a300'
const WHITE = '#fbfaf7'
const BLUSH = '#c0644a'

const EYES = { left: 68, right: 92, y: 78 }

/** The eyes: open dots that blink, or smiling arcs. */
function Eyes({ mood }: { mood: GuideMood }) {
  if (mood === 'happy')
    return (
      <path
        d="M62 80Q68 72 74 80M86 80Q92 72 98 80"
        fill="none"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    )
  // Thinking looks up and to the side.
  const [dx, dy] = mood === 'thinking' ? [3, -3] : [0, 0]
  return (
    <g className="origin-center [transform-box:fill-box] motion-safe:animate-blink">
      <circle cx={EYES.left + dx} cy={EYES.y + dy} r="4" fill={INK} />
      <circle cx={EYES.right + dx} cy={EYES.y + dy} r="4" fill={INK} />
    </g>
  )
}

const BROWS: Record<GuideMood, string> = {
  neutral: 'M60 63Q68 60 75 63M85 63Q92 60 100 63',
  // One brow up: weighing it.
  thinking: 'M60 58Q68 53 75 58M85 64Q92 62 100 64',
  happy: 'M60 61Q68 56 75 61M85 61Q92 56 100 61',
  // Raised in the middle: warm, on your side.
  encouraging: 'M60 62Q67 57 75 59M85 59Q93 57 100 62',
}

function Mouth({ mood }: { mood: GuideMood }) {
  if (mood === 'happy')
    return (
      <g>
        <path d="M68 95Q80 110 92 95Z" fill={INK} />
        <path d="M71 96H89" stroke={WHITE} strokeWidth="3" strokeLinecap="round" />
      </g>
    )
  const d = {
    neutral: 'M71 97Q80 102 89 97',
    thinking: 'M74 99Q81 97 88 100',
    encouraging: 'M69 96Q80 105 91 96',
  }[mood]
  return <path d={d} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
}

/** The figure alone, hidden from screen readers. */
export function KayeFigure({
  mood = 'neutral',
  className = 'size-20',
}: {
  mood?: GuideMood
  className?: string
}) {
  return (
    <span aria-hidden="true" data-mood={mood} className={`inline-block shrink-0 ${className}`}>
      {/* A new key at each mood replays its small movement. */}
      <svg
        key={mood}
        viewBox="0 0 160 180"
        className={`size-full ${mood === 'happy' ? 'motion-safe:animate-hop' : ''}`}
      >
        {/* Jacket and the gold scarf. */}
        <path d="M18 180Q20 134 80 126Q140 134 142 180Z" fill={NAVY} />
        <path d="M58 124Q80 142 102 124L106 136Q80 156 54 136Z" fill={GOLD} />
        <path d="M84 140L92 176L80 172Z" fill={GOLD_DARK} />
        {/* Neck, ears and head. */}
        <rect x="69" y="102" width="22" height="26" rx="9" fill={SKIN_SHADE} />
        <circle cx="45" cy="80" r="7" fill={SKIN} />
        <circle cx="115" cy="80" r="7" fill={SKIN} />
        <ellipse cx="80" cy="76" rx="34" ry="37" fill={SKIN} />
        {/* Short twists on top. */}
        <path
          d="M46 70Q42 40 62 32Q70 22 82 28Q96 22 104 34Q120 42 114 70Q108 50 92 46Q80 52 68 46Q52 50 46 70Z"
          fill={HAIR}
        />
        <g fill={HAIR}>
          <circle cx="58" cy="36" r="7" />
          <circle cx="72" cy="28" r="7" />
          <circle cx="88" cy="27" r="7" />
          <circle cx="102" cy="34" r="7" />
        </g>
        <path d={BROWS[mood]} fill="none" stroke={HAIR} strokeWidth="3" strokeLinecap="round" />
        <Eyes mood={mood} />
        {/* Round glasses. */}
        <g fill="none" stroke={INK} strokeWidth="2.5">
          <circle cx={EYES.left} cy={EYES.y} r="10" />
          <circle cx={EYES.right} cy={EYES.y} r="10" />
          <path d="M78 77Q80 75 82 77M58 76L47 74M102 76L113 74" />
        </g>
        {(mood === 'happy' || mood === 'encouraging') && (
          <g fill={BLUSH} opacity="0.5">
            <circle cx="58" cy="94" r="5" />
            <circle cx="102" cy="94" r="5" />
          </g>
        )}
        <Mouth mood={mood} />
        {mood === 'thinking' && (
          <g fill={GOLD}>
            <circle cx="128" cy="40" r="4" />
            <circle cx="138" cy="28" r="5.5" />
            <circle cx="150" cy="14" r="7" />
          </g>
        )}
        {mood === 'encouraging' && (
          // A raised thumb at the shoulder.
          <g className="origin-bottom [transform-box:fill-box] motion-safe:animate-pop">
            <rect x="116" y="134" width="22" height="20" rx="6" fill={SKIN} />
            <rect x="121" y="118" width="8" height="20" rx="4" fill={SKIN} />
            <path d="M118 144H136M118 150H136" stroke={SKIN_SHADE} strokeWidth="2" />
          </g>
        )}
      </svg>
    </span>
  )
}

type KayeGuideProps = {
  mood?: GuideMood
  /** The balloon: the words on the screen that the figure "says". */
  children: ReactNode
  className?: string
}

/** The guide with a speech balloon. The balloon is a live region, so a new hint or reaction is read out. */
export function KayeGuide({ mood = 'neutral', children, className = '' }: KayeGuideProps) {
  return (
    <div className={`flex items-start gap-2 ${className}`}>
      <KayeFigure mood={mood} />
      <div
        aria-live="polite"
        className="relative mt-3 min-w-0 flex-1 rounded-2xl border border-line bg-surface px-4 py-3 text-sm font-light text-copy shadow-card"
      >
        {/* The balloon's tail, pointing at the figure. */}
        <span
          aria-hidden="true"
          className="absolute top-5 -left-1.5 size-3 rotate-45 border-b border-l border-line bg-surface"
        />
        {children}
      </div>
    </div>
  )
}
