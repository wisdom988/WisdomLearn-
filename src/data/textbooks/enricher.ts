import type {
  ExtraSubjectTopic,
  LessonTopic,
} from '../../types';

export function enrichExtraTopic(topic: ExtraSubjectTopic): ExtraSubjectTopic {
  return {
    ...topic,
    formulas: topic.formulas ?? [],
  };
}

export function enrichCoreTopic(topic: LessonTopic): LessonTopic {
  return {
    ...topic,
    formulas: topic.formulas ?? [],
  };
}
