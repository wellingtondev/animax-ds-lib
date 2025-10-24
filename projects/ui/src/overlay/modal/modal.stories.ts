import { Meta, StoryObj } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { AnimaxModalComponent } from './modal.component';

const meta: Meta<AnimaxModalComponent> = {
  title: 'Overlay/Modal',
  component: AnimaxModalComponent,
  args: {
    open: true,
    title: 'Exemplo Animax',
    showFooter: true,
    backdropClose: true,
  },
  argTypes: {
    open: { control: 'boolean' },
    title: { control: 'text' },
    showFooter: { control: 'boolean' },
    backdropClose: { control: 'boolean' },
  },
};
export default meta;

type Story = StoryObj<AnimaxModalComponent>;

export const Default: Story = {
  render: (args) => ({
    props: {
      ...args,
      onConfirm: action('confirm'),
    },
    template: `
<button class="animax-btn" (click)="open = true">Abrir</button>

<animax-modal
  [(open)]="open"
  [title]="title"
  [showFooter]="showFooter"
  [backdropClose]="backdropClose"
  (confirm)="onConfirm()"
>
  <p>Conteúdo do modal Animax 💠</p>
</animax-modal>
    `,
  }),
  parameters: {
    docs: {
      source: {
        code: `
@Component({
  standalone: true,
  imports: [AnimaxModalComponent],
  template: \`
<button (click)="open = true">Abrir</button>
<animax-modal [(open)]="open" [title]="'Exemplo'" [showFooter]="true" (confirm)="salvar()">
  <p>Conteúdo</p>
</animax-modal>\`
})
export class Example { open = true; salvar() {} }
        `.trim(),
      },
    },
  },
};
