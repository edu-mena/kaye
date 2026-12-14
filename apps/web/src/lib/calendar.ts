import { type CalendarEvent, toIcs } from '../domain/ics'
import { saveFile } from './saveFile'
import { appUrl } from './share'

/** Hands the event over as a file (saveFile): the phone's calendar opens it, with no server. */
export function addToCalendar(event: CalendarEvent, label: string, path: string): Promise<void> {
  const file = new Blob([toIcs(event, label, appUrl(path))], { type: 'text/calendar;charset=utf-8' })
  return saveFile(file, `${event.id}.ics`, event.title)
}
