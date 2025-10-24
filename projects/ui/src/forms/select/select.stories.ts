// projects/ui/src/forms/select/select.stories.ts
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule, ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';

import { AnimaxSelectComponent, UiOption } from './select.component';

type T = string;

const meta: Meta<AnimaxSelectComponent<T>> = {
  title: 'Forms/Select',
  component: AnimaxSelectComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      // importante: o componente é standalone, mas os módulos de formulário precisam ser importados aqui
      imports: [FormsModule, ReactiveFormsModule, AnimaxSelectComponent],
    }),
  ],
  /**
   * Args default: o storybook controla essas props.
   * Aqui deixamos um conjunto padrão de opções no formato UiOption<T>.
   */
  args: {
    label: 'Opções',
    placeholder: 'Selecione',
    size: 'md',
    disabled: false,
    invalid: false,
    options: [
      { label: 'Primária', value: 'primary' },
      { label: 'Sucesso',  value: 'success'  },
      { label: 'Atenção',  value: 'warning'  },
    ] as UiOption<T>[],
  },
  argTypes: {
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    // quando quiser editar manualmente as opções no painel, deixe como objeto
    options: { control: 'object' },
  },
};

export default meta;
type Story = StoryObj<AnimaxSelectComponent<T>>;

/** Reactive Forms (formControlName) */
export const ReactiveForm: Story = {
  name: 'Reactive Form',
  render: (args) => ({
    props: {
      ...args,
      form: new FormGroup({
        sel: new FormControl<T | undefined>(undefined),
      }),
    },
    template: `
      <form [formGroup]="form" style="max-width:420px;">
        <animax-select
          [label]="label"
          [placeholder]="placeholder"
          [options]="options"
          [size]="size"
          [disabled]="disabled"
          [invalid]="invalid"
          formControlName="sel">
        </animax-select>
      </form>

      <h4>Valor</h4>
      <pre>{{ form.value | json }}</pre>
    `,
  }),
};

/** Template-driven (ngModel) */
export const WithNgModel: Story = {
  name: 'Template-driven (ngModel)',
  render: (args) => ({
    props: {
      ...args,
      model: 'primary' as T,
    },
    template: `
      <div style="max-width:420px;">
        <animax-select
          [label]="label"
          [placeholder]="placeholder"
          [options]="options"
          [size]="size"
          [disabled]="disabled"
          [invalid]="invalid"
          [(ngModel)]="model">
        </animax-select>
      </div>

      <h4>Valor</h4>
      <pre>{{ model | json }}</pre>
    `,
  }),
};

/** Passando string[] (o componente faz a coerção para UiOption internamente) */
export const StringOptions: Story = {
  name: 'Opções como string[]',
  args: {
    options: ['Primária', 'Sucesso', 'Atenção'], // string[]
  },
  render: (args) => ({
    props: {
      ...args,
      model: 'Primária',
    },
    template: `
      <div style="max-width:420px;">
        <animax-select
          [label]="label"
          [placeholder]="placeholder"
          [options]="options"
          [size]="size"
          [(ngModel)]="model">
        </animax-select>
      </div>

      <h4>Valor</h4>
      <pre>{{ model | json }}</pre>
    `,
  }),
};

/** Estados visuais */
export const Invalid: Story = {
  args: { invalid: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

/** Tamanhos */
export const Sizes: Story = {
  render: (args) => ({
    props: { ...args },
    template: `
      <div style="display:grid; gap:16px; max-width:420px;">
        <animax-select [label]="'Pequeno'" [options]="options" size="sm"></animax-select>
        <animax-select [label]="'Médio'"    [options]="options" size="md"></animax-select>
        <animax-select [label]="'Grande'"   [options]="options" size="lg"></animax-select>
      </div>
    `,
  }),
};