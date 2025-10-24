import { Meta, StoryObj } from '@storybook/angular';
import { AnimaxAlertComponent } from './alert.component';

const meta: Meta<AnimaxAlertComponent> = {
  title: 'Feedback/Alert',
  component: AnimaxAlertComponent,
  args: { variant: 'info' },
  argTypes: {
    variant: {
      options: ['info', 'success', 'warning', 'danger'],
      control: 'inline-radio',
    },
  },
};
export default meta;

type Story = StoryObj<AnimaxAlertComponent>;

export const Default: Story = {
  render: (a) => ({
    props: a,
    template: `<animax-alert [variant]="variant">Mensagem de exemplo</animax-alert>`,
  }),
  parameters: {
    docs: {
      source: {
        code: `<animax-alert variant="success">Salvo com sucesso!</animax-alert>`.trim(),
      },
    },
  },
};
