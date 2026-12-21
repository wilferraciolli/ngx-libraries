# @wiltech-labs/ngx-surveys

Surveys about anything, for Angular apps: answer a survey's questions on a phone, write and order a
draft's questions, and show each question's results. The JSON is what
[`wiltech-labs-surveys`](https://pypi.org/project/wiltech-labs-surveys/) sends and takes. That Python
package holds the rules: the checks, a survey's life from draft to closed, and results that never show
a group smaller than the survey's minimum.

The app keeps its own pages, stores and API calls, whom a survey goes to and who reads its results.
These components draw the survey parts and emit what people did.

| Component              | Selector                     | What it does                                                   |
| ---------------------- | ---------------------------- | -------------------------------------------------------------- |
| `SurveyAnswerForm`     | `ngx-survey-answer-form`     | All the questions, required ones checked, emits the answers    |
| `SurveyQuestionInput`  | `ngx-survey-question-input`  | One question to answer (the form repeats it)                   |
| `SurveyQuestionList`   | `ngx-survey-question-list`   | A draft's questions: add, change, move, remove; emits them all |
| `SurveyQuestionEditor` | `ngx-survey-question-editor` | One question's form (the list opens it), on `ngx-forms`        |
| `SurveyQuestionResult` | `ngx-survey-question-result` | One question's results: a bar, a meter list, or the comments   |

## Install

```bash
npm install @wiltech-labs/ngx-surveys
```

It depends on `@wiltech-labs/ngx-forms` (the question editor) and uses Angular Material's buttons,
icons and tooltips.

## The questions

| Kind     | Answered with               | Its input                           | Its results                                       |
| -------- | --------------------------- | ----------------------------------- | ------------------------------------------------- |
| `SCALE`  | 1 (strongly disagree) to 5  | five labelled points across         | a bar: disagree, neither, agree; the average      |
| `NPS`    | 0 (not at all likely) to 10 | eleven numbers, two rows on a phone | a bar: detractors, passives, promoters; the score |
| `CHOICE` | the option's place, from 0  | a list of options                   | a bar per option on one baseline                  |
| `TEXT`   | their own words             | a box                               | the comments, with names if sent                  |

Every input is a native radio button or textarea, so the keyboard and screen readers work as they
expect.

## Answering a survey

```html
<ngx-survey-answer-form
  [questions]="survey.questions"
  [language]="survey.language"
  [saving]="store.saving()"
  [problem]="store.saveError()"
  (submitted)="store.respond(survey, $event)"
/>
```

Sending first checks the required questions. Each one left out says so, a count shows above the
button, and the first gets the focus. Then `submitted` emits `SurveyAnswer[]`, the questions answered
in order: a number for `SCALE`, `NPS` and `CHOICE`, words for `TEXT`. Post them as the
`ResponseRequest`'s `answers`. The answers start again only when the questions change.

Put what the person should know before answering above it, such as who can see the answers. That is
the app's to say (`SurveyMode`).

## Writing a draft's questions

```html
<ngx-survey-question-list
  [questions]="survey.questions"
  [kinds]="kindOptions()"
  [editable]="!!survey.links['update']"
  [saving]="store.saving()"
  (changed)="store.saveQuestions(survey, $event.questions, $event.change)"
/>
```

Each change (`added`, `saved`, `moved`, `removed`) emits every question, in order, as `QuestionDraft[]`.
Save them all at once, as the API's draft update takes them. The open editor closes when `questions`
changes, because the save landed. It stays open when nothing changes, so a failed save can be tried
again.

`kinds` is the kinds the API offers (its metadata), as `FieldOption[]` with your labels. The editor
offers them, and the list labels each question with them. A choice needs two to twelve options of up to
120 characters, typed one per line; blank lines and repeats are dropped. Without `editable`, the list
only reads.

## Showing results

```html
@for (result of results.questions; track result.question_id; let index = $index) {
<ngx-survey-question-result
  [result]="result"
  [number]="index + 1"
  [minimum]="survey.min_group_size"
/>
}
```

The API decides what may be shown. A question too few answered arrives with `shown: false` and no
numbers, and this says so. `SurveyResults` also carries the headline (`favourable`, `nps`) and a
breakdown's `groups`: draw those as your page needs, for example with `ngx-graphs`.

The bar's colours diverge from a red through a grey to the brand. Match your palette:

```scss
:root {
  --ngx-surveys-unfavourable: #ec4647;
  --ngx-surveys-neutral: var(--line-strong);
  --ngx-surveys-favourable: var(--app-chart-1);
}
```

## Words

Everything the components say comes from `NGX_SURVEYS_TEXT`: the scale's labels, "Optional", the
results' sentences and the editor's labels. The questions, options and comments are the app's data.
It defaults to English. Give a resolver, a function read fresh inside a `computed()`, so a change of
language shows at once. Any words it leaves out stay English.

```ts
providers: [
  {
    provide: NGX_SURVEYS_TEXT,
    useFactory: (): SurveysTextResolver => {
      const translations = inject(TranslationsService);
      return () => ({
        locale: translations.locale(),
        send: translations.t('surveys.send'),
        missingCount: (count: number) => translations.t('surveys.missingCount', { count }),
        // ...
      });
    },
  },
];
```

`locale` writes the numbers: an average of "3,9" in Greek, a score of "+28" or "−12".

## Look

The components are themed from the app's Material 3 tokens (`--mat-sys-*`), with a hex fallback, so
they also read in an unthemed app. Each question to answer sits on a panel of its own. Set
`--ngx-surveys-panel-background`, `-panel-border`, `-panel-radius` and `-panel-padding` to change it.
`--ngx-surveys-gap` spaces the form and the list. A chosen answer uses `--ngx-surveys-selected`,
`-selected-border` and `-on-selected`, primary-container by default.

## Helpers

`resultParts`, `scalePoints`, `formatAverage`, `signedScore`, `questionDrafts`, `moveItem`,
`missingQuestions`, `answersFrom`, `choiceLines`, and the limits (`MAX_QUESTIONS` and the rest) are
exported for an app's own views and tests.

## Status

1.0.1, built 2026-12-21 from Crewly's staff surveys. Crewly is its first app. Don't install 1.0.0: it
was published from the source folder and can't be installed.

## Publishing

Publish from `dist/`, never the source folder. `ngx-forms` must be built first: `dist/package.json`'s
`file:../forms/dist` is rewritten to a semver range by the `postbuild` step.

```bash
# from the repo root
npm run build --workspace=packages/forms
npm run build --workspace=packages/surveys
cat packages/surveys/dist/package.json   # check: "@wiltech-labs/ngx-forms": "^1.0.8", no file: paths

cd packages/surveys/dist
npm publish
```

`npm publish` in `packages/surveys` itself stops with a message (`prepublishOnly`): the source folder has no
entry points and a `file:` dependency, and npm never lets a version number be used twice.

Bump the version in `packages/surveys/package.json` first for every release after 1.0.0 (a patch
for a fix or an addition).
