import { useTranslation } from 'react-i18next'
import { Icon } from '../../components/icons'
import { Card } from '../../components/ui/Card'
import { useMentorPosts } from '../../data/queries'

/**
 * On the career page: what the mentors of the career wrote and the team published (ADR 0030), newest first. Nothing
 * when there is none (and never in the demo, which has no server).
 */
export function CareerMentorPosts({ careerSlug }: { careerSlug: string }) {
  const { t } = useTranslation()
  const { data: posts = [] } = useMentorPosts(careerSlug)
  if (posts.length === 0) return null

  return (
    <section aria-labelledby="career-mentor-posts" className="mt-6">
      <h3 id="career-mentor-posts" className="flex items-center gap-2 text-base font-semibold text-night">
        <Icon name="users" className="size-5" />
        {t('mentorPost.fromMentors')}
      </h3>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {posts.slice(0, 4).map((post) => (
          <li key={post.id}>
            <Card as="article" className="flex h-full flex-col gap-2">
              <h4 className="text-sm font-semibold text-night">{post.title}</h4>
              <p className="text-sm leading-relaxed font-light whitespace-pre-wrap text-copy">{post.body}</p>
              <p className="mt-auto text-xs font-light text-muted">
                {[post.mentor.name, post.mentor.role, post.mentor.company].filter(Boolean).join(' · ')}
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  )
}
