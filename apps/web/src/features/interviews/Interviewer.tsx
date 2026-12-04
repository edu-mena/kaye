import type { ReactNode } from 'react'
import type { Outfit } from '../../domain/interviewBank'

// The interviewer: a flat 2D person whose clothes change with the area (a white coat in health,
// a helmet and a hi-vis vest on a building site…). Fixed colours, so it looks the same in the
// light and dark themes. Decorative: everything they ask is written on the screen.

const SKIN = '#8d5a3b'
const SKIN_SHADE = '#74462c'
const HAIR = '#1d1814'
const INK = '#16171b'
const WHITE = '#fbfaf7'
const GOLD = '#ffc000'

type Look = { body: ReactNode; hat?: ReactNode }

const shoulders = (fill: string) => <path d="M18 180Q20 132 80 124Q140 132 142 180Z" fill={fill} />
const helmet = (fill: string) => (
  <g>
    <path d="M42 62Q42 22 80 22Q118 22 118 62Z" fill={fill} />
    <rect x="36" y="58" width="88" height="8" rx="4" fill={fill} />
    <path d="M80 22V58" stroke="#00000022" strokeWidth="4" />
  </g>
)

const LOOKS: Record<Outfit, Look> = {
  fato: {
    body: (
      <g>
        {shoulders('#1b2a43')}
        <path d="M62 126L80 166L98 126Z" fill={WHITE} />
        <path d="M76 132H84L87 160L80 170L73 160Z" fill={GOLD} />
        <path d="M62 126L80 166L70 180M98 126L80 166L90 180" stroke="#0e1726" strokeWidth="3" fill="none" />
      </g>
    ),
  },
  casual: {
    body: (
      <g>
        {shoulders('#021d6d')}
        <path d="M64 125L80 140L72 150ZM96 125L80 140L88 150Z" fill="#e2dfd9" />
        <circle cx="80" cy="150" r="2" fill="#e2dfd9" />
        <circle cx="80" cy="160" r="2" fill="#e2dfd9" />
      </g>
    ),
  },
  bata: {
    body: (
      <g>
        {shoulders(WHITE)}
        <path d="M66 126L80 152L94 126Z" fill="#5b8fd1" />
        <path d="M62 126L80 172L98 126" stroke="#cdc9c1" strokeWidth="3" fill="none" />
        <path d="M68 128Q60 152 72 160M92 128Q100 152 90 158" stroke={INK} strokeWidth="3" fill="none" />
        <circle cx="90" cy="160" r="5" fill="#8a857c" />
      </g>
    ),
  },
  'farda-saude': {
    body: (
      <g>
        {shoulders('#2a8c82')}
        <path d="M66 125L80 146L94 125Z" fill={SKIN_SHADE} />
        <rect x="100" y="148" width="18" height="14" rx="2" fill="#237a71" />
      </g>
    ),
  },
  obra: {
    body: (
      <g>
        {shoulders('#3d5a80')}
        <path d="M30 180Q32 140 62 130L72 180ZM130 180Q128 140 98 130L88 180Z" fill="#f4a03a" />
        <path d="M34 160H70M90 160H126" stroke="#e8ecef" strokeWidth="5" />
      </g>
    ),
    hat: helmet(WHITE),
  },
  offshore: {
    body: (
      <g>
        {shoulders('#e2622b')}
        <path d="M80 128V180" stroke="#b84a1c" strokeWidth="3" />
        <path d="M30 164H130" stroke="#e8ecef" strokeWidth="5" />
        <path d="M68 126L80 136L92 126" stroke="#b84a1c" strokeWidth="3" fill="none" />
      </g>
    ),
    hat: helmet('#f2f2f2'),
  },
  cozinha: {
    body: (
      <g>
        {shoulders(WHITE)}
        <path d="M64 126Q80 134 96 126" stroke="#cdc9c1" strokeWidth="3" fill="none" />
        {[144, 156, 168].map((y) => (
          <g key={y}>
            <circle cx="72" cy={y} r="2.5" fill="#8a857c" />
            <circle cx="88" cy={y} r="2.5" fill="#8a857c" />
          </g>
        ))}
      </g>
    ),
    hat: (
      <g fill={WHITE} stroke="#e2dfd9" strokeWidth="2">
        <rect x="52" y="34" width="56" height="20" rx="3" />
        <circle cx="60" cy="28" r="14" />
        <circle cx="80" cy="22" r="16" />
        <circle cx="100" cy="28" r="14" />
      </g>
    ),
  },
  campo: {
    body: (
      <g>
        {shoulders('#a68a64')}
        <path d="M66 125L80 140L94 125" stroke="#7d6648" strokeWidth="3" fill="none" />
        <rect x="94" y="146" width="18" height="14" rx="2" fill="#8e7553" />
      </g>
    ),
    hat: (
      <g fill="#8b6b3d">
        <ellipse cx="80" cy="56" rx="54" ry="9" />
        <path d="M52 56Q54 26 80 26Q106 26 108 56Z" />
        <path d="M53 48H107" stroke="#5e4827" strokeWidth="5" />
      </g>
    ),
  },
  farda: {
    body: (
      <g>
        {shoulders('#1d3557')}
        <path d="M30 136H58M102 136H130" stroke={GOLD} strokeWidth="5" />
        <path d="M80 130V180" stroke="#142640" strokeWidth="3" />
        <circle cx="80" cy="148" r="2.5" fill={GOLD} />
        <circle cx="80" cy="164" r="2.5" fill={GOLD} />
      </g>
    ),
    hat: (
      <g>
        <path d="M46 50Q46 26 80 26Q114 26 114 50Z" fill="#1d3557" />
        <path d="M44 50H116Q112 60 80 60Q48 60 44 50Z" fill={INK} />
        <circle cx="80" cy="40" r="5" fill={GOLD} />
      </g>
    ),
  },
  professor: {
    body: (
      <g>
        {shoulders('#6d597a')}
        <path d="M64 125L80 180L96 125Z" fill="#a8dadc" />
        <path d="M70 126L80 140L90 126" stroke="#86b9bb" strokeWidth="3" fill="none" />
      </g>
    ),
  },
  criativo: {
    body: (
      <g>
        {shoulders('#b33a24')}
        <path d="M60 126Q80 146 100 126" stroke={GOLD} strokeWidth="4" fill="none" />
        <circle cx="80" cy="140" r="4" fill={GOLD} />
      </g>
    ),
    hat: (
      <g>
        <circle cx="46" cy="88" r="4" fill={GOLD} />
        <circle cx="114" cy="88" r="4" fill={GOLD} />
      </g>
    ),
  },
}

type InterviewerProps = {
  outfit: Outfit
  /** While the question is being written: the mouth moves. */
  speaking?: boolean
  className?: string
}

export function Interviewer({ outfit, speaking = false, className = 'size-28' }: InterviewerProps) {
  const look = LOOKS[outfit]
  return (
    <span aria-hidden="true" data-outfit={outfit} className={`inline-block shrink-0 ${className}`}>
      <svg viewBox="0 0 160 180" className="size-full">
        {look.body}
        <rect x="68" y="100" width="24" height="28" rx="9" fill={SKIN_SHADE} />
        <circle cx="45" cy="78" r="7" fill={SKIN} />
        <circle cx="115" cy="78" r="7" fill={SKIN} />
        <ellipse cx="80" cy="74" rx="34" ry="38" fill={SKIN} />
        <path d="M46 70Q46 32 80 32Q114 32 114 70Q106 48 80 48Q56 48 46 70Z" fill={HAIR} />
        <path d="M62 62H74M86 62H98" stroke={HAIR} strokeWidth="3" strokeLinecap="round" />
        <g className="origin-center animate-blink [transform-box:fill-box]">
          <circle cx="68" cy="74" r="4.5" fill={INK} />
          <circle cx="92" cy="74" r="4.5" fill={INK} />
        </g>
        <path
          d="M70 94Q80 102 90 94"
          fill="none"
          stroke={INK}
          strokeWidth="3.5"
          strokeLinecap="round"
          className={`origin-center [transform-box:fill-box] ${speaking ? 'animate-talk' : ''}`}
        />
        {look.hat}
      </svg>
    </span>
  )
}
