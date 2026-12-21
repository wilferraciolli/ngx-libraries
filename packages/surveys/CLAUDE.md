# @wiltech-labs/ngx-surveys

Surveys about anything: answering, writing a draft's questions, one question's results. See root
`../../CLAUDE.md` for repo-wide conventions.

Extracted 2026-12-21 from Crewly's staff surveys (`crewly-ui/src/app/areas/engagement/`:
`question-input`, `survey-answer`, `forms/question-form`, `survey-questions`, `question-result`, build
plan 4.17), when the user asked for surveys to be "more than just on this app ... a survey for anything
really". The Angular side of `wiltech-labs-surveys` (py-libraries), the way `ngx-organization` is
`wiltech-labs-organization`'s.

## Layout

```
src/lib/
├── models/       # the JSON wiltech-labs-surveys sends and takes (snake_case)
├── config/       # NGX_SURVEYS_TEXT, its English defaults, injectSurveysText()
├── utils/        # result parts, number formats, drafts, moving, missing, answers, choice lines
├── styles/       # _surveys.scss: panel, supporting text, badge, number chip, visually hidden
└── components/
    ├── survey-question-input/    # SurveyQuestionInput: one question to answer
    ├── survey-answer-form/       # SurveyAnswerForm: all of them, required checked, emits answers
    ├── survey-question-editor/   # SurveyQuestionEditor: one question's form (ngx-forms)
    ├── survey-question-list/     # SurveyQuestionList: a draft's questions, emits them all per change
    └── survey-question-result/   # SurveyQuestionResult: one question's results
```

## Decisions

- **The API owns the rules.** Required answers and a choice's options are checked here only so a form
  stops before the API refuses; the minimum group is entirely the API's (`shown: false` arrives with no
  numbers). Never compute or hide results here.
- **JSON is a contract** with `wiltech-labs-surveys`: snake_case, `NPS` (not Crewly's old `ENPS`),
  `favourable`/`nps` on groups. Add fields; don't rename.
- **No stores, no API calls.** Components take data and emit what people did; the app saves. Unlike
  `ngx-organization`, there's no link-driven store: a survey's endpoints are the app's.
- **Depends on `ngx-forms`** (sanctioned, root `CLAUDE.md`) through `file:../forms/dist`, for the
  editor's `DynamicForm`, as Crewly's question form was. Nothing else from the repo.
- **Words through `NGX_SURVEYS_TEXT`**, a resolver like `NGX_GRAPHS_TEXT`, but partial: whatever the app
  leaves out stays English. Sentences with values are functions (`missingCount(count)`), so any
  translation library fits.
- **Its own SCSS partial**, not `ngx-styles`: copies of the house panel, supporting text and badge,
  with `--ngx-surveys-*` overrides and hex fallbacks. The results' red uses `light-dark()`, so it follows
  the app's `color-scheme`.
- **`signedScore` writes its own sign** ("+", "−"): ng-packagr's `lib` has no `signDisplay`.
- **No group chart.** A breakdown's chart belongs with the app's page (Crewly draws it with
  `ngx-graphs`); depending on `ngx-graphs` isn't sanctioned.
- `1.0.1` is the first usable release: 1.0.0 was published from the source folder (no build, a
  `file:` dependency). `prepublishOnly` now stops `npm publish` outside `dist/`.
