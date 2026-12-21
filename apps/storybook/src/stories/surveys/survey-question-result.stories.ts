import type { Meta, StoryObj } from '@storybook/angular';
import { SurveyQuestionResult } from '@wiltech-labs/ngx-surveys';

import {
  choiceResult,
  commentsResult,
  hiddenResult,
  namedCommentsResult,
  npsResult,
  scaleResult,
} from './survey-samples';

const meta: Meta<SurveyQuestionResult> = {
  title: 'ngx-surveys/SurveyQuestionResult',
  component: SurveyQuestionResult,
  parameters: {
    docs: {
      description: {
        component: `One question's answers in a closed survey's results, as \`wiltech-labs-surveys\` sends them.

- An agree-or-disagree scale or an NPS is one thin bar split from the least favourable answers to the most, with its figures written beside it in the same order. A red and the brand diverge around a grey; set \`--ngx-surveys-unfavourable\`, \`--ngx-surveys-neutral\` and \`--ngx-surveys-favourable\` to match your palette.
- A choice is a bar per option on one baseline. Its words fall under the bar on a phone.
- Their own words are listed, with names only where the API sent them (a confidential survey, for those allowed).
- When too few answered, the API sends no numbers and this says so, naming the minimum.`,
      },
    },
  },
  argTypes: {
    result: { description: '`QuestionResult` from the API.' },
    number: { description: 'Its place in the survey, from 1.' },
    minimum: { description: "The survey's smallest group with results." },
  },
  args: { number: 1, minimum: 5 },
};

export default meta;
type Story = StoryObj<SurveyQuestionResult>;

export const AgreeOrDisagree: Story = { name: 'Agree or disagree', args: { result: scaleResult } };

export const Recommend: Story = {
  name: 'Would recommend (NPS)',
  args: { result: npsResult, number: 2 },
};

export const Choice: Story = { args: { result: choiceResult, number: 3 } };

export const Comments: Story = { args: { result: commentsResult, number: 4 } };

export const NamedComments: Story = {
  name: 'Comments with names (confidential)',
  args: { result: namedCommentsResult, number: 4 },
};

export const TooFew: Story = { name: 'Too few answered', args: { result: hiddenResult } };
