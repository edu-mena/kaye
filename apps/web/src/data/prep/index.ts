import type { TopicMeta } from '../kursos/topicCourse'
import type { UnitContent } from '../kursos/types'
import { PHYSICS_ENGINEERING } from './fisica-engenharia'
import { MATH_ENGINEERING } from './matematica-engenharia'
import type { PrepModule, Subject, TrackId } from './types'

// The Preparação catalogue (ADR 0033). A track shows only when one of its subjects has a written topic, and a module
// only with its written topics: nothing waits in a row as "em breve".

const TRACKS: TrackId[] = ['engenharia', 'direito', 'economia-gestao', 'trabalho']

const SUBJECTS: Subject[] = [MATH_ENGINEERING, PHYSICS_ENGINEERING]

const fileOf = (subject: Subject, topic: string) => subject.files[`./${topic}.ts`]

/** The modules with at least one written topic, each with only those topics. */
export function visibleModules(subject: Subject): PrepModule[] {
  return subject.modules
    .map((module) => ({ ...module, topics: module.topics.filter((topic) => fileOf(subject, topic.id)) }))
    .filter((module) => module.topics.length > 0)
}

/** The written topics of a subject, in order. */
export const writtenTopics = (subject: Subject): TopicMeta[] =>
  visibleModules(subject).flatMap((module) => module.topics)

/** The tracks that have content, with their subjects that have content. */
export function tracksWithContent(subjects: Subject[] = SUBJECTS): { track: TrackId; subjects: Subject[] }[] {
  return TRACKS.map((track) => ({
    track,
    subjects: subjects.filter((subject) => subject.track === track && writtenTopics(subject).length > 0),
  })).filter((entry) => entry.subjects.length > 0)
}

export const findSubject = (id: string | undefined) => SUBJECTS.find((subject) => subject.id === id)

/** Downloads a written topic; rejects when it is not written. */
export function loadTopic(subject: Subject, topic: string): Promise<UnitContent> {
  const file = fileOf(subject, topic)
  return file ? file().then((module) => module.default) : Promise.reject(new Error(`No topic ${topic}`))
}
