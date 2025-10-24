import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { AnimaxInputComponent } from '../forms/input/input.component';
import { AnimaxSwitchComponent } from '../forms/switch/switch.component';

const meta: Meta = {
  title: 'Playground',
  decorators: [
    moduleMetadata({
      imports: [AnimaxInputComponent, AnimaxSwitchComponent]
    })
  ],
  parameters: {
    layout: 'centered'
  }
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:47px;align-items:center">
        <animax-input label="Nome" placeholder="Digite algo..." />
        <animax-switch />
      </div>
    `
  })
};