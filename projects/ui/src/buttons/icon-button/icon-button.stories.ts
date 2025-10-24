import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { AnimaxIconButtonComponent } from './icon-button.component';

const meta: Meta<AnimaxIconButtonComponent> = {
  title: 'Buttons/IconButton',
  component: AnimaxIconButtonComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({ imports: [AnimaxIconButtonComponent] })
  ],
  argTypes: { disabled: { control: 'boolean' } }
};

export default meta;
type Story = StoryObj<AnimaxIconButtonComponent>;

export const Default: Story = {
  args: { disabled: false, ariaLabel: 'Like' },
  render: (args) => ({
    props: args,
    template: `<animax-icon-button [disabled]="disabled" [ariaLabel]="ariaLabel">👍</animax-icon-button>`
  })
};

export const Heart: Story = {
  args: { disabled: false, ariaLabel: 'Favorite' },
  render: (args) => ({
    props: args,
    template: `<animax-icon-button [disabled]="disabled" [ariaLabel]="ariaLabel">❤️</animax-icon-button>`
  })
};
