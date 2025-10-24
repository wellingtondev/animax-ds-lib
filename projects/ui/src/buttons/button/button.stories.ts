import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { AnimaxButtonComponent } from './button.component';

const meta: Meta<AnimaxButtonComponent> = {
  title: 'Buttons/Button',
  component: AnimaxButtonComponent,
  decorators: [
    moduleMetadata({
      imports: [AnimaxButtonComponent], // importante em standalone
    }),
  ],
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size:    { control: 'select', options: ['sm', 'md', 'lg'] },
    loading: { control: 'boolean' },
    disabled:{ control: 'boolean' },
    type:    { control: 'select', options: ['button','submit','reset'] },
  },
};

export default meta;

type Story = StoryObj<AnimaxButtonComponent>;

export const Playground: Story = {
  args: { variant: 'primary', size: 'md', loading: false, disabled: false, type: 'button' },
  render: (args) => ({
    props: args,
    template: `
      <div style="display:flex; gap:12px; flex-wrap:wrap">
        <animax-button [variant]="variant" [size]="size" [loading]="loading" [disabled]="disabled">
          Animax
        </animax-button>
      </div>
    `,
  }),
};