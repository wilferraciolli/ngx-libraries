// Barrel: the package's whole public surface.

// Components
export { SurveyAnswerForm } from './lib/components/survey-answer-form/survey-answer-form';
export { SurveyQuestionEditor } from './lib/components/survey-question-editor/survey-question-editor';
export { SurveyQuestionInput } from './lib/components/survey-question-input/survey-question-input';
export { SurveyQuestionList } from './lib/components/survey-question-list/survey-question-list';
export { SurveyQuestionResult } from './lib/components/survey-question-result/survey-question-result';

// The words it shows
export {
  DEFAULT_SURVEYS_TEXT,
  NGX_SURVEYS_TEXT,
  injectSurveysText,
  type SurveysText,
  type SurveysTextResolver,
} from './lib/config/surveys-text.token';

// The JSON wiltech-labs-surveys sends and takes
export type {
  GivenAnswers,
  GroupResult,
  OptionResult,
  QuestionChange,
  QuestionDraft,
  QuestionKind,
  QuestionListChange,
  QuestionResult,
  ResponseRate,
  ResultPart,
  ResultPartKey,
  SurveyAnswer,
  SurveyComment,
  SurveyMode,
  SurveyQuestion,
  SurveyResults,
  SurveyStatus,
} from './lib/models/survey.models';

// Helpers
export {
  MAX_ANSWER_TEXT,
  MAX_OPTION_TEXT,
  MAX_OPTIONS,
  MAX_QUESTION_TEXT,
  MAX_QUESTIONS,
  answersFrom,
  choiceLines,
  formatAverage,
  missingQuestions,
  moveItem,
  questionDrafts,
  resultParts,
  scalePoints,
  signedScore,
} from './lib/utils/survey.utils';
