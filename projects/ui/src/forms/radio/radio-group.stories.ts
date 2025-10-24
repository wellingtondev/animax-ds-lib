import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { AnimaxRadioGroupComponent, UiRadioOption } from './radio-group.component';

const meta: Meta<AnimaxRadioGroupComponent<string>> = {
  title: 'Forms/RadioGroup',
  component: AnimaxRadioGroupComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [AnimaxRadioGroupComponent] })],
  args: {
    label: 'Tamanho',
    options: [
      { label: 'P', value: 'p' },
      { label: 'M', value: 'm' },
      { label: 'G', value: 'g' }
    ] as UiRadioOption<string>[],
    value: 'm'
  }
};
export default meta;
type Story = StoryObj<AnimaxRadioGroupComponent<string>>;
export const Default: Story = { args: {} };
