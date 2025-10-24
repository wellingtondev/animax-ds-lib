import { Meta, StoryObj } from '@storybook/angular';
import { AnimaxCheckboxComponent } from './checkbox.component';

const meta: Meta<AnimaxCheckboxComponent> = {
  title: 'Forms/Checkbox',
  component: AnimaxCheckboxComponent,
  args: { label: 'Concordo com a política', checked: true },
  argTypes: {
    label: { control: 'text' },
    checked: { control: 'boolean' },
  },
};
export default meta;

type Story = StoryObj<AnimaxCheckboxComponent>;

export const Default: Story = {
  render: (a) => ({
    props: a,
    template: `<animax-checkbox [label]="label" [(checked)]="checked"></animax-checkbox>`,
  }),
  parameters: {
    docs: {
      source: {
        code: `<animax-checkbox label="Aceito" [(checked)]="aceito"></animax-checkbox>`.trim(),
      },
    },
  },
};
