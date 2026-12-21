import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  type InputSignal,
  type Signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

import { injectSurveysText, type SurveysText } from '../../config/surveys-text.token';
import type { OptionResult, QuestionResult, ResultPart } from '../../models/survey.models';
import { formatAverage, resultParts, signedScore } from '../../utils/survey.utils';

/**
 * One question's answers in a closed survey's results. A scale or an NPS is one thin bar split from the
 * least favourable answers to the most, its figures written beside it in the same order, each with its
 * swatch; a choice is a bar per option on one baseline; their own words are listed, with names only
 * where the API sent them. When too few answered, the API hides the numbers and this says so.
 */
@Component({
  selector: 'ngx-survey-question-result',
  imports: [MatIconModule, MatTooltipModule],
  templateUrl: './survey-question-result.html',
  styleUrl: './survey-question-result.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyQuestionResult {
  readonly result: InputSignal<QuestionResult> = input.required<QuestionResult>();
  /** Its place in the survey, from 1. */
  readonly number: InputSignal<number> = input.required<number>();
  /** The survey's smallest group with results, for the words of a hidden question. */
  readonly minimum: InputSignal<number> = input.required<number>();

  protected readonly text: Signal<SurveysText> = injectSurveysText();

  protected readonly parts: Signal<ResultPart[]> = computed((): ResultPart[] =>
    resultParts(this.result()),
  );

  /** "Disagree 14%, Neither 14%, Agree 71%": the bar's name for a screen reader. */
  protected readonly partsLabel: Signal<string> = computed((): string =>
    this.parts()
      .map((part: ResultPart): string => this.partText(part))
      .join(', '),
  );

  protected partText(part: ResultPart): string {
    const text: SurveysText = this.text();
    return text.part(text.parts[part.key], part.percent);
  }

  protected average(value: number): string {
    const text: SurveysText = this.text();
    return text.average(formatAverage(value, text.locale));
  }

  protected score(value: number): string {
    const text: SurveysText = this.text();
    return text.score(signedScore(value, text.locale));
  }

  protected optionText(option: OptionResult): string {
    return this.text().option(option.label, option.count, option.percent);
  }
}
