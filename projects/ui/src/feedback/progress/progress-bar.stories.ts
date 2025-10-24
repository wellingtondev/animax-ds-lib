import { Meta, StoryObj } from '@storybook/angular';
import { AnimaxProgressBarComponent } from './progress-bar.component';

const meta: Meta<AnimaxProgressBarComponent> = {
  title: 'Feedback/Progress Bar',
  component: AnimaxProgressBarComponent,
  args: { value: 60 },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100 } } },
};
export default meta;

type Story = StoryObj<AnimaxProgressBarComponent>;

export const Default: Story = {
  render: (a) => ({
    props: a,
    template: `<animax-progress [value]="value"></animax-progress>`,
  }),
  parameters: {
    docs: {
      source: {
        code: `
<animax-progress [value]="72"></animax-progress>
        `.trim(),
      },
    },
  },
};
