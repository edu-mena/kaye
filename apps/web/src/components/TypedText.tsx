import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

type TypedTextProps = {
  text: string
  /** From useTypewriter: what is written so far and whether it finished. */
  shown: string
  done: boolean
  onSkip: () => void
  className?: string
}

/**
 * A text being typed. A screen reader gets the whole text at once; the letters appearing are only
 * for the eyes. "Mostrar tudo" writes the rest at once. When the button goes away with focus on
 * it (pressed, or the typing ended), the focus moves to the text, not back to the top of the page.
 */
export function TypedText({ text, shown, done, onSkip, className = '' }: TypedTextProps) {
  const { t } = useTranslation()
  const paragraph = useRef<HTMLParagraphElement>(null)
  const [buttonFocused, setButtonFocused] = useState(false)

  useEffect(() => {
    if (done && buttonFocused) paragraph.current?.focus()
  }, [done, buttonFocused])

  return (
    <div>
      <p ref={paragraph} tabIndex={-1} className={`outline-none ${className}`}>
        {done ? (
          text
        ) : (
          <>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
              {shown}
              <span className="ml-0.5 inline-block h-[1em] w-0.5 animate-pulse bg-current align-middle" />
            </span>
          </>
        )}
      </p>
      {!done && (
        <button
          type="button"
          onClick={onSkip}
          onFocus={() => setButtonFocused(true)}
          onBlur={() => setButtonFocused(false)}
          className="mt-1 text-xs font-semibold text-blue underline-offset-2 hover:underline"
        >
          {t('interviews.showAll')}
        </button>
      )}
    </div>
  )
}
