import { defineMathTopic, type MathTopicSpec } from '../kit'
import { TOPICS } from './modules'

const SOURCE =
  'OpenStax, College Physics 2e (CC BY 4.0) só como tema; pergunta escrita de raiz pelo Kayé, números gerados'

/** A topic of Física para Engenharia: the same kit as the mathematics, with g = 10 m/s² unless it says otherwise. */
export const topic = (spec: MathTopicSpec) => defineMathTopic(spec, TOPICS, SOURCE)
