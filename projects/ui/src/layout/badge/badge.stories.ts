import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { AnimaxBadgeComponent } from './badge.component';

const meta: Meta<AnimaxBadgeComponent> = {
  title: 'Layout/Badge',
  component: AnimaxBadgeComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [AnimaxBadgeComponent] })],
  args: { label: 'Novo', variant: 'primary' }
};
export default meta;
type Story = StoryObj<AnimaxBadgeComponent>;

export const Default: Story = {};
export const Success: Story = { args: { variant: 'success', label: 'Sucesso' } };
export const Warning: Story = { args: { variant: 'warning', label: 'Atenção' } };
