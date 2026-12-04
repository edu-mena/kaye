/// <reference types="node" />
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { CAREER_SUMMARIES } from '../demo/careers'
import {
  type BankGroup,
  type BankIndex,
  buildBankFiles,
  LEVELS,
  tagMatches,
} from '../../domain/interviewBank'
import { loadCareerBank } from './bank'

// The bank as written in docs/entrevistas and as the app loads it: the same, complete, and with
// at least 15 questions for each level of every career. The docs live outside the app, so they
// are read from disk (Vite does not serve them).

// From this file, so the test runs whatever folder vitest starts in.
const docs = join(import.meta.dirname, '../../../../../docs/entrevistas')
const json = import.meta.glob<unknown>('./*.json', { import: 'default', eager: true })
const fileName = (path: string) => path.replace(/^.*\//, '').replace(/\.(md|json)$/, '')
const areas = Object.fromEntries(
  readdirSync(docs)
    .filter((name) => name.endsWith('.md') && name !== 'README.md')
    .map((name) => [fileName(name), readFileSync(join(docs, name), 'utf8')]),
)
const built = buildBankFiles(areas, readFileSync(join(docs, 'README.md'), 'utf8'))
const index = built.index as BankIndex
const groups = Object.entries(built)
  .filter(([name]) => name !== 'index')
  .flatMap(([, file]) => Object.values(file as Record<string, BankGroup>))
const names = new Map(CAREER_SUMMARIES.map((career) => [career.slug, career.name]))

describe('interview bank', () => {
  it('matches docs/entrevistas (run npm run interviews:build after editing them)', () => {
    const loaded = Object.fromEntries(
      Object.entries(json).map(([path, content]) => [fileName(path), content]),
    )
    expect(Object.keys(areas).length).toBeGreaterThan(10)
    expect(loaded).toEqual(built)
  })

  it('puts every career of the catalogue in exactly one group, and only them', () => {
    expect(Object.keys(index.careers).toSorted()).toEqual([...names.keys()].toSorted())
  })

  it('has at least 15 questions for each level of every career', () => {
    const short = groups.flatMap((group) =>
      group.careers.flatMap((slug) => {
        const forCareer = (tag?: string) => !tag || tagMatches(tag, slug, names.get(slug) ?? '')
        const common = group.common.filter((item) => forCareer(item.tag)).length
        return LEVELS.flatMap((level) => {
          const total = common + group.levels[level].filter((item) => forCareer(item.tag)).length
          return total < 15 ? [`${group.id} ${slug} ${level}: ${total}`] : []
        })
      }),
    )
    expect(short).toEqual([])
  })

  it('gives every tagged question to at least one career of its group', () => {
    const orphans = groups.flatMap((group) =>
      [...group.common, ...LEVELS.flatMap((level) => group.levels[level]), ...group.extras]
        .filter((item) => item.tag)
        .filter(
          (item) => !group.careers.some((slug) => tagMatches(item.tag ?? '', slug, names.get(slug) ?? '')),
        )
        .map((item) => `${item.id} (${item.tag})`),
    )
    expect(orphans).toEqual([])
  })

  it('loads the group of a career with its titles, and nothing for an unknown one', async () => {
    const bank = await loadCareerBank('engenheiro-devops')
    expect(bank?.group.id).toBe('TEC-08')
    expect(bank?.titles.junior).toBe('Técnico DevOps Júnior')
    expect(bank?.group.levels.senior.length).toBeGreaterThanOrEqual(10)
    await expect(loadCareerBank('nao-existe')).resolves.toBeNull()
  })
})
