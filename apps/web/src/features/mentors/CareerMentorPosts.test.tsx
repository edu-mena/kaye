import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { PublishedPost } from '../../data/mentor'
import { listMentorPosts } from '../../data/source'
import { renderWithApp } from '../../test/render'
import { CareerMentorPosts } from './CareerMentorPosts'

const mocks = vi.hoisted(() => ({ posts: [] as PublishedPost[], asked: [] as string[] }))

vi.mock('../../data/source', async (original) => ({
  ...(await original<typeof import('../../data/source')>()),
  listMentorPosts: (career: string) => {
    mocks.asked.push(career)
    return Promise.resolve(mocks.posts)
  },
}))

const post = (id: number, title: string): PublishedPost => ({
  id,
  career: 'enfermeiro',
  title,
  body: 'Que o primeiro estágio conta mais do que a nota final.',
  mentor: { id: 'ana-costa', name: 'Ana Costa', role: 'Enfermeira' },
  publishedAt: '2026-12-02T10:00:00Z',
})

beforeEach(() => {
  mocks.posts = []
  mocks.asked = []
})

describe('CareerMentorPosts', () => {
  it('shows the published posts of the career with who wrote them, four at most', async () => {
    mocks.posts = [1, 2, 3, 4, 5].map((id) => post(id, `Publicação ${id}`))
    renderWithApp(<CareerMentorPosts careerSlug="enfermeiro" />)
    expect(await screen.findByRole('heading', { name: 'Dos mentores' })).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(4)
    expect(screen.getAllByText('Ana Costa · Enfermeira')).toHaveLength(4)
    expect(screen.queryByText('Publicação 5')).not.toBeInTheDocument()
    expect(mocks.asked).toEqual(['enfermeiro'])
  })

  it('shows nothing when no mentor wrote for the career', async () => {
    const view = renderWithApp(<CareerMentorPosts careerSlug="enfermeiro" />)
    await vi.waitFor(() => expect(mocks.asked).toEqual(['enfermeiro']))
    expect(view.container.querySelector('section')).toBeNull()
  })
})

describe('listMentorPosts in the demo', () => {
  it('has none: only the server has the mentors’ posts', async () => {
    const { listMentorPosts: real } =
      await vi.importActual<typeof import('../../data/source')>('../../data/source')
    await expect(real('enfermeiro')).resolves.toEqual([])
    expect(listMentorPosts).not.toBe(real)
  })
})
