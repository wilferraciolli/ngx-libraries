import type { Meta, StoryObj } from '@storybook/angular';
import { SurveyQuestionList } from '@wiltech-labs/ngx-surveys';
import { fn } from 'storybook/test';

import { kinds, stayQuestions } from './survey-samples';

const meta: Meta<SurveyQuestionList> = {
  title: 'ngx-surveys/SurveyQuestionList',
  component: SurveyQuestionList,
  parameters: {
    docs: {
      description: {
        component: `A survey's questions, in order. While it is a draft (\`editable\`) they are added, changed (\`SurveyQuestionEditor\`), moved and removed. Each change emits every question at once (\`QuestionListChange\`), for the app to save, as \`wiltech-labs-surveys\` takes a draft's questions.

The open editor closes when \`questions\` changes (the save landed) and stays open when it doesn't, so a failed save can be tried again. In these stories nothing saves, so the editor stays open: the emitted change shows under Actions.

Each question's kind is labelled from \`kinds\`, the API's list with the app's labels, which the editor also offers.`,
      },
    },
  },
  argTypes: {
    questions: { description: '`SurveyQuestion[]`, in order.' },
    kinds: { description: '`FieldOption[]`: the kinds to offer, with labels.' },
    editable: { description: 'A draft: its questions can be changed.' },
    saving: { description: 'Saving: the buttons wait.' },
    changed: { description: 'Emitted with `{ questions, change }` after every change.' },
  },
  args: { questions: stayQuestions, kinds, changed: fn() },
};

export default meta;
type Story = StoryObj<SurveyQuestionList>;

export const Draft: Story = { args: { editable: true } };

export const ReadOnly: Story = { name: 'Read only (open or closed)', args: { editable: false } };

export const NoQuestions: Story = {
  name: 'No questions yet',
  args: { questions: [], editable: true },
};
