import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { AnimaxTableComponent } from './animax-table.component';

const meta: Meta<AnimaxTableComponent> = {
  title: 'Data/Table',
  component: AnimaxTableComponent,
  decorators: [moduleMetadata({ imports: [AnimaxTableComponent] })],
  args: {
    columns: [
      { key: 'name', label: 'Personagem', sortable: true },
      { key: 'anime', label: 'Anime', sortable: true },
      { key: 'power', label: 'Poder', sortable: true, align: 'right', width: '120px' }
    ],
    data: [
      { name: 'Goku', anime: 'Dragon Ball', power: 9001 },
      { name: 'Tanjiro', anime: 'Demon Slayer', power: 850 },
      { name: 'Luffy', anime: 'One Piece', power: 1200 },
      { name: 'Saitama', anime: 'One Punch Man', power: 999999 }
    ]
  }
};
export default meta;
type Story = StoryObj<AnimaxTableComponent>;
export const Default: Story = { args: {} };
