# Documentação dos Componentes (estilo README/Swagger)

## Pacotes
- `@animax/ui/buttons`
- `@animax/ui/layout`
- `@animax/ui/forms`

> Todos os componentes são **standalone**. Importe-os diretamente no `imports` do seu componente/página.

---

## `@animax/ui/buttons`

### `ButtonComponent`

**Selector:** `<animax-button>`

**Inputs**
- `variant: 'primary' | 'secondary'` (default: `primary`)
- `disabled: boolean`

**Outputs**
- `clicked: EventEmitter<MouseEvent>`

**Exemplo de uso**
```html
<ui-button (clicked)="onSubmit()">Salvar</ui-button>
<ui-button variant="secondary" (clicked)="cancel()">Cancelar</ui-button>
```

---

## `@animax/ui/layout`

### `CardComponent`

**Selector:** `<animax-card>`

**Inputs**
- `title?: string`
- `padding: 'md' | 'lg'` (default: `md`)
- `footer?: boolean`

**Exemplo**
```html
<ui-card title="Cadastro" padding="lg">
  <div>Conteúdo...</div>
  <div footer>
    <button>Ok</button>
  </div>
</ui-card>
```

---

## `@animax/ui/forms`

### `TextFieldComponent`

**Selector:** `<animax-text-field>`

**Inputs**
- `id?: string`
- `label: string`
- `placeholder?: string`
- `type: 'text'|'email'|'password'` (default: `text`)
- `hint?: string`
- `disabled?: boolean`

**ControlValueAccessor**: funciona com `ReactiveFormsModule` ou `FormsModule`.

**Exemplo**
```html
<form [formGroup]="form">
  <ui-text-field label="Nome" formControlName="nome"></ui-text-field>
</form>
```

### `MaskedInputDirective`

**Selector:** `[uiMaskedInput]`

**Inputs**
- `uiMaskedInput: 'cpf'|'cnpj'|'tel'`

**Exemplo**
```html
<ui-text-field label="CPF" uiMaskedInput="cpf" formControlName="cpf"></ui-text-field>
```

---

## Exemplo de uso no MFE (standalone)

```ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { ButtonComponent } from '@animax/ui/buttons';
import { CardComponent } from '@animax/ui/layout';
import { TextFieldComponent, MaskedInputDirective } from '@animax/ui/forms';

@Component({
  standalone: true,
  selector: 'app-exemplo',
  template: \`
    <ui-card title="Cadastro" padding="lg">
      <form [formGroup]="form" class="grid">
        <ui-text-field label="Nome" formControlName="nome"></ui-text-field>
        <ui-text-field label="CPF" formControlName="cpf" uiMaskedInput="cpf"></ui-text-field>

        <div class="actions">
          <ui-button variant="secondary" (clicked)="cancel()">Cancelar</ui-button>
          <ui-button (clicked)="submit()">Salvar</ui-button>
        </div>
      </form>
    </ui-card>
  \`,
  imports: [
    CommonModule, ReactiveFormsModule,
    ButtonComponent, CardComponent, TextFieldComponent, MaskedInputDirective
  ]
})
export class ExemploComponent {
  form = new FormGroup({
    nome: new FormControl(''),
    cpf: new FormControl('')
  });
  cancel() {}
  submit() { console.log(this.form.value); }
}
```
