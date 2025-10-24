import { Meta, StoryObj } from '@storybook/angular';
import { AnimaxCardComponent } from './card.component';

const meta: Meta<AnimaxCardComponent> = {
  title: 'Layout/Card',
  component: AnimaxCardComponent,
  args: { title: 'Card Animax' },
  argTypes: { title: { control: 'text' } },
};
export default meta;

type Story = StoryObj<AnimaxCardComponent>;

export const Default: Story = {
  render: (a) => ({
    props: a,
    template: `
<animax-card [title]="title">
  <p>Corpo do card.</p>
</animax-card>
    `,
  }),
  parameters: {
    docs: {
      source: {
        code: `
<animax-card title="Card">
  <p>Conteúdo...</p>
</animax-card>
        `.trim(),
      },
    },
  },
};
