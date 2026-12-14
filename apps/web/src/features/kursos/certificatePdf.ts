import type { jsPDF } from 'jspdf'
import { saveFile } from '../../lib/saveFile'
import { embedCvFont } from '../cv/cvPdf'

// The course certificate, made on the device like the CV PDF (docs/decisoes/0006): A4 landscape,
// a recognition from the Kayé (docs/decisoes/0035). Text on the left, a navy band with shapes
// that climb like the Kayé mark on the right. One font (Montserrat, from the CV fonts), no letter
// spacing. jsPDF, the font and the logo load only when someone downloads; without them (offline)
// the certificate still comes out, in Helvetica and without the logo.

export type CertificateData = {
  name: string
  course: string
  level: string
  /** Already written out, e.g. "5 de dezembro de 2026". */
  date: string
  /** 0 to 1. */
  score: number
  hours: number
  code: string
  file: string
}

type Rgb = [number, number, number]
const NAVY: Rgb = [27, 42, 67]
const NAVY_SOFT: Rgb = [58, 84, 124]
const GOLD: Rgb = [214, 159, 52]
const GOLD_LIGHT: Rgb = [238, 196, 112]
const SAND: Rgb = [246, 232, 204]
const PAPER: Rgb = [253, 251, 246]
const MUTED: Rgb = [92, 100, 114]
const WHITE: Rgb = [255, 255, 255]

/** The logo file is 1493 × 675 px, with a margin of 120 px before the mark. */
const LOGO = { width: 58, ratio: 675 / 1493, margin: 120 / 1493 }
const LEFT = 26
const TEXT_WIDTH = 150
const BAND = 214

async function fetchFile(path: string): Promise<ArrayBuffer | null> {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}${path}`)
    return response.ok ? await response.arrayBuffer() : null
  } catch {
    return null
  }
}

/** Montserrat when it loads, Helvetica otherwise. */
async function loadFont(doc: jsPDF): Promise<string> {
  const [regular, bold] = await Promise.all([
    fetchFile('fonts/cv/montserrat-400.ttf'),
    fetchFile('fonts/cv/montserrat-700.ttf'),
  ])
  if (!regular || !bold) return 'helvetica'
  embedCvFont(doc, { regular, bold })
  return 'cv'
}

/** A rounded bar from (x, y), `length` long at `angle` degrees (negative goes up). */
function capsule(
  doc: jsPDF,
  x: number,
  y: number,
  length: number,
  angle: number,
  radius: number,
  color: Rgb,
) {
  const rad = (angle * Math.PI) / 180
  const dx = Math.cos(rad) * length
  const dy = Math.sin(rad) * length
  const nx = -Math.sin(rad) * radius
  const ny = Math.cos(rad) * radius
  doc.setFillColor(...color)
  doc.circle(x, y, radius, 'F')
  doc.circle(x + dx, y + dy, radius, 'F')
  doc.lines(
    [
      [dx, dy],
      [-2 * nx, -2 * ny],
      [-dx, -dy],
    ],
    x + nx,
    y + ny,
    [1, 1],
    'F',
    true,
  )
}

function dot(doc: jsPDF, x: number, y: number, radius: number, color: Rgb) {
  doc.setFillColor(...color)
  doc.circle(x, y, radius, 'F')
}

type Run = [text: string, bold: boolean]

/** Runs of normal and bold text, wrapped word by word within `maxWidth`. */
function writeRuns(
  doc: jsPDF,
  font: string,
  runs: Run[],
  at: { y: number; lineHeight: number; maxWidth: number },
) {
  let y = at.y
  let x = LEFT
  for (const [text, bold] of runs) {
    doc.setFont(font, bold ? 'bold' : 'normal')
    doc.setTextColor(...(bold ? NAVY : MUTED))
    for (const word of text.split(/(?<= )/)) {
      if (x > LEFT && x + doc.getTextWidth(word.trimEnd()) > LEFT + at.maxWidth) {
        x = LEFT
        y += at.lineHeight
      }
      doc.text(word, x, y)
      x += doc.getTextWidth(word)
    }
  }
}

function drawBand(doc: jsPDF, width: number, height: number) {
  doc.setFillColor(...NAVY)
  doc.rect(BAND, 0, width - BAND, height, 'F')
  const angle = -38
  capsule(doc, 236, 18, 34, angle, 10, GOLD)
  dot(doc, 204, 22, 9, GOLD_LIGHT)
  capsule(doc, 206, 70, 40, angle, 11, SAND)
  capsule(doc, 262, 62, 30, angle, 9, NAVY_SOFT)
  capsule(doc, 250, 112, 44, angle, 12, GOLD)
  capsule(doc, 286, 120, 22, angle, 8, GOLD_LIGHT)
  capsule(doc, 232, 170, 38, angle, 11, NAVY_SOFT)
  capsule(doc, 276, 190, 30, angle, 10, SAND)
  dot(doc, 248, 204, 8, GOLD_LIGHT)
}

/** The score, in a seal on the edge of the band. */
function drawSeal(doc: jsPDF, font: string, score: string) {
  const y = 150
  dot(doc, BAND, y, 25, PAPER)
  dot(doc, BAND, y, 22, GOLD)
  doc.setDrawColor(...WHITE)
  doc.setLineWidth(0.6)
  doc.circle(BAND, y, 19.5, 'S')
  doc.setFont(font, 'bold')
  doc.setTextColor(...WHITE)
  doc.setFontSize(26)
  doc.text(score, BAND, y + 3, { align: 'center' })
  doc.setFontSize(5.6)
  doc.text('APROVEITAMENTO', BAND, y + 10, { align: 'center' })
}

export async function downloadCertificate(data: CertificateData) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
  const [font, logo] = await Promise.all([loadFont(doc), fetchFile('certificate/kaye-logo.png')])
  const width = doc.internal.pageSize.getWidth()
  const height = doc.internal.pageSize.getHeight()
  const score = `${Math.round(data.score * 100)}%`
  const hours = data.hours.toLocaleString('pt-PT', { maximumFractionDigits: 1 })

  doc.setFillColor(...PAPER)
  doc.rect(0, 0, width, height, 'F')
  drawBand(doc, width, height)
  drawSeal(doc, font, score)

  if (logo)
    doc.addImage(
      new Uint8Array(logo),
      'PNG',
      LEFT - LOGO.margin * LOGO.width,
      12,
      LOGO.width,
      LOGO.ratio * LOGO.width,
    )
  doc.setFont(font, 'normal')
  doc.setFontSize(9)
  doc.setTextColor(...MUTED)
  doc.text('Mentoria Académica e de Carreira', LEFT, 43)

  doc.setFont(font, 'bold')
  doc.setFontSize(44)
  doc.setTextColor(...NAVY)
  doc.text('Certificado de', LEFT, 70)
  doc.text('reconhecimento', LEFT, 87)
  doc.setFillColor(...GOLD)
  doc.roundedRect(LEFT + doc.getTextWidth('reconhecimento') + 2, 83.5, 12, 3.4, 1.7, 1.7, 'F')

  doc.setFontSize(9.5)
  doc.setTextColor(...MUTED)
  doc.text('ATRIBUÍDO A', LEFT, 103)

  // Long names shrink to fit the line.
  let size = 30
  doc.setFontSize(size)
  while (doc.getTextWidth(data.name) > TEXT_WIDTH && size > 18) doc.setFontSize(--size)
  doc.setTextColor(...NAVY)
  doc.text(data.name, LEFT, 120)
  doc.setDrawColor(...NAVY)
  doc.setLineWidth(0.4)
  doc.line(LEFT, 125, LEFT + TEXT_WIDTH, 125)

  doc.setFontSize(14)
  writeRuns(
    doc,
    font,
    [
      ['por ter terminado o Kurso Kayé ', false],
      [`${data.course} · nível ${data.level}`, true],
      [' em kayeangola.com, com um aproveitamento de ', false],
      [score, true],
      ['.', false],
    ],
    { y: 137, lineHeight: 7, maxWidth: TEXT_WIDTH },
  )

  doc.setFont(font, 'bold')
  doc.setFontSize(9)
  const date = `DATA   ${data.date.toUpperCase()}`
  doc.setFillColor(...GOLD)
  doc.roundedRect(LEFT, 162, doc.getTextWidth(date) + 10, 9, 4.5, 4.5, 'F')
  doc.setTextColor(...WHITE)
  doc.text(date, LEFT + 5, 167.8)

  doc.setFontSize(10)
  writeRuns(
    doc,
    font,
    [
      ['Formação livre do Kayé · kayeangola.com · ', false],
      [`${hours} h de estudo`, true],
      [' · Código ', false],
      [data.code, true],
    ],
    // Wider than the text column: under the seal, up to the band.
    { y: 192, lineHeight: 5, maxWidth: BAND - LEFT - 6 },
  )

  await saveFile(doc.output('blob'), data.file)
}
