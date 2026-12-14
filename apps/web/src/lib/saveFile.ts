import { Directory, Filesystem } from '@capacitor/filesystem'
import { Share } from '@capacitor/share'
import { isNativeApp } from './platform'

/** The only folder the app writes files to hand over: in its private cache, one file at a time. */
const FOLDER = 'share'

/**
 * Hands a file to the person (data export, CV PDF, certificate). The website downloads it with this name; the
 * Android app, where a browser download does nothing, opens the phone's share sheet with it.
 */
export async function saveFile(blob: Blob, name: string, title = name): Promise<void> {
  if (isNativeApp()) return shareOnPhone(blob, name, title)
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  URL.revokeObjectURL(url)
}

/** Removes what was handed over: it may hold personal data (the CV, the export). */
export async function clearSharedFiles(): Promise<void> {
  if (!isNativeApp()) return
  try {
    await Filesystem.rmdir({ path: FOLDER, directory: Directory.Cache, recursive: true })
  } catch {
    // Nothing was written yet.
  }
}

async function shareOnPhone(blob: Blob, name: string, title: string): Promise<void> {
  await clearSharedFiles()
  const { uri } = await Filesystem.writeFile({
    path: `${FOLDER}/${name}`,
    data: await base64(blob),
    directory: Directory.Cache,
    recursive: true,
  })
  try {
    await Share.share({ files: [uri], title, dialogTitle: title })
  } catch (error) {
    if (!gaveUp(error)) throw error
  }
}

/** Closing the share sheet is a choice, not a failure. */
export const gaveUp = (error: unknown): boolean => /cancel/i.test((error as Error).message)

/** The file as the Filesystem plugin takes it. */
const base64 = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.addEventListener('load', () => resolve((reader.result as string).split(',')[1] ?? ''))
    reader.addEventListener('error', () => reject(reader.error ?? new Error('could not read the file')))
    reader.readAsDataURL(blob)
  })
