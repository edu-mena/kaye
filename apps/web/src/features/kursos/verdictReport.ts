import { createContext } from 'react'
import type { Verdict } from '../../domain/exercises/types'

/** Who wants each verdict of an exercise card: the round of the Preparação counts the answers checked (ADR 0033). */
export const VerdictReport = createContext<((verdict: Verdict) => void) | null>(null)
