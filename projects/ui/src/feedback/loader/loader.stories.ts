import { Meta, StoryObj } from '@storybook/angular';
import { AnimaxLoaderComponent } from './loader.component';

const meta: Meta<AnimaxLoaderComponent> = {
  title: 'Feedback/Loader',
  component: AnimaxLoaderComponent,
  args: { size: 40 },
  argTypes: {
    size: { control: { type: 'range', min: 16, max: 128, step: 4 } },
  },
};
export default meta;

type Story = StoryObj<AnimaxLoaderComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    template: `<animax-loader [size]="size"></animax-loader>`,
  }),
  parameters: {
    docs: {
      source: {
        code: `
import { Component } from '@angular/core';

@Component({
  standalone: true,
  imports: [AnimaxLoaderComponent],
  template: \`<animax-loader [size]="40"></animax-loader>\`
})
export class Example {}
        `.trim(),
      },
    },
  },
};
