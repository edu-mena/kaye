import type { DiagramBlock, Shape, ShapeTone } from '../kursos/types'
import { dec } from './kit'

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

type Graph = { points: [number, number][]; tone?: ShapeTone }

const [WIDTH, HEIGHT, LEFT, BOTTOM, TOP, RIGHT] = [260, 200, 40, 30, 20, 24]

/** A graph against time (x(t), v(t)): lines through points, with the values in `marks` written on the axes. */
export function graphDiagram(
  caption: string,
  alt: string,
  axes: [time: string, value: string],
  lines: Graph[],
  marks: { t: number[]; value: number[] },
): DiagramBlock {
  const all = lines.flatMap((line) => line.points)
  const tMax = Math.max(1, ...all.map(([t]) => t))
  const [low, high] = [Math.min(0, ...all.map(([, v]) => v)), Math.max(1, ...all.map(([, v]) => v))]
  const at = ([t, v]: [number, number]): [number, number] => [
    LEFT + (t / tMax) * (WIDTH - LEFT - RIGHT),
    TOP + ((high - v) / (high - low)) * (HEIGHT - TOP - BOTTOM),
  ]
  const [originX, zeroY] = at([0, 0])
  const shapes: Shape[] = [
    { kind: 'line', from: [originX, HEIGHT - 8], to: [originX, 6], tone: 'faint', arrow: true },
    { kind: 'line', from: [originX - 4, zeroY], to: [WIDTH - 6, zeroY], tone: 'faint', arrow: true },
    { kind: 'text', at: [WIDTH - 10, zeroY - 12], text: axes[0], tone: 'faint' },
    { kind: 'text', at: [originX + 16, 10], text: axes[1], tone: 'faint' },
    ...marks.t.map((t): Shape => {
      const [x, y] = at([t, 0])
      return { kind: 'text', at: [x, y + 14], text: dec(t), tone: 'faint' }
    }),
    ...marks.value.map((v): Shape => {
      const [x, y] = at([0, v])
      return { kind: 'text', at: [x - 8, y], text: dec(v), anchor: 'end', tone: 'faint' }
    }),
  ]
  for (const { points, tone = 'accent' } of lines) {
    shapes.push({ kind: 'path', points: points.map(at), tone })
    for (const point of points) {
      const [x, y] = at(point)
      if (point[0] > 0)
        shapes.push({ kind: 'line', from: [x, zeroY], to: [x, y], dashed: true, tone: 'faint' })
    }
  }
  return { type: 'diagram', caption, alt, width: WIDTH, height: HEIGHT, shapes }
}

const [FIELD_WIDTH, FIELD_HEIGHT, PAD] = [260, 190, 30]
const STEPS = 16

/** The path of a projectile (g = 10 m/s²) launched from `height` with velocity (vx, vy), drawn to scale. */
export function projectileDiagram(
  caption: string,
  alt: string,
  launch: { height: number; vx: number; vy: number },
): DiagramBlock {
  const { height, vx, vy } = launch
  const flight = (vy + Math.sqrt(vy * vy + 20 * height)) / 10
  const top = height + Math.max(0, vy) ** 2 / 20
  const scale = Math.min((FIELD_WIDTH - 2 * PAD) / (vx * flight), (FIELD_HEIGHT - 2 * PAD) / top)
  const ground = FIELD_HEIGHT - PAD
  const at = (t: number): [number, number] => [
    PAD + vx * t * scale,
    ground - (height + vy * t - 5 * t * t) * scale,
  ]
  const path = Array.from({ length: STEPS + 1 }, (_, step) => at((flight * step) / STEPS))
  const [start, end] = [at(0), at(flight)]
  const speed = Math.hypot(vx, vy)
  const tip: [number, number] = [start[0] + (vx / speed) * 44, start[1] - (vy / speed) * 44]
  const shapes: Shape[] = [
    { kind: 'line', from: [8, ground], to: [FIELD_WIDTH - 8, ground], tone: 'faint' },
    { kind: 'path', points: path },
    { kind: 'line', from: start, to: tip, arrow: true, tone: 'accent' },
    { kind: 'text', at: [tip[0] + 6, tip[1] - 8], text: 'v₀', tone: 'accent' },
    { kind: 'line', from: [start[0], ground + 12], to: [end[0], ground + 12], dashed: true, tone: 'faint' },
    { kind: 'text', at: [(start[0] + end[0]) / 2, ground + 24], text: 'alcance', tone: 'faint' },
  ]
  if (height > 0)
    shapes.push(
      { kind: 'line', from: start, to: [start[0], ground], dashed: true, tone: 'faint' },
      { kind: 'text', at: [start[0] - 8, (start[1] + ground) / 2], text: 'h', anchor: 'end', tone: 'faint' },
    )
  if (vy > 0) {
    const peak = at(vy / 10)
    shapes.push(
      { kind: 'line', from: [peak[0], ground], to: peak, dashed: true, tone: 'faint' },
      {
        kind: 'text',
        at: [peak[0] + 8, (peak[1] + ground) / 2],
        text: 'hₘₐₓ',
        anchor: 'start',
        tone: 'faint',
      },
    )
  }
  return { type: 'diagram', caption, alt, width: FIELD_WIDTH, height: FIELD_HEIGHT, shapes }
}
