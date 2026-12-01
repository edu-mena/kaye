import { describe, expect, it } from 'vitest'
import { contactProblems } from './waitlist'

describe('contactProblems', () => {
  it('accepts an email, a WhatsApp number, or both', () => {
    expect(contactProblems('ana@example.com', '')).toEqual({})
    expect(contactProblems('', '+244 927 450 909')).toEqual({})
    expect(contactProblems('ana@example.com', '927450909')).toEqual({})
  })

  it('asks for at least one contact', () => {
    expect(contactProblems('  ', ' ')).toEqual({ missing: true })
  })

  it('flags an email that does not look right and a number that does not', () => {
    expect(contactProblems('ana@nowhere', '')).toEqual({ email: true })
    expect(contactProblems('', '12ab')).toEqual({ whatsapp: true })
  })

  it('refuses an accent before the @, which the hosting SMTP cannot send to, but not a plain address', () => {
    expect(contactProblems('joão@example.com', '')).toEqual({ email: true })
    expect(contactProblems('ana@exemplo.pt', '')).toEqual({})
  })
})
