import type { DiagramBlock, Shape, ShapeTone } from '../../data/kursos/types'

// A figure of a lesson (a physics diagram), drawn in SVG from its data: lines, arrows, boxes, circles and labels.
// The arrow heads are computed here, so the figure needs no <defs> and two figures on a page never clash.

const TONES: Record<ShapeTone, string> = {
  ink: 'text-night',
  accent: 'text-gold-ink',
  alt: 'text-coral',
  faint: 'text-muted',
}

const HEAD = 10

/** The triangle at the end of an arrow from `from` to `to`. */
function arrowHead([x1, y1]: [number, number], [x2, y2]: [number, number]): string {
  const length = Math.hypot(x2 - x1, y2 - y1) || 1
  const [dx, dy] = [(x2 - x1) / length, (y2 - y1) / length]
  const [bx, by] = [x2 - dx * HEAD, y2 - dy * HEAD]
  const [nx, ny] = [-dy * (HEAD / 2), dx * (HEAD / 2)]
  return [
    [x2, y2],
    [bx + nx, by + ny],
    [bx - nx, by - ny],
  ]
    .map(([x, y]) => `${Math.round(x * 100) / 100},${Math.round(y * 100) / 100}`)
    .join(' ')
}

const stroke = (dashed?: boolean) => ({
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeDasharray: dashed ? '6 5' : undefined,
})

function ShapeView({ shape }: { shape: Shape }) {
  const className = TONES[shape.tone ?? 'ink']
  switch (shape.kind) {
    case 'line':
      return (
        <g className={className}>
          <line
            x1={shape.from[0]}
            y1={shape.from[1]}
            x2={shape.to[0]}
            y2={shape.to[1]}
            {...stroke(shape.dashed)}
          />
          {shape.arrow && <polygon points={arrowHead(shape.from, shape.to)} fill="currentColor" />}
        </g>
      )
    case 'path': {
      const points = shape.points.map(([x, y]) => `${x},${y}`).join(' ')
      return shape.closed ? (
        <polygon className={className} points={points} fill="none" {...stroke(shape.dashed)} />
      ) : (
        <polyline className={className} points={points} fill="none" {...stroke(shape.dashed)} />
      )
    }
    case 'rect':
      return (
        <rect
          className={className}
          x={shape.at[0]}
          y={shape.at[1]}
          width={shape.size[0]}
          height={shape.size[1]}
          rx={3}
          fill={shape.filled ? 'currentColor' : 'none'}
          fillOpacity={shape.filled ? 0.15 : undefined}
          {...stroke()}
        />
      )
    case 'circle':
      return (
        <circle
          className={className}
          cx={shape.at[0]}
          cy={shape.at[1]}
          r={shape.r}
          fill={shape.filled ? 'currentColor' : 'none'}
          {...stroke()}
        />
      )
    case 'text':
      return (
        <text
          className={className}
          x={shape.at[0]}
          y={shape.at[1]}
          textAnchor={shape.anchor ?? 'middle'}
          dominantBaseline="middle"
          fill="currentColor"
          fontSize={14}
        >
          {shape.text}
        </text>
      )
  }
}

export function Diagram({ block }: { block: DiagramBlock }) {
  return (
    <figure className="my-6">
      <svg
        viewBox={`0 0 ${block.width} ${block.height}`}
        role="img"
        aria-label={block.alt}
        className="mx-auto h-auto w-full max-w-md rounded-2xl bg-surface shadow-card"
      >
        {block.shapes.map((shape) => (
          <ShapeView key={JSON.stringify(shape)} shape={shape} />
        ))}
      </svg>
      <figcaption className="mt-2 text-center text-sm text-muted">{block.caption}</figcaption>
    </figure>
  )
}
