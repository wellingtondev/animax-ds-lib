import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { AnimaxInputComponent } from './input.component';

const meta: Meta<AnimaxInputComponent> = {
  title: 'Forms/Input',
  component: AnimaxInputComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [AnimaxInputComponent] })],
  args: { label: 'Nome', placeholder: 'Digite...' }
};

export default meta;
type Story = StoryObj<AnimaxInputComponent>;

export const Default: Story = { args: {} };
export const WithError: Story = { args: { label: 'Email', type: 'email', error: 'Formato inválido' } };
