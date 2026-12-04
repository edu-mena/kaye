import { describeBank } from '../../kursos/bankSuite'
import { topicExam } from '../../kursos/topicCourse'
import { PHYSICS_ENGINEERING } from '.'
import { TOPICS } from './modules'

describeBank('Física para Engenharia', PHYSICS_ENGINEERING.files, TOPICS, () =>
  topicExam(PHYSICS_ENGINEERING.files),
)
