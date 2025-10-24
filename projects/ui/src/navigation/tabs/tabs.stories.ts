import { Meta, StoryObj } from '@storybook/angular';
import { AnimaxTabsComponent } from './tabs.component';

const meta: Meta<AnimaxTabsComponent> = {
  title: 'Navigation/Tabs',
  component: AnimaxTabsComponent,
  args: { tabs: ['Geral', 'Detalhes', 'Comentários'], active: 0 },
  argTypes: {
    tabs: { control: 'object' },
    active: { control: { type: 'number', min: 0, max: 10, step: 1 } },
  },
};
export default meta;

type Story = StoryObj<AnimaxTabsComponent>;

export const Default: Story = {
  render: (a) => ({
    props: a,
    template: `
<animax-tabs [tabs]="tabs" [(active)]="active">
  <p>Conteúdo da aba {{ active + 1 }}</p>
</animax-tabs>
    `,
  }),
  parameters: {
    docs: {
      source: {
        code: `
<animax-tabs [tabs]="['Geral','Detalhes','Comentários']" [(active)]="active">
  <p>Conteúdo da aba {{ active + 1 }}</p>
</animax-tabs>
        `.trim(),
      },
    },
  },
};
