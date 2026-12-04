import { describeBank } from '../../kursos/bankSuite'
import { topicExam } from '../../kursos/topicCourse'
import { MATH_ENGINEERING } from '.'
import { TOPICS } from './modules'

describeBank('Matemática para Engenharia', MATH_ENGINEERING.files, TOPICS, () =>
  topicExam(MATH_ENGINEERING.files),
)
