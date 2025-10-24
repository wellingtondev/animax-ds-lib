import { Meta, StoryObj } from '@storybook/angular';

const meta: Meta = {
  title: 'Styles/Temas',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
### 🎨 Temas do Animax Design System

A biblioteca **Animax Design System (ADS)** possui múltiplos temas visuais prontos:
- **Base:** Paleta escura elegante.
- **Kawaii:** Cores suaves e claras.
- **Neon:** Visual vibrante e contrastante.

Use o seletor abaixo para visualizar as diferenças de estilo entre os temas.
`
      }
    }
  },
};
export default meta;

type Story = StoryObj;

const changeTheme = (theme: string) => {
  document.body.classList.remove('ads-theme-base', 'ads-theme-kawaii', 'ads-theme-neon');
  document.body.classList.add(theme);
};

export const Playground: Story = {
  name: '🎨 Playground de Temas',
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; align-items: center; text-align: center;">
        <h2 style="color: var(--ads-text)">Animax Design System - Troca de Tema</h2>
        
        <div style="display: flex; gap: 1rem;">
          <button class="animax-btn" (click)="onSelect('ads-theme-base')">Base</button>
          <button class="animax-btn" (click)="onSelect('ads-theme-kawaii')">Kawaii</button>
          <button class="animax-btn" (click)="onSelect('ads-theme-neon')">Neon</button>
        </div>

        <div class="animax-surface" style="padding: 2rem; border-radius: var(--ads-radius); width: 300px;">
          <label class="animax-label">Nome</label>
          <input class="animax-input" placeholder="Digite algo..." />
          <div style="margin-top: 1rem;">
            <span class="animax-chip">Chip exemplo</span>
          </div>
        </div>
      </div>
    `,
    props: {
      onSelect: changeTheme
    }
  })
};
