import type { Preview } from '@storybook/angular';

// se quiser, importe estilos globais da lib
// import '../projects/ui/src/styles/_tokens.scss';

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    actions: { argTypesRegex: '^on[A-Z].*' },
    options: { storySort: { order: ['Introdução', 'Styles', 'Buttons', 'Layout', 'Forms'] } }
  }
};

export default preview;
