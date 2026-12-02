import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SelectField, TextAreaField, TextField } from '../../components/ui/Field'
import { Panel } from '../../components/ui/Panel'
import { listMyPosts, sendMentorPost } from '../../data/mentor'
import { MentorWorkList } from './MentorWorkList'
import { useCareerName } from './useCareerName'
import { WorkFormFooter } from './WorkFormFooter'

/** What the server takes (MentorPostController). */
const TITLE = { min: 5, max: 100 }
const BODY = { min: 50, max: 1500 }

/**
 * The mentor's posts (ADR 0030): the ones sent, with what the team answered, and the form to write one about one of
 * their professions. A post goes public only when the team publishes it.
 */
export function MentorPosts({ careers }: { careers: string[] }) {
  const [writing, setWriting] = useState(false)
  const posts = useQuery({ queryKey: ['mentor', 'posts'], queryFn: listMyPosts })
  const nameOf = useCareerName()

  return writing ? (
    <PostForm
      careers={careers.map((slug) => ({ value: slug, label: nameOf(slug) }))}
      onDone={() => setWriting(false)}
    />
  ) : (
    <MentorWorkList
      items={posts.data}
      failed={posts.isError}
      careerName={nameOf}
      prefix="mentorPost"
      onWrite={() => setWriting(true)}
    />
  )
}

function PostForm({ careers, onDone }: { careers: { value: string; label: string }[]; onDone: () => void }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [career, setCareer] = useState(careers.length === 1 ? (careers[0]?.value ?? '') : '')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [tried, setTried] = useState(false)
  const titleOk = title.trim().length >= TITLE.min
  const bodyOk = body.trim().length >= BODY.min
  const send = useMutation({
    mutationFn: () => sendMentorPost({ career, title: title.trim(), body: body.trim() }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['mentor', 'posts'] })
      onDone()
    },
  })

  return (
    <Panel id="post-write" icon="message" title={t('mentorPost.write')} className="mt-6">
      <form
        noValidate
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          setTried(true)
          if (career && titleOk && bodyOk) send.mutate()
        }}
      >
        <SelectField
          label={t('mentorSim.career')}
          placeholder={t('mentorSim.pickCareer')}
          options={careers}
          value={career}
          error={tried && !career ? t('mentorSim.required') : null}
          onChange={(event) => setCareer(event.target.value)}
        />
        <TextField
          label={t('mentorSim.title')}
          hint={t('mentorPost.titleHint')}
          value={title}
          maxLength={TITLE.max}
          error={tried && !titleOk ? t('mentorSim.tooShort', { min: TITLE.min }) : null}
          onChange={(event) => setTitle(event.target.value)}
        />
        <TextAreaField
          label={t('mentorPost.body')}
          value={body}
          rows={8}
          maxLength={BODY.max}
          error={tried && !bodyOk ? t('mentorSim.tooShort', { min: BODY.min }) : null}
          onChange={(event) => setBody(event.target.value)}
        />
        <WorkFormFooter
          rules={t('mentorPost.rules')}
          error={send.error}
          tooMany={t('mentorPost.tooMany')}
          pending={send.isPending}
          onCancel={onDone}
        />
      </form>
    </Panel>
  )
}
