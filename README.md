# 🌸 Animax Design System

Bem-vindo ao **Animax**, um **Design System temático inspirado no universo dos animes**, criado para desenvolvedores que desejam construir **interfaces vibrantes, acessíveis e consistentes**.

![Animax Logo](./animax-design-logo.png)

---

## 🎨 Visão Geral

O **Animax Design System** fornece uma coleção de **componentes standalone Angular**, **tokens de estilo** e **temas dinâmicos** para padronizar a experiência visual entre múltiplos projetos e micro frontends.

> ✨ Inspirado em animes. Desenvolvido para performance, acessibilidade e flexibilidade.

---

## 🚀 Recursos Principais

- 🧩 **Biblioteca modular** — componentes standalone compatíveis com Angular 17+  
- 🎨 **Temas dinâmicos** — alternância de tema (light/dark/neon/etc.) via `ThemeService`  
- 💅 **Tokens universais** — variáveis CSS `--ads-*` para cores, espaçamentos e tipografia  
- 📚 **Integração com Storybook 7+** — documentação automática e playground interativo  
- 🧱 **Arquitetura escalável** — estrutura separada por domínios (`Forms`, `Layout`, `Feedback`, etc.)  
- ♿ **Acessibilidade** — foco visível, aria-labels, labels semânticas e suporte a teclado  
- ⚡ **Compatível com MFE** — ideal para bibliotecas compartilhadas entre múltiplos apps Angular  
- 🪄 **Tematização por tokens** — fácil customização com CSS variables ou `theme-switcher`

---

## 🧰 Requisitos

| Requisito | Versão mínima |
|------------|----------------|
| **Node.js** | 18.x+ |
| **Angular** | 17.x+ |
| **TypeScript** | 5.3+ |
| **Storybook (opcional)** | 7.6+ |
| **Browsers** | Edge ≥ 121, Chrome ≥ 120, Firefox ≥ 115, Safari ≥ 17 |

---

## 📦 Instalação

```bash
npm install animax-design-system@^1.1.1
```

Após instalado, importe o componente desejado (standalone):

```ts
import { AnimaxButtonComponent } from 'animax-design-system';
```

Ou adicione direto no template:

```html
<animax-button variant="primary">Clique aqui</animax-button>
```

---

## 💡 Como usar no Angular 17+

Todos os componentes são **standalone**, portanto basta importar diretamente no `imports` do seu componente:

```ts
import { Component } from '@angular/core';
import { AnimaxButtonComponent, AnimaxSelectComponent } from 'animax-design-system';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [AnimaxButtonComponent, AnimaxSelectComponent],
  template: `
    <h2>Demo Animax</h2>
    <animax-button variant="primary">Botão Primário</animax-button>
    <animax-select
      [options]="[
        { label: 'Primária', value: 'primary' },
        { label: 'Sucesso', value: 'success' },
        { label: 'Atenção', value: 'warning' }
      ]"
      placeholder="Selecione">
    </animax-select>
  `,
})
export class DemoComponent {}
```

---

## 🎭 Temas e Tokens

O sistema usa tokens CSS centralizados para suportar **vários temas**.  
A troca é feita via `ThemeService` ou aplicação de classe `.theme--{nome}`.

Exemplo de tokens base (`styles/animax-tokens.css`):

```css
:root,
.ads-theme-base {
  --ads-bg: #0b0f1a;
  --ads-surface: #12172a;
  --ads-text: #e6e8f2;
  --ads-muted: #6b7280;
  --ads-primary: #0a66c2;
  --ads-success: #16a34a;
  --ads-warning: #d97706;
  --ads-danger: #dc2626;
  --ads-radius: 10px;
}
```

Alterando tema via `ThemeService`:

```ts
this.theme.setTheme('neon'); // aplica tema neon globalmente
```

---

## 🧩 Componentes disponíveis

### **Styles**
- 🎨 Cores (tokens)
- 🧑‍🎨 Temas
- 🔠 Tipografia

### **Buttons**
- `AnimaxButtonComponent`
- `AnimaxIconButtonComponent`

### **Layout**
- `AnimaxBadgeComponent`
- `AnimaxCardComponent`

### **Forms**
- `AnimaxInputComponent`
- `AnimaxSelectComponent`
- `AnimaxCheckboxComponent`
- `AnimaxSwitchComponent`
- `AnimaxRadioGroupComponent`
- `AnimaxDatePickerComponent`

### **Feedback**
- `AnimaxAlertComponent`
- `AnimaxLoaderComponent`
- `AnimaxProgressBarComponent`

### **Data**
- `AnimaxTableComponent`

### **Navigation**
- `AnimaxTabsComponent`

### **Overlay**
- `AnimaxModalComponent`
- `AnimaxTooltipComponent`

---

## 📘 Documentação no Storybook

Execute o Storybook localmente para visualizar todos os componentes e temas:

```bash
npm run storybook
```

Ou gere a documentação estática:

```bash
npm run build-storybook
```

---

## 🧪 Exemplo de uso com temas

```html
<body class="ads-theme-base theme--saiyan">
  <app-root></app-root>
</body>
```

```ts
// alterna tema dinamicamente
themeService.setTheme('dark');
```

---

## 🧱 Estrutura do Projeto

```
animax-design-system/
├── src/
│   ├── buttons/
│   ├── forms/
│   ├── layout/
│   ├── feedback/
│   ├── data/
│   ├── navigation/
│   ├── overlay/
│   ├── styles/
│   └── public-api.ts
├── storybook/
│   ├── stories/
│   └── preview.ts
├── dist/
│   └── animax-design-system/
└── package.json
```

---

## 💬 Dicas

- Todos os componentes seguem o padrão **standalone** e **OnPush**.  
- Use `FormsModule` ou `ReactiveFormsModule` conforme o tipo de binding (`ngModel` ou `FormControl`).  
- É compatível com projetos **Angular 17+ com Signals**.  
- Os temas podem ser trocados sem rebuild, via `ThemeService` ou CSS classes.  
- Utilize as variáveis `--ads-*` para unificar spacing, cores e tipografia.

---

## 🧑‍💻 Contribuição

1. Clone o repositório  
2. Rode `npm install`  
3. Inicie o ambiente de docs:  
   ```bash
   npm run storybook
   ```  
4. Crie novos componentes dentro da estrutura modular  
5. Execute testes e build:
   ```bash
   npm run build
   ```
6. Publique:
   ```bash
   npm publish --access public
   ```

---

## 🧾 Changelog — v1.1.2 (2025)

### 🆕 Novidades
- Suporte completo ao **Angular 17+** e **TypeScript 5.3+**
- Novo **ThemeService** com alternância dinâmica (light, dark, neon)
- Adição de **AnimaxAlertComponent**
- `AnimaxSelectComponent` aprimorado com interface `UiOption`
- Compatibilidade total com **ReactiveFormsModule** e **ngModel**
- Tokens visuais refinados (`--ads-*`)
- Documentação revisada e reestilizada no Storybook

### 🧩 Ajustes
- Estrutura reorganizada (`src/` por domínios)
- Melhor exportação via `public-api.ts`
- Correções de compatibilidade de build (`ng-packagr` + CSS assets)
- Novos exemplos e templates Storybook

---

## 🏁 Licença

MIT © 2025 — **Animax Design System**  
Desenvolvido com 💖 por **Wellington Felipe**

> “O poder de um design épico nasce da harmonia entre código e imaginação.” 🌸
