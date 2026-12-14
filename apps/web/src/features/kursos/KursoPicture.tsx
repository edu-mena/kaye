import { PhotoImg } from '../../components/PhotoImg'
import { EnglishScene } from '../../components/StudyScenes'
import type { Course } from '../../data/kursos/types'
import { shelfOf } from './catalogue'

/** A course's picture: its photo, or the drawn conversation for English. Fills its box. */
export function KursoPicture({ course, sizes }: { course: Course; sizes: string }) {
  const { photo } = shelfOf(course.id)
  return photo ? (
    <PhotoImg photo={{ ...photo, alt: '' }} sizes={sizes} className="size-full object-cover" />
  ) : (
    <EnglishScene />
  )
}
