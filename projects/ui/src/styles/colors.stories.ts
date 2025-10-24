import type { Meta, StoryObj } from '@storybook/angular';

const meta: Meta = {
  title: 'Styles/Cores',
  tags: ['autodocs']
};
export default meta;
type Story = StoryObj;

const swatch = (name: string, color: string) => `
  <div style="display:flex;align-items:center;gap:12px;margin:8px 0;">
    <div style="width:28px;height:28px;border-radius:6px;background:${color};border:1px solid #e5e7eb;"></div>
    <code style="min-width:120px;display:inline-block">${name}</code> <span>${color}</span>
  </div>
`;

export const Paleta: Story = {
  render: () => ({
    template: `
      <div style="font-family:ui-sans-serif,system-ui,Segoe UI,Roboto">
        ${swatch('Primária', '#0a66c2')}
        ${swatch('Sucesso', '#16a34a')}
        ${swatch('Atenção', '#d97706')}
        ${swatch('Perigo',  '#dc2626')}
        ${swatch('Texto',   '#111827')}
        ${swatch('Muted',   '#6b7280')}
      </div>
    `
  })
};
