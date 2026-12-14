import { beforeEach, describe, expect, it, vi } from 'vitest'
import { addToCalendar } from './calendar'
import { saveFile } from './saveFile'
import { appUrl, shareLink } from './share'
import { shareFile } from './shareFile'

// Files and links leaving the Android app, through the phone's plugins (a browser download does nothing there).
const native = vi.hoisted(() => ({ value: true }))
vi.mock('./platform', () => ({ isNativeApp: () => native.value }))
const phone = vi.hoisted(() => ({
  rmdir: vi.fn<(options: { path: string }) => Promise<void>>(),
  writeFile: vi.fn<(options: { path: string; data: string }) => Promise<{ uri: string }>>(),
  share: vi.fn<(options: Record<string, unknown>) => Promise<unknown>>(),
}))
vi.mock('@capacitor/filesystem', () => ({
  Directory: { Cache: 'CACHE' },
  Filesystem: { rmdir: phone.rmdir, writeFile: phone.writeFile },
}))
vi.mock('@capacitor/share', () => ({ Share: { share: phone.share } }))

const SITE = 'https://kayeangola.com'
const pdf = () => new Blob(['CV'], { type: 'application/pdf' })
const written = () => phone.writeFile.mock.calls[0]![0]

beforeEach(() => {
  native.value = true
  vi.stubEnv('VITE_API_URL', `${SITE}/api/v1`)
  phone.rmdir.mockReset().mockResolvedValue()
  phone.writeFile.mockReset().mockImplementation(async ({ path }) => ({ uri: `file:///cache/${path}` }))
  phone.share.mockReset().mockResolvedValue({})
})

describe('a file in the Android app', () => {
  it('is written to the private cache, alone, and offered in the share sheet', async () => {
    await saveFile(pdf(), 'cv-ana.pdf')

    expect(phone.rmdir).toHaveBeenCalledWith({ path: 'share', directory: 'CACHE', recursive: true })
    expect(written()).toEqual({
      path: 'share/cv-ana.pdf',
      data: btoa('CV'),
      directory: 'CACHE',
      recursive: true,
    })
    expect(phone.share).toHaveBeenCalledWith({
      files: ['file:///cache/share/cv-ana.pdf'],
      title: 'cv-ana.pdf',
      dialogTitle: 'cv-ana.pdf',
    })
  })

  it('is written the first time too, with nothing to remove', async () => {
    phone.rmdir.mockRejectedValue(new Error('Folder does not exist'))

    await saveFile(pdf(), 'cv-ana.pdf')

    expect(phone.share).toHaveBeenCalledOnce()
  })

  it('takes a closed share sheet as a choice, and any other failure as one', async () => {
    phone.share.mockRejectedValueOnce(new Error('Share canceled'))
    await expect(saveFile(pdf(), 'cv.pdf')).resolves.toBeUndefined()

    phone.share.mockRejectedValueOnce(new Error('No activity found'))
    await expect(saveFile(pdf(), 'cv.pdf')).rejects.toThrow('No activity found')

    phone.writeFile.mockRejectedValueOnce(new Error('No space left'))
    await expect(saveFile(pdf(), 'cv.pdf')).rejects.toThrow('No space left')
  })

  it('shared with a text keeps it as the title', async () => {
    await shareFile(pdf(), 'story.png', 'O meu resultado')

    expect(phone.share).toHaveBeenCalledWith(expect.objectContaining({ title: 'O meu resultado' }))
  })

  it('is what a calendar event becomes, pointing at the website', async () => {
    await addToCalendar({ id: 'bolsa', title: 'Bolsa', date: '2026-12-20' }, 'Prazo', '/prazos')

    expect(written().path).toBe('share/bolsa.ics')
    const ics = atob(written().data).replace(/\r\n /g, '')
    expect(ics).toContain(`${SITE}/prazos`)
    expect(ics).not.toContain('localhost')
  })
})

describe('a link shared from the Android app', () => {
  it('points at the website, never at the app’s own https://localhost', () => {
    expect(appUrl('/carreiras/medico')).toBe(`${SITE}/carreiras/medico`)

    native.value = false
    expect(appUrl('/carreiras/medico')).toBe(`${window.location.origin}/carreiras/medico`)
  })

  it('goes to the phone’s share sheet', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null)

    await shareLink('Vê isto', `${SITE}/kursos`)

    expect(phone.share).toHaveBeenCalledWith({ text: 'Vê isto', url: `${SITE}/kursos` })
    expect(open).not.toHaveBeenCalled()
  })

  it('goes to WhatsApp only when the sheet fails, not when the person closes it', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null)
    phone.share.mockRejectedValueOnce(new Error('Share canceled'))
    await shareLink('Vê isto', SITE)
    expect(open).not.toHaveBeenCalled()

    phone.share.mockRejectedValueOnce(new Error('Not available'))
    await shareLink('Vê isto', SITE)
    expect(open).toHaveBeenCalledWith(expect.stringMatching(/^https:\/\/wa\.me\//), '_blank', 'noopener')
  })
})
