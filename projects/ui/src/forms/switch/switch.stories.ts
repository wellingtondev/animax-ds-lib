import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { AnimaxSwitchComponent } from './switch.component';

const meta: Meta<AnimaxSwitchComponent> = {
  title: 'Forms/Switch',
  component: AnimaxSwitchComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [AnimaxSwitchComponent] })],
  args: { checked: false }
};
export default meta;
type Story = StoryObj<AnimaxSwitchComponent>;

export const Default: Story = { args: {} };
export const Disabled: Story = { args: { disabled: true } };
