import type { Meta, StoryObj } from '@storybook/angular';
import { SurveyQuestionEditor } from '@wiltech-labs/ngx-surveys';
import { fn } from 'storybook/test';

import { kinds } from './survey-samples';

const meta: Meta<SurveyQuestionEditor> = {
  title: 'ngx-surveys/SurveyQuestionEditor',
  component: SurveyQuestionEditor,
  parameters: {
    docs: {
      description: {
        component: `One question of a draft, on \`ngx-forms\`' \`DynamicForm\`: its kind, its text, a choice's options one per line, and whether people must answer it. A choice needs two to twelve options of up to 120 characters; blank lines and repeats are dropped. Emits the question as the API takes it (\`QuestionDraft\`). \`SurveyQuestionList\` opens one per question.`,
      },
    },
  },
  argTypes: {
    question: { description: 'The question being changed; none for a new one.' },
    kinds: { description: '`FieldOption[]`: the kinds to offer, with labels.' },
    saved: { description: 'Emitted with the `QuestionDraft`.' },
    cancelled: { description: 'Emitted when they cancel.' },
  },
  args: { kinds, saved: fn(), cancelled: fn() },
};

export default meta;
type Story = StoryObj<SurveyQuestionEditor>;

export const NewQuestion: Story = { name: 'A new question' };

export const AChoice: Story = {
  name: 'Changing a choice',
  args: {
    question: {
      kind: 'CHOICE',
      text: 'How did you book?',
      options: ['Our website', 'A booking site', 'A travel agent'],
      required: true,
    },
  },
};
