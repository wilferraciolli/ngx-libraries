import type { Meta, StoryObj } from '@storybook/angular';
import { SurveyAnswerForm } from '@wiltech-labs/ngx-surveys';
import { fn } from 'storybook/test';

import { stayQuestions } from './survey-samples';

const meta: Meta<SurveyAnswerForm> = {
  title: 'ngx-surveys/SurveyAnswerForm',
  component: SurveyAnswerForm,
  parameters: {
    docs: {
      description: {
        component: `A survey's questions to answer, on a phone first, and the button that sends them. Each kind has its own input (\`SurveyQuestionInput\`): five labelled points for agree or disagree, eleven numbers for how likely to recommend, a list for a choice, a box for their own words.

Sending first checks the required questions: each one left out says so, a count shows above the button, and the first gets the focus. Then \`submitted\` emits the answers given, as \`wiltech-labs-surveys\` takes them. The app sends them, passes its own message through \`problem\` when that fails, and shows its own thanks.`,
      },
    },
  },
  argTypes: {
    questions: { description: '`SurveyQuestion[]`, in order.' },
    language: { description: "The survey's language, for the `lang` of its words." },
    saving: { description: 'Sending: the button waits.' },
    problem: { description: "The app's words when sending failed." },
    submitted: { description: 'Emitted with `SurveyAnswer[]`, the questions answered, in order.' },
  },
  args: { questions: stayQuestions, language: 'en-GB', submitted: fn() },
};

export default meta;
type Story = StoryObj<SurveyAnswerForm>;

export const Default: Story = {};

export const Sending: Story = { args: { saving: true } };

export const SendingFailed: Story = {
  name: 'Sending failed',
  args: { problem: "Your answers couldn't be sent. Check your connection and try again." },
};
