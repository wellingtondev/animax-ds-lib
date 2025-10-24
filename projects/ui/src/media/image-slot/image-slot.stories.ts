import { Meta, StoryObj } from '@storybook/angular';
import { AnimaxImageSlotComponent } from './image-slot.component';

const meta: Meta<AnimaxImageSlotComponent> = {
  title: 'Media/Image Slot',
  component: AnimaxImageSlotComponent,
  args: { src: 'https://picsum.photos/800/450', ratio: '16 / 9', alt: '' },
  argTypes: {
    src: { control: 'text' },
    ratio: { control: 'text' },
    alt: { control: 'text' },
  },
};
export default meta;

type Story = StoryObj<AnimaxImageSlotComponent>;

export const Default: Story = {
  render: (a) => ({
    props: a,
    template: `
<animax-image [src]="src" [ratio]="ratio" [alt]="alt">
  <button class="animax-btn">Ver mais</button>
</animax-image>
    `,
  }),
  parameters: {
    docs: {
      source: {
        code: `
<animax-image src="https://picsum.photos/800/450" ratio="16 / 9">
  <button>Ver mais</button>
</animax-image>
        `.trim(),
      },
    },
  },
};
