import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { KayeGuide } from '../../components/KayeGuide'
import type { GuideMood } from '../../components/guideMoods'
import { Button, ButtonLink } from '../../components/ui/Button'
import { Dialog } from '../../components/ui/Dialog'
import { setWhatsNewShowing } from '../../lib/whatsNewShowing'
import { useUser } from '../../state/userStore'
import { useWhatsNewItems, WHATS_NEW_DATE } from './whatsNewItems'

/** The day of the last news the person was shown, on this device ("2026-12-05"). */
export const WHATS_NEW_SEEN = 'kaye.whatsNew.seen'

/** Once per release day. Without storage it is not shown: it would come back at every visit. */
function shouldOpen(): boolean {
  try {
    const seen = localStorage.getItem(WHATS_NEW_SEEN)
    return seen === null || seen < WHATS_NEW_DATE
  } catch {
    return false
  }
}

function markSeen() {
  try {
    localStorage.setItem(WHATS_NEW_SEEN, WHATS_NEW_DATE)
  } catch {
    // Storage blocked: shouldOpen never opened it.
  }
}

/** The guide changes face as it goes, so each news feels said, not listed. */
const MOODS: GuideMood[] = ['encouraging', 'thinking', 'happy']

/**
 * The Kayé guide presents what is new, one piece at a time, to everyone (with or without a profile, on any page they
 * arrive at, the landing page included), once per release. Not like the tour: it does not wait for it; the tour waits
 * for it instead (lib/whatsNewShowing.ts). `paused`: the question about the areas, a reading or a test in progress come
 * first. A modal (native <dialog>: Esc and the close button work, focus comes back). Each piece slides in with its
 * picture; with reduced motion nothing moves. Closing it, or going to try something, marks the release as seen on this
 * device; the row "Novo no Kayé" keeps the same list for later.
 */
export function WhatsNewPopup({ paused = false }: { paused?: boolean }) {
  const { t } = useTranslation()
  const { profile } = useUser()
  const items = useWhatsNewItems()
  // Read once: who has seen these news does not even get the (closed) dialog on the page.
  const [due] = useState(shouldOpen)
  const [open, setOpen] = useState(due)
  // -1: the guide says hello and lists what is coming; then one piece at a time.
  const [index, setIndex] = useState(-1)
  const visible = open && !paused && items.length > 0

  useEffect(() => {
    setWhatsNewShowing(visible)
    return () => setWhatsNewShowing(false)
  }, [visible])

  if (!due || items.length === 0) return null

  const close = () => {
    markSeen()
    setOpen(false)
  }
  const item = index >= 0 ? items[index] : undefined
  const last = index === items.length - 1
  const mood: GuideMood = item ? (MOODS[index % MOODS.length] ?? 'neutral') : 'happy'

  return (
    <Dialog
      open={visible}
      onClose={close}
      title={t('whatsNew.title')}
      footer={
        <div className="flex items-center justify-between gap-3">
          <ol aria-hidden="true" className="flex gap-1.5">
            {items.map((entry, position) => (
              <li
                key={entry.id}
                className={`h-2 rounded-full transition-all duration-300 ${
                  position === index ? 'w-5 bg-blue' : position < index ? 'w-2 bg-blue/40' : 'w-2 bg-ash-200'
                }`}
              />
            ))}
          </ol>
          <div className="flex gap-2">
            {index >= 0 && (
              <Button variant="ghost" size="sm" onClick={() => setIndex(index - 1)}>
                {t('whatsNewPopup.back')}
              </Button>
            )}
            {last ? (
              <Button size="sm" onClick={close}>
                {t('whatsNewPopup.done')}
              </Button>
            ) : (
              <Button size="sm" onClick={() => setIndex(index + 1)}>
                {index < 0 ? t('whatsNewPopup.show') : t('whatsNewPopup.next')}
                <Icon name="arrowRight" className="size-4" />
              </Button>
            )}
          </div>
        </div>
      }
    >
      <KayeGuide mood={mood}>
        {item
          ? item.body
          : profile
            ? t('whatsNewPopup.hello', { name: profile.name, count: items.length })
            : t('whatsNewPopup.helloGuest', { count: items.length })}
      </KayeGuide>
      {item ? (
        // A new key slides each piece in.
        <div key={item.id} data-step={item.id} className="mt-5 motion-safe:animate-step-in">
          <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-ash-100">{item.picture}</div>
          <p className="mt-3 text-xs font-light text-muted">
            {t('whatsNewPopup.step', { current: index + 1, total: items.length })}
          </p>
          <h3 className="mt-0.5 text-lg font-semibold text-night">{item.title}</h3>
          <ButtonLink to={item.to} onClick={close} variant="secondary" size="sm" className="mt-3">
            {t('whatsNew.try')}
            <Icon name="arrowRight" className="size-4" />
          </ButtonLink>
        </div>
      ) : (
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {items.map((entry, position) => (
            <li
              key={entry.id}
              style={{ animationDelay: `${120 + position * 70}ms` }}
              className="flex items-center gap-2 rounded-2xl bg-ash-100 px-3 py-2 text-sm font-normal text-night motion-safe:animate-pop"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold text-night">
                <Icon name="star" className="size-3.5" />
              </span>
              {entry.title}
            </li>
          ))}
        </ul>
      )}
    </Dialog>
  )
}
