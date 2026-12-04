import type { DiagramBlock, Shape, ShapeTone } from '../kursos/types'

// Figures for the physics topics of the Preparação: vectors drawn in physics units (y up) and turned into a
// diagram block (y down, as in SVG), scaled to fit.

export type Arrow = {
  /** The vector, in physics units. */
  x: number
  y: number
  label: string
  /** Where it starts (the origin by default): head to tail sums start an arrow at another's tip. */
  from?: [number, number]
  tone?: ShapeTone
  dashed?: boolean
}

const ORIGIN: [number, number] = [0, 0]
const SIZE = 240
const MARGIN = 36

/** Arrows on a pair of axes, with an optional block at the origin (a force diagram). */
export function vectorDiagram(
  caption: string,
  alt: string,
  arrows: Arrow[],
  options: { block?: boolean } = {},
): DiagramBlock {
  const ends = arrows.flatMap(({ x, y, from = ORIGIN }) => [from, [from[0] + x, from[1] + y]])
  const reach = Math.max(1, ...ends.flatMap(([x, y]) => [Math.abs(x), Math.abs(y)]))
  const scale = (SIZE / 2 - MARGIN) / reach
  const at = ([x, y]: [number, number]): [number, number] => [SIZE / 2 + x * scale, SIZE / 2 - y * scale]
  const shapes: Shape[] = [
    { kind: 'line', from: [8, SIZE / 2], to: [SIZE - 8, SIZE / 2], tone: 'faint', arrow: true },
    { kind: 'line', from: [SIZE / 2, SIZE - 8], to: [SIZE / 2, 8], tone: 'faint', arrow: true },
    { kind: 'text', at: [SIZE - 10, SIZE / 2 + 14], text: 'x', tone: 'faint' },
    { kind: 'text', at: [SIZE / 2 + 12, 12], text: 'y', tone: 'faint' },
  ]
  if (options.block)
    shapes.push({ kind: 'rect', at: [SIZE / 2 - 14, SIZE / 2 - 14], size: [28, 28], filled: true })
  for (const { x, y, label, from = ORIGIN, tone = 'accent', dashed } of arrows) {
    const [start, end] = [at(from), at([from[0] + x, from[1] + y])]
    const length = Math.hypot(end[0] - start[0], end[1] - start[1]) || 1
    const [dx, dy] = [(end[0] - start[0]) / length, (end[1] - start[1]) / length]
    shapes.push(
      { kind: 'line', from: start, to: end, arrow: true, tone, dashed },
      { kind: 'text', at: [end[0] + dx * 14, end[1] + dy * 14], text: label, tone },
    )
  }
  return { type: 'diagram', caption, alt, width: SIZE, height: SIZE, shapes }
}
