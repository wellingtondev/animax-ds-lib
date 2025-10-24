import { Meta, StoryObj } from '@storybook/angular';
import { AnimaxMaskDirective } from './mask.directive';

const meta: Meta = {
  title: 'Forms/Mask',
};
export default meta;

export const Default: StoryObj = {
  render: () => ({
    template: `
<div style="display:grid; gap:12px; width:280px;">
  <label class="animax-label">Telefone</label>
  <input class="animax-input-mask" animaxMask="(99) 99999-9999" placeholder="(00) 90000-0000" />
  <label class="animax-label">CPF</label>
  <input class="animax-input-mask" animaxMask="999.999.999-99" placeholder="000.000.000-00" />
</div>
    `,
  }),
  decorators: [
    // como é diretiva standalone, basta importar
    (story) => ({
      props: story().props,
      template: story().template!,
      imports: [AnimaxMaskDirective],
    }),
  ],
  parameters: {
    docs: {
      source: {
        code: `
<input animaxMask="(99) 99999-9999" placeholder="(00) 90000-0000" />
<input animaxMask="999.999.999-99" placeholder="000.000.000-00" />
        `.trim(),
      },
    },
  },
};
