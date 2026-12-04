import { defineMathTopic, type MathTopicSpec } from '../kit'
import { TOPICS } from './modules'

const SOURCE =
  'OpenStax, Prealgebra 2e, College Algebra 2e, Algebra and Trigonometry 2e e Precalculus 2e (CC BY 4.0) só como tema; pergunta escrita de raiz pelo Kayé, números gerados'

/** A topic of Matemática para Engenharia. */
export const topic = (spec: MathTopicSpec) => defineMathTopic(spec, TOPICS, SOURCE)
