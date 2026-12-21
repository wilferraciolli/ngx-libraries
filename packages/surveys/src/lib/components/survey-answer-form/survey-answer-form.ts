import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  linkedSignal,
  output,
  type InputSignal,
  type OutputEmitterRef,
  type Signal,
  type WritableSignal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

import { injectSurveysText, type SurveysText } from '../../config/surveys-text.token';
import type { GivenAnswers, SurveyAnswer, SurveyQuestion } from '../../models/survey.models';
import { answersFrom, missingQuestions } from '../../utils/survey.utils';
import { SurveyQuestionInput } from '../survey-question-input/survey-question-input';

/**
 * A survey's questions to answer, in order, and the button that sends them. The required ones are
 * checked first: each one left out says so, and the first gets the focus. Emits the answers given
 * (`SurveyAnswer[]`, what `wiltech-labs-surveys`' `ResponseRequest.answers` takes); the app sends them,
 * says what went wrong through `problem`, and shows its own thanks.
 */
@Component({
  selector: 'ngx-survey-answer-form',
  imports: [MatButtonModule, SurveyQuestionInput],
  templateUrl: './survey-answer-form.html',
  styleUrl: './survey-answer-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyAnswerForm {
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  readonly questions: InputSignal<SurveyQuestion[]> = input.required<SurveyQuestion[]>();
  /** The language the survey is written in, for the `lang` of its words. */
  readonly language: InputSignal<string | null> = input<string | null>(null);
  /** Sending: the button waits. */
  readonly saving: InputSignal<boolean> = input<boolean>(false);
  /** The app's words when sending failed. */
  readonly problem: InputSignal<string | null> = input<string | null>(null);
  readonly submitted: OutputEmitterRef<SurveyAnswer[]> = output<SurveyAnswer[]>();

  protected readonly text: Signal<SurveysText> = injectSurveysText();

  /** The questions asked, by id: answers start again only when these change. */
  private readonly asked: Signal<string> = computed((): string =>
    this.questions()
      .map((question: SurveyQuestion): string => question.id)
      .join(' '),
  );

  protected readonly given: WritableSignal<GivenAnswers> = linkedSignal<string, GivenAnswers>({
    source: this.asked,
    computation: (): GivenAnswers => ({}),
  });
  /** Tried to send with a required question unanswered: each such question says so. */
  protected readonly tried: WritableSignal<boolean> = linkedSignal<string, boolean>({
    source: this.asked,
    computation: (): boolean => false,
  });
  protected readonly missing: Signal<Set<string>> = computed((): Set<string> =>
    missingQuestions(this.questions(), this.given()),
  );

  protected give(question: SurveyQuestion, value: number | string): void {
    this.given.update((given: GivenAnswers): GivenAnswers => ({ ...given, [question.id]: value }));
  }

  protected send(): void {
    this.tried.set(true);
    const missing: Set<string> = this.missing();
    if (missing.size > 0) {
      const first: SurveyQuestion | undefined = this.questions().find(
        (question: SurveyQuestion): boolean => missing.has(question.id),
      );
      const id: string = `ngx-survey-question-${first?.id}`;
      this.host.nativeElement
        .querySelector<HTMLElement>(`[id="${id}"] input, [id="${id}"] textarea`)
        ?.focus();
      return;
    }
    this.submitted.emit(answersFrom(this.questions(), this.given()));
  }
}
