import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  type InputSignal,
  type OutputEmitterRef,
  type Signal,
} from '@angular/core';

import { injectSurveysText, type SurveysText } from '../../config/surveys-text.token';
import type { SurveyQuestion } from '../../models/survey.models';
import { MAX_ANSWER_TEXT, scalePoints } from '../../utils/survey.utils';

/**
 * One question to answer, on a phone first: a scale as five labelled choices, an NPS as eleven numbers
 * (two rows on a phone), a choice as a list, their own words in a box. Native radio buttons, so the
 * arrow keys move between the choices. Says so when it must be answered and isn't.
 */
@Component({
  selector: 'ngx-survey-question-input',
  templateUrl: './survey-question-input.html',
  styleUrl: './survey-question-input.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyQuestionInput {
  readonly question: InputSignal<SurveyQuestion> = input.required<SurveyQuestion>();
  /** Its place in the survey, from 1. */
  readonly number: InputSignal<number> = input.required<number>();
  /** The language the survey is written in, for the `lang` of its words. */
  readonly language: InputSignal<string | null> = input<string | null>(null);
  /** What they gave so far: a number, or their words. */
  readonly value: InputSignal<number | string | undefined> = input<number | string | undefined>();
  /** Required, unanswered, and they tried to send. */
  readonly missing: InputSignal<boolean> = input<boolean>(false);
  readonly answered: OutputEmitterRef<number | string> = output<number | string>();

  protected readonly text: Signal<SurveysText> = injectSurveysText();
  protected readonly maxText: number = MAX_ANSWER_TEXT;
  protected readonly scale: number[] = scalePoints('SCALE');
  protected readonly nps: number[] = scalePoints('NPS');

  protected write(event: Event): void {
    this.answered.emit((event.target as HTMLTextAreaElement).value);
  }
}
