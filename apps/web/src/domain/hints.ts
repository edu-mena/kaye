// Hints in three levels (ADR 0033): a clue, the method, then the full solution. Each one costs part of the
// question's points, so asking is always allowed and never free. Training points stay personal: the ranking
// only counts what the server corrects.

export const HINT_LEVELS = ['clue', 'method', 'solution'] as const

/** What a right answer is worth with no hints. */
const QUESTION_POINTS = 4

/** The share of the points kept after 0, 1, 2 or 3 hints: −25%, −50%, nothing. */
const KEPT = [1, 0.75, 0.5, 0] as const

/** The points of one answer: nothing when wrong, less for each hint seen. */
export function questionPoints(correct: boolean, hintsUsed: number): number {
  if (!correct) return 0
  return Math.round(QUESTION_POINTS * KEPT[Math.min(Math.max(hintsUsed, 0), KEPT.length - 1)])
}

/** What the next hint costs, as a share of the question's points (for the button's label). */
export const hintCost = (hintsUsed: number) => 1 - KEPT[Math.min(hintsUsed + 1, KEPT.length - 1)]
