import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { AnimaxDatePickerComponent } from './date-picker.component';

const meta: Meta<AnimaxDatePickerComponent> = {
  title: 'Forms/DatePicker',
  component: AnimaxDatePickerComponent,
  decorators: [moduleMetadata({ imports: [AnimaxDatePickerComponent] })],
  args: { label: 'Data', value: null }
};
export default meta;
type Story = StoryObj<AnimaxDatePickerComponent>;
export const Default: Story = { args: {} };
