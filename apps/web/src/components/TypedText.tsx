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
 * for the eyes. "Mostrar tudo" writes the rest at once.
 */
export function TypedText({ text, shown, done, onSkip, className = '' }: TypedTextProps) {
  const { t } = useTranslation()
  if (done) return <p className={className}>{text}</p>
  return (
    <div>
      <p className={className}>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {shown}
          <span className="ml-0.5 inline-block h-[1em] w-0.5 animate-pulse bg-current align-middle" />
        </span>
      </p>
      <button
        type="button"
        onClick={onSkip}
        className="mt-1 text-xs font-semibold text-blue underline-offset-2 hover:underline"
      >
        {t('interviews.showAll')}
      </button>
    </div>
  )
}
