import type {
  GivenAnswers,
  QuestionDraft,
  QuestionResult,
  ResultPart,
  SurveyAnswer,
  SurveyQuestion,
} from '../models/survey.models';

// The limits `wiltech-labs-surveys` checks, so a form stops before the API refuses.
export const MAX_QUESTIONS: number = 40;
export const MAX_QUESTION_TEXT: number = 300;
export const MAX_OPTIONS: number = 12;
export const MAX_OPTION_TEXT: number = 120;
export const MAX_ANSWER_TEXT: number = 2000;

/** The numbers a scale (1 to 5) or an NPS (0 to 10) is answered with. */
export function scalePoints(kind: 'SCALE' | 'NPS'): number[] {
  return kind === 'SCALE' ? [1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
}

/**
 * A shown question's answers from the least favourable to the most: disagree, neither, agree for a
 * scale; detractors, passives, promoters for an NPS. Nothing for a choice or words.
 */
export function resultParts(result: QuestionResult): ResultPart[] {
  if (!result.shown) {
    return [];
  }
  if (result.kind === 'SCALE') {
    return [
      { key: 'unfavourable', percent: result.unfavourable ?? 0 },
      { key: 'neutral', percent: result.neutral ?? 0 },
      { key: 'favourable', percent: result.favourable ?? 0 },
    ];
  }
  if (result.kind === 'NPS') {
    return [
      { key: 'detractors', percent: result.detractors ?? 0 },
      { key: 'passives', percent: result.passives ?? 0 },
      { key: 'promoters', percent: result.promoters ?? 0 },
    ];
  }
  return [];
}

function numbers(locale: string, options: Intl.NumberFormatOptions): Intl.NumberFormat {
  try {
    return new Intl.NumberFormat(locale, options);
  } catch {
    return new Intl.NumberFormat('en-GB', options);
  }
}

/** An NPS as it reads: "+28", "−12" (a minus sign, not a hyphen), "0". */
export function signedScore(score: number, locale: string): string {
  const written: string = numbers(locale, { maximumFractionDigits: 0 }).format(Math.abs(score));
  return score > 0 ? `+${written}` : score < 0 ? `\u2212${written}` : written;
}

/** An average to one decimal place: "3.9", or "3,9" in Greek. */
export function formatAverage(value: number, locale: string): string {
  return numbers(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);
}

/** The questions as a changed draft sends them, in order. */
export function questionDrafts(questions: readonly SurveyQuestion[]): QuestionDraft[] {
  return questions.map((question: SurveyQuestion): QuestionDraft => ({
    kind: question.kind,
    text: question.text,
    options: question.kind === 'CHOICE' ? question.options : null,
    required: question.required,
  }));
}

/** The list with one item moved up (-1) or down (+1); unchanged at either end. */
export function moveItem<T>(list: readonly T[], index: number, step: -1 | 1): T[] {
  const target: number = index + step;
  const result: T[] = [...list];
  if (index < 0 || index >= list.length || target < 0 || target >= list.length) {
    return result;
  }
  [result[index], result[target]] = [result[target], result[index]];
  return result;
}

function isGiven(value: number | string | undefined): boolean {
  return value !== undefined && `${value}`.trim() !== '';
}

/** The required questions not yet answered, by id. */
export function missingQuestions(
  questions: readonly SurveyQuestion[],
  given: GivenAnswers,
): Set<string> {
  return new Set(
    questions
      .filter(
        (question: SurveyQuestion): boolean => question.required && !isGiven(given[question.id]),
      )
      .map((question: SurveyQuestion): string => question.id),
  );
}

/** What the answer form sends: the questions answered, in order, words trimmed. */
export function answersFrom(
  questions: readonly SurveyQuestion[],
  given: GivenAnswers,
): SurveyAnswer[] {
  return questions
    .filter((question: SurveyQuestion): boolean => isGiven(given[question.id]))
    .map((question: SurveyQuestion): SurveyAnswer =>
      question.kind === 'TEXT'
        ? { question_id: question.id, value: null, text: `${given[question.id]}`.trim() }
        : { question_id: question.id, value: Number(given[question.id]), text: null },
    );
}

/** A choice's options as typed, one per line: blank lines and repeats (ignoring case) dropped. */
export function choiceLines(typed: string): string[] {
  const seen: Set<string> = new Set<string>();
  return typed
    .split('\n')
    .map((line: string): string => line.trim())
    .filter((line: string): boolean => {
      const key: string = line.toLocaleLowerCase();
      if (!line || seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
}
