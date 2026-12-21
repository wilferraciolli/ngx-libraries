import { computed, inject, InjectionToken, type Signal } from '@angular/core';

import type { ResultPartKey } from '../models/survey.models';

/** Every word this package shows. Questions, options and comments are the app's data, never these. */
export interface SurveysText {
  /** The locale numbers are written in: "3.9" or "3,9", "+28". A BCP 47 tag. */
  locale: string;

  // Answering
  optional: string;
  /** The five points of an agree-or-disagree scale, 1 to 5. */
  scale: readonly [string, string, string, string, string];
  /** Under the eleven numbers of an NPS question. */
  npsEnds: string;
  missing: string;
  missingCount: (count: number) => string;
  send: string;

  // Results
  answered: (count: number) => string;
  hidden: (minimum: number) => string;
  parts: Readonly<Record<ResultPartKey, string>>;
  /** One part as it reads: "Agree 71%". */
  part: (label: string, percent: number) => string;
  /** `average` already written in `locale`. */
  average: (average: string) => string;
  /** `score` already signed and written in `locale`: "+28". */
  score: (score: string) => string;
  option: (label: string, count: number, percent: number) => string;
  noComments: string;

  // Writing a draft's questions
  kind: string;
  question: string;
  choices: string;
  choicesHint: string;
  mustAnswer: string;
  saveQuestion: string;
  cancel: string;
  choicesCount: string;
  choicesLength: string;
  noQuestions: string;
  addQuestion: string;
  moveUp: (number: number) => string;
  moveDown: (number: number) => string;
  editQuestion: (number: number) => string;
  removeQuestion: (number: number) => string;
}

export const DEFAULT_SURVEYS_TEXT: SurveysText = {
  locale: 'en-GB',
  optional: 'Optional',
  scale: ['Strongly disagree', 'Disagree', 'Neither', 'Agree', 'Strongly agree'],
  npsEnds: '0 means not at all likely, 10 extremely likely',
  missing: 'Answer this question',
  missingCount: (count: number): string => `Questions still to answer: ${count}`,
  send: 'Send my answers',
  answered: (count: number): string => `${count} answered`,
  hidden: (minimum: number): string =>
    `Fewer than ${minimum} answered this question, so it is hidden.`,
  parts: {
    unfavourable: 'Disagree',
    neutral: 'Neither',
    favourable: 'Agree',
    detractors: 'Detractors',
    passives: 'Passives',
    promoters: 'Promoters',
  },
  part: (label: string, percent: number): string => `${label} ${percent}%`,
  average: (average: string): string => `Average ${average} of 5`,
  score: (score: string): string => `NPS ${score}`,
  option: (label: string, count: number, percent: number): string =>
    `${label}: ${count} (${percent}%)`,
  noComments: 'Nobody wrote anything.',
  kind: 'Kind of question',
  question: 'Question',
  choices: 'Choices',
  choicesHint: 'One per line',
  mustAnswer: 'People must answer it',
  saveQuestion: 'Save the question',
  cancel: 'Cancel',
  choicesCount: 'Give between 2 and 12 choices, one per line.',
  choicesLength: 'Keep each choice to 120 characters.',
  noQuestions: 'No questions yet. Add one before you open it.',
  addQuestion: 'Add a question',
  moveUp: (number: number): string => `Move question ${number} up`,
  moveDown: (number: number): string => `Move question ${number} down`,
  editQuestion: (number: number): string => `Edit question ${number}`,
  removeQuestion: (number: number): string => `Remove question ${number}`,
};

/** A plain function the app supplies, read fresh on every read: any words it leaves out stay English. */
export type SurveysTextResolver = () => Partial<SurveysText>;

/**
 * The words this package shows, in English unless the app says otherwise. Wired to `ngx-translations`:
 *
 * ```ts
 * { provide: NGX_SURVEYS_TEXT, useFactory: () => {
 *     const translations = inject(TranslationsService);
 *     return () => ({ locale: translations.locale(), send: translations.t('surveys.send'), ... });
 * } }
 * ```
 *
 * A function rather than a dependency on `ngx-translations`, so the package builds and publishes on its
 * own (root `CLAUDE.md`, "Inter-package deps"), as `ngx-graphs`' `NGX_GRAPHS_TEXT`. Read inside a
 * `computed()`, so a resolver that reads a signal follows a change of language.
 */
export const NGX_SURVEYS_TEXT: InjectionToken<SurveysTextResolver> =
  new InjectionToken<SurveysTextResolver>('NGX_SURVEYS_TEXT', {
    factory: (): SurveysTextResolver => (): Partial<SurveysText> => ({}),
  });

/** The words in use, the app's over the English. Call in an injection context. */
export function injectSurveysText(): Signal<SurveysText> {
  const resolve: SurveysTextResolver = inject(NGX_SURVEYS_TEXT);
  return computed((): SurveysText => ({ ...DEFAULT_SURVEYS_TEXT, ...resolve() }));
}
