/** The Kayé guide's four expressions (ADR 0033). */
export const GUIDE_MOODS = ['neutral', 'thinking', 'happy', 'encouraging'] as const
export type GuideMood = (typeof GUIDE_MOODS)[number]
