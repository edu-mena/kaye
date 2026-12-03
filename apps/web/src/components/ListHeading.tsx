import type { ComponentProps } from 'react'
import { InterestNotice } from './InterestNotice'

type ListHeadingProps = {
  /** The id the list's section is labelled by. */
  id: string
  title: string
  /** "42 instituições", already in the person's language. */
  count: string
  /** The person's interest filter and how many items it left out. */
  interest: ComponentProps<typeof InterestNotice>['filter']
  hidden: number
}

/** The top of a long list (institutions, companies, careers): what it is, how many, and the interest filter's note. */
export function ListHeading({ id, title, count, interest, hidden }: ListHeadingProps) {
  return (
    <div>
      <h2 id={id} className="text-xl font-extrabold text-night sm:text-2xl">
        {title}
      </h2>
      <output className="mt-1 block text-xs font-light text-muted">{count}</output>
      <div className="mt-1">
        <InterestNotice filter={interest} hidden={hidden} />
      </div>
    </div>
  )
}
