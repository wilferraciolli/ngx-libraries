import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  output,
  type InputSignal,
  type OutputEmitterRef,
  type Signal,
  type WritableSignal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import type { FieldOption } from '@wiltech-labs/ngx-forms';

import { injectSurveysText, type SurveysText } from '../../config/surveys-text.token';
import type {
  QuestionChange,
  QuestionDraft,
  QuestionKind,
  QuestionListChange,
  SurveyQuestion,
} from '../../models/survey.models';
import { MAX_QUESTIONS, moveItem, questionDrafts } from '../../utils/survey.utils';
import { SurveyQuestionEditor } from '../survey-question-editor/survey-question-editor';

/** Which question is being written: one of them by its place, a new one, or none. */
type Editing = number | 'new' | null;

/**
 * A survey's questions, in order. While `editable` (a draft) they are added, changed, moved and removed:
 * each change emits every question at once (`QuestionListChange`), for the app to save, as
 * `wiltech-labs-surveys` takes a draft's questions. The open editor closes when `questions` changes
 * (the save landed), and stays open when it doesn't, so a failed save can be tried again.
 */
@Component({
  selector: 'ngx-survey-question-list',
  imports: [MatButtonModule, MatIconModule, MatTooltipModule, SurveyQuestionEditor],
  templateUrl: './survey-question-list.html',
  styleUrl: './survey-question-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyQuestionList {
  readonly questions: InputSignal<SurveyQuestion[]> = input.required<SurveyQuestion[]>();
  /** The kinds to offer, as the API lists them, with the app's labels; also each question's label. */
  readonly kinds: InputSignal<FieldOption[]> = input<FieldOption[]>([]);
  /** A draft: its questions can be changed. */
  readonly editable: InputSignal<boolean> = input<boolean>(false);
  /** Saving: the buttons wait. */
  readonly saving: InputSignal<boolean> = input<boolean>(false);
  readonly changed: OutputEmitterRef<QuestionListChange> = output<QuestionListChange>();

  protected readonly text: Signal<SurveysText> = injectSurveysText();

  protected readonly editing: WritableSignal<Editing> = linkedSignal<SurveyQuestion[], Editing>({
    source: this.questions,
    computation: (): Editing => null,
  });
  protected readonly drafts: Signal<QuestionDraft[]> = computed((): QuestionDraft[] =>
    questionDrafts(this.questions()),
  );
  protected readonly full: Signal<boolean> = computed(
    (): boolean => this.questions().length >= MAX_QUESTIONS,
  );

  protected kindLabel(kind: QuestionKind): string {
    return (
      this.kinds().find((option: FieldOption): boolean => option.value === kind)?.label ?? kind
    );
  }

  protected add(question: QuestionDraft): void {
    this.emit([...this.drafts(), question], 'added');
  }

  protected replace(index: number, question: QuestionDraft): void {
    const questions: QuestionDraft[] = [...this.drafts()];
    questions[index] = question;
    this.emit(questions, 'saved');
  }

  protected move(index: number, step: -1 | 1): void {
    this.emit(moveItem(this.drafts(), index, step), 'moved');
  }

  protected remove(index: number): void {
    this.emit(
      this.drafts().filter((_question: QuestionDraft, place: number): boolean => place !== index),
      'removed',
    );
  }

  private emit(questions: QuestionDraft[], change: QuestionChange): void {
    this.changed.emit({ questions, change });
  }
}
