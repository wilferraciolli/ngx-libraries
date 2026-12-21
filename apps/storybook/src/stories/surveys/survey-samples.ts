import type { FieldOption } from '@wiltech-labs/ngx-forms';
import type { QuestionResult, SurveyQuestion } from '@wiltech-labs/ngx-surveys';

// A guest survey after a stay: one of each kind, to show that a survey can be about anything.

export const stayQuestions: SurveyQuestion[] = [
  {
    id: 'q1',
    position: 1,
    kind: 'SCALE',
    text: 'The room was clean when I arrived.',
    options: [],
    required: true,
  },
  {
    id: 'q2',
    position: 2,
    kind: 'NPS',
    text: 'How likely are you to recommend us to a friend?',
    options: [],
    required: true,
  },
  {
    id: 'q3',
    position: 3,
    kind: 'CHOICE',
    text: 'How did you book?',
    options: ['Our website', 'A booking site', 'A travel agent', 'By phone'],
    required: true,
  },
  {
    id: 'q4',
    position: 4,
    kind: 'TEXT',
    text: 'What one thing would have made your stay better?',
    options: [],
    required: false,
  },
];

/** The kinds as an API's metadata lists them, with the app's labels. */
export const kinds: FieldOption[] = [
  { value: 'SCALE', label: 'Agree or disagree (1 to 5)' },
  { value: 'NPS', label: 'Would recommend (0 to 10)' },
  { value: 'CHOICE', label: 'One of several answers' },
  { value: 'TEXT', label: 'Their own words' },
];

const base: Omit<QuestionResult, 'question_id' | 'kind' | 'text' | 'answered' | 'shown'> = {
  average: null,
  favourable: null,
  neutral: null,
  unfavourable: null,
  distribution: [],
  score: null,
  promoters: null,
  passives: null,
  detractors: null,
  options: [],
  comments: [],
};

export const scaleResult: QuestionResult = {
  ...base,
  question_id: 'q1',
  kind: 'SCALE',
  text: 'The room was clean when I arrived.',
  answered: 42,
  shown: true,
  average: 3.9,
  favourable: 71,
  neutral: 14,
  unfavourable: 15,
  distribution: [2, 4, 6, 18, 12],
};

export const npsResult: QuestionResult = {
  ...base,
  question_id: 'q2',
  kind: 'NPS',
  text: 'How likely are you to recommend us to a friend?',
  answered: 40,
  shown: true,
  score: 28,
  promoters: 48,
  passives: 32,
  detractors: 20,
  distribution: [0, 1, 0, 1, 2, 1, 3, 6, 7, 9, 10],
};

export const choiceResult: QuestionResult = {
  ...base,
  question_id: 'q3',
  kind: 'CHOICE',
  text: 'How did you book?',
  answered: 41,
  shown: true,
  options: [
    { label: 'Our website', count: 17, percent: 41 },
    { label: 'A booking site', count: 15, percent: 37 },
    { label: 'A travel agent', count: 6, percent: 15 },
    { label: 'By phone', count: 3, percent: 7 },
  ],
};

export const commentsResult: QuestionResult = {
  ...base,
  question_id: 'q4',
  kind: 'TEXT',
  text: 'What one thing would have made your stay better?',
  answered: 3,
  shown: true,
  comments: [
    { text: 'A later breakfast at the weekend.' },
    { text: 'Quieter air conditioning.' },
    { text: 'More towels by the pool.' },
  ],
};

export const namedCommentsResult: QuestionResult = {
  ...commentsResult,
  comments: [
    { text: 'A later breakfast at the weekend.', name: 'Ana Georgiou' },
    { text: 'More towels by the pool.', name: 'Nikos Ioannou' },
  ],
};

export const hiddenResult: QuestionResult = {
  ...base,
  question_id: 'q1',
  kind: 'SCALE',
  text: 'The room was clean when I arrived.',
  answered: 3,
  shown: false,
};
