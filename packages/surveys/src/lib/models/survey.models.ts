// The JSON `wiltech-labs-surveys` sends and takes (snake_case): field names are a contract between the two
// packages, so add fields freely but never rename one. Apps extend these with their own fields.

/**
 * `SCALE`: agree or disagree, 1 to 5. `NPS`: how likely to recommend, 0 to 10 (eNPS when asked of staff).
 * `CHOICE`: one of its options, answered with the option's place from 0. `TEXT`: their own words.
 */
export type QuestionKind = 'SCALE' | 'NPS' | 'CHOICE' | 'TEXT';

export type SurveyStatus = 'DRAFT' | 'OPEN' | 'CLOSED';

/** `ANONYMOUS`: no answer is kept with who gave it. `CONFIDENTIAL`: kept, for those the app allows. */
export type SurveyMode = 'ANONYMOUS' | 'CONFIDENTIAL';

/** A question as the API sends it; `position` counts from 1. */
export interface SurveyQuestion {
  id: string;
  position: number;
  kind: QuestionKind;
  text: string;
  options: string[];
  required: boolean;
}

/** A question as a draft's form sends it: no id yet, options only for a choice. */
export interface QuestionDraft {
  kind: QuestionKind;
  text: string;
  options: string[] | null;
  required: boolean;
}

/** One answer as the answer form sends it: a number (`SCALE`, `NPS`, `CHOICE`) or, for `TEXT`, words. */
export interface SurveyAnswer {
  question_id: string;
  value: number | null;
  text: string | null;
}

/** What someone has given so far, by question id: a number, or their words. */
export type GivenAnswers = Record<string, number | string>;

export interface OptionResult {
  label: string;
  count: number;
  percent: number;
}

export interface SurveyComment {
  text: string;
  /** A confidential survey's, for those the app lets see it. */
  name?: string | null;
}

/** One question's answers. `shown` false: too few answered it to show anything but that. */
export interface QuestionResult {
  question_id: string;
  kind: QuestionKind;
  text: string;
  answered: number;
  shown: boolean;
  average: number | null;
  favourable: number | null;
  neutral: number | null;
  unfavourable: number | null;
  distribution: number[];
  score: number | null;
  promoters: number | null;
  passives: number | null;
  detractors: number | null;
  options: OptionResult[];
  comments: SurveyComment[];
}

/** One group of a breakdown. Hidden: none of its numbers, not even how many answered. */
export interface GroupResult {
  key: string;
  label: string;
  shown: boolean;
  responses: number | null;
  /** Per cent of its agree-or-disagree answers that agreed. */
  favourable: number | null;
  /** -100 to 100. */
  nps: number | null;
  /** Each question's average, in order: agree-or-disagree ones that enough answered, else null. */
  averages: (number | null)[];
}

/** Of the people it went to, how many have answered: never who. */
export interface ResponseRate {
  invited: number;
  responded: number;
  percent: number;
}

/** A closed survey's results for the reader's scope. `shown` false: too few answered, nothing else. */
export interface SurveyResults {
  responses: number;
  shown: boolean;
  favourable: number | null;
  nps: number | null;
  questions: QuestionResult[];
  groups: GroupResult[];
}

/** The parts a scale or an NPS splits into, from the least favourable. */
export type ResultPartKey =
  'unfavourable' | 'neutral' | 'favourable' | 'detractors' | 'passives' | 'promoters';

export interface ResultPart {
  key: ResultPartKey;
  percent: number;
}

/** What changed in a draft's questions: the app saves them all, in order. */
export type QuestionChange = 'added' | 'saved' | 'moved' | 'removed';

export interface QuestionListChange {
  questions: QuestionDraft[];
  change: QuestionChange;
}
