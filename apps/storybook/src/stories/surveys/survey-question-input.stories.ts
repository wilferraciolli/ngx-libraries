import type { Meta, StoryObj } from '@storybook/angular';
import { SurveyQuestionInput } from '@wiltech-labs/ngx-surveys';
import { fn } from 'storybook/test';

import { stayQuestions } from './survey-samples';

const meta: Meta<SurveyQuestionInput> = {
  title: 'ngx-surveys/SurveyQuestionInput',
  component: SurveyQuestionInput,
  parameters: {
    docs: {
      description: {
        component: `One question to answer, the piece \`SurveyAnswerForm\` repeats. Native radio buttons, so the arrow keys move between the choices and a screen reader reads each point's label. The words (the scale's labels, "Optional", the NPS ends) come from \`NGX_SURVEYS_TEXT\`.`,
      },
    },
  },
  argTypes: {
    question: { description: '`SurveyQuestion`.' },
    number: { description: 'Its place in the survey, from 1.' },
    value: { description: 'What they gave so far: a number, or their words.' },
    missing: { description: 'Required, unanswered, and they tried to send.' },
    answered: { description: 'Emitted with the number or the words.' },
  },
  args: { number: 1, answered: fn() },
};

export default meta;
type Story = StoryObj<SurveyQuestionInput>;

export const AgreeOrDisagree: Story = {
  name: 'Agree or disagree',
  args: { question: stayQuestions[0], value: 4 },
};

export const Recommend: Story = {
  name: 'Would recommend (0 to 10)',
  args: { question: stayQuestions[1], number: 2 },
};

export const Choice: Story = { args: { question: stayQuestions[2], number: 3 } };

export const OwnWords: Story = {
  name: 'Their own words (optional)',
  args: { question: stayQuestions[3], number: 4 },
};

export const Missing: Story = {
  name: 'Required and left out',
  args: { question: stayQuestions[0], missing: true },
};
