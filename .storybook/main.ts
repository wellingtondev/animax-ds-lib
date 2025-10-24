import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: [
    '../projects/ui/src/**/*.stories.@(ts|mdx)',
    '../projects/ui/src/**/*.mdx',
  ],
  staticDirs: [
    { from: '../projects/ui/src/styles', to: '/styles' }
  ],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-a11y',
  ],
  framework: { name: '@storybook/angular', options: {} },

  webpackFinal: async (cfg) => {
    cfg.module ||= { rules: [] };
    cfg.module.rules ||= [];

    cfg.module.rules.push({
      test: /\.scss$/i,
      exclude: [/ngResource/], // <- NÃO tocar nos “*.ts.css?ngResource”
      use: ['style-loader', 'css-loader', 'sass-loader'],
    });

    return cfg;
  },
};

export default config;
