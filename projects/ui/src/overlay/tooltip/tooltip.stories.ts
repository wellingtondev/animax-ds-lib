import { Meta, StoryObj } from '@storybook/angular';
import { AnimaxTooltipComponent } from './tooltip.component';

const meta: Meta<AnimaxTooltipComponent> = {
  title: 'Overlay/Tooltip',
  component: AnimaxTooltipComponent,
  args: { text: 'Olá do Animax!', position: 'top', trigger: 'hover' },
  argTypes: {
    text: { control: 'text' },
    position: { options: ['top', 'bottom'], control: 'inline-radio' },
    trigger: { options: ['hover', 'click'], control: 'inline-radio' },
  },
};
export default meta;

type Story = StoryObj<AnimaxTooltipComponent>;

export const Default: Story = {
  render: (a) => ({
    props: a,
    template: `
<animax-tooltip [text]="text" [position]="position" [trigger]="trigger">
  <button class="animax-btn">Passe o mouse</button>
</animax-tooltip>
    `,
  }),
  parameters: {
    docs: {
      source: {
        code: `
<animax-tooltip text="Dica útil" position="top">
  <button>Hover</button>
</animax-tooltip>
        `.trim(),
      },
    },
  },
};
