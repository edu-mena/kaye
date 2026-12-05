import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { downloadCertificate, type CertificateData } from './certificatePdf'

// The PDF is saved on the device; here what reaches the saving is checked.
const saved = vi.hoisted(() => vi.fn<(blob: Blob, name: string) => void>())
vi.mock('../../lib/saveFile', () => ({ saveFile: saved }))

const PUBLIC = join(import.meta.dirname, '../../../public')

const DATA: CertificateData = {
  name: 'Ana Domingos',
  course: 'Excel',
  level: 'Básico',
  date: '5 de dezembro de 2026',
  score: 0.856,
  hours: 6.5,
  code: 'KY-7Q2M',
  file: 'certificado-kaye-excel.pdf',
}

const readText = (blob: Blob) =>
  new Promise<string>((resolve) => {
    const reader = new FileReader()
    reader.addEventListener('load', () => resolve(String(reader.result)))
    reader.readAsText(blob)
  })

async function download(data: Partial<CertificateData> = {}) {
  await downloadCertificate({ ...DATA, ...data })
  expect(saved).toHaveBeenCalledOnce()
  const [blob, name] = saved.mock.calls[0] ?? []
  expect(name).toBe(DATA.file)
  expect(blob?.type).toBe('application/pdf')
  return blob as Blob
}

/** The app's own files, as the server would send them. */
const servePublic = vi.fn<typeof fetch>(async (input) => {
  const path = String(input).replace(/^\//, '')
  return new Response(readFileSync(join(PUBLIC, path)))
})

describe('downloadCertificate', () => {
  beforeEach(() => saved.mockClear())

  it('is a recognition, with the course, the score, the hours and the code, and no "not valid" mark', async () => {
    // Offline: the font and the logo do not load, and the PDF still comes out (in Helvetica,
    // whose text stays readable in the file).
    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>(async () => Response.error()),
    )
    const text = await readText(await download())
    for (const part of [
      'Certificado de',
      'reconhecimento',
      'Ana Domingos',
      'Excel',
      'kayeangola.com',
      '86%',
      'KY-7Q2M',
    ])
      expect(text).toContain(part)
    // The sentences are written word by word, so each word is its own piece of text.
    for (const word of ['(6,5 )', '(h )', '(estudo)']) expect(text).toContain(word)
    expect(text).not.toContain('SEM VALIDADE')
    expect(text).not.toMatch(/vers.o de teste/i)
    expect(text).not.toContain('grau acad')
  })

  it('embeds the Montserrat font and the Kayé logo when they load', async () => {
    vi.stubGlobal('fetch', servePublic)
    const text = await readText(await download())
    const urls = servePublic.mock.calls.map(([input]) => String(input))
    expect(urls).toEqual(
      expect.arrayContaining([
        '/fonts/cv/montserrat-400.ttf',
        '/fonts/cv/montserrat-700.ttf',
        '/certificate/kaye-logo.png',
      ]),
    )
    expect(text).toContain('/FontFile2')
    expect(text).toContain('/Subtype /Image')
  })

  it('falls back to Helvetica when a font file is missing', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>(async (input) =>
        String(input).endsWith('.ttf') ? new Response(null, { status: 404 }) : servePublic(input),
      ),
    )
    const text = await readText(await download())
    expect(text).not.toContain('/FontFile2')
    expect(text).toContain('/Subtype /Image')
  })

  it('fits a long name and wraps a long course name', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>(async () => Response.error()),
    )
    const name = 'Maria da Conceição Fernandes Quintas dos Santos Mendonça Pascoal'
    const text = await readText(
      await download({ name, course: 'Física para Engenharia com Cálculo e Mecânica Clássica' }),
    )
    expect(text).toContain('Mendon')
    expect(text).toContain('Mec')
  })
})
