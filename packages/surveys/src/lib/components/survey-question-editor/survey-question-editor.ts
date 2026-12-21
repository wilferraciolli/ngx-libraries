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
import { form, type FieldTree } from '@angular/forms/signals';
import {
  DynamicForm,
  formConfig,
  toSchema,
  type BaseSchema,
  type FieldDef,
  type FieldOption,
  type SchemaConfig,
} from '@wiltech-labs/ngx-forms';

import { injectSurveysText, type SurveysText } from '../../config/surveys-text.token';
import type { QuestionDraft, QuestionKind } from '../../models/survey.models';
import {
  choiceLines,
  MAX_OPTION_TEXT,
  MAX_OPTIONS,
  MAX_QUESTION_TEXT,
} from '../../utils/survey.utils';

interface QuestionModel extends BaseSchema {
  schemaType: 'question';
  kind: string;
  text: string;
  options: string;
  required: boolean;
}

/**
 * One question of a draft: its kind (from `kinds`, the API's list with the app's labels), its text, a
 * choice's options one per line, and whether people must answer it. Emits the question as the API
 * takes it (`QuestionDraft`); a choice needs two to twelve options of up to 120 characters.
 */
@Component({
  selector: 'ngx-survey-question-editor',
  imports: [DynamicForm],
  template: `
    <ngx-dynamic-form
      [metaInfo]="fields()"
      [dynamicForm]="questionForm"
      [submitLabel]="text().saveQuestion"
      [clearLabel]="text().cancel"
      (onFormSubmit)="submit()"
      (onFormClear)="cancelled.emit()"
    />
    @if (problem(); as problem) {
      <p class="SurveyQuestionEditor-problem" role="alert">{{ problem }}</p>
    }
  `,
  styles: `
    :host {
      display: block;
    }

    .SurveyQuestionEditor-problem {
      margin: 8px 0 0;
      color: var(--mat-sys-error, #ba1a1a);
      font: var(--mat-sys-body-small, 400 0.75rem/1rem sans-serif);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurveyQuestionEditor {
  /** The question being changed; none for a new one. */
  readonly question: InputSignal<QuestionDraft | null> = input<QuestionDraft | null>(null);
  /** The kinds to offer, as the API lists them, with the app's labels. */
  readonly kinds: InputSignal<FieldOption[]> = input<FieldOption[]>([]);
  readonly saved: OutputEmitterRef<QuestionDraft> = output<QuestionDraft>();
  readonly cancelled: OutputEmitterRef<void> = output<void>();

  protected readonly text: Signal<SurveysText> = injectSurveysText();

  // Labels come from `text` in `fields()`, so they follow a change of language.
  private readonly config: SchemaConfig<QuestionModel> = formConfig<QuestionModel>('question')
    .select('kind', 'kind', [], { required: true })
    .textarea('text', 'question', { required: true, maxLength: MAX_QUESTION_TEXT })
    .textarea('options', 'choices')
    .checkbox('required', 'mustAnswer')
    .build({ kind: 'SCALE', text: '', options: '', required: true });

  protected readonly model: WritableSignal<QuestionModel> = linkedSignal<QuestionModel>(
    (): QuestionModel => {
      const question: QuestionDraft | null = this.question();
      return question
        ? {
            ...this.config.initialValue,
            kind: question.kind,
            text: question.text,
            options: (question.options ?? []).join('\n'),
            required: question.required,
          }
        : { ...this.config.initialValue };
    },
  );
  protected readonly questionForm: FieldTree<QuestionModel> = form(
    this.model,
    toSchema<QuestionModel>(this.config.fields),
  );

  /** What stops a choice from being saved; shown once they try, gone when they change something. */
  protected readonly problem: WritableSignal<string | null> = linkedSignal<string | null>(
    (): string | null => {
      this.model();
      return null;
    },
  );

  protected readonly fields: Signal<FieldDef[]> = computed((): FieldDef[] => {
    const text: SurveysText = this.text();
    const choice: boolean = this.model().kind === 'CHOICE';
    return this.config.fields.map((field: FieldDef): FieldDef => {
      switch (field.name) {
        case 'kind':
          return { ...field, label: text.kind, options: this.kinds() };
        case 'text':
          return { ...field, label: text.question };
        case 'options':
          return {
            ...field,
            label: text.choices,
            hint: text.choicesHint,
            hidden: !choice,
            required: choice,
          };
        default:
          return { ...field, label: text.mustAnswer };
      }
    });
  });

  protected submit(): void {
    const model: QuestionModel = this.model();
    const kind: QuestionKind = model.kind as QuestionKind;
    const options: string[] = choiceLines(model.options);
    if (kind === 'CHOICE') {
      if (options.length < 2 || options.length > MAX_OPTIONS) {
        this.problem.set(this.text().choicesCount);
        return;
      }
      if (options.some((option: string): boolean => option.length > MAX_OPTION_TEXT)) {
        this.problem.set(this.text().choicesLength);
        return;
      }
    }
    this.saved.emit({
      kind,
      text: model.text.trim(),
      options: kind === 'CHOICE' ? options : null,
      required: model.required,
    });
  }
}
