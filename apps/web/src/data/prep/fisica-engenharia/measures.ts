// Small numeric helpers shared by the physics topics: angles in degrees and answers to the tenth.

export const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180)
export const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180)

/** To the tenth, as the answers "arredonda às décimas" are asked. */
export const tenth = (value: number) => Math.round(value * 10) / 10

/** Perpendicular sides with a whole hypotenuse. */
export const TRIPLES = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
] as const
