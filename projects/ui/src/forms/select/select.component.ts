import { CommonModule } from '@angular/common';
import { Component, forwardRef, Input, signal } from '@angular/core';
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';

export interface UiOption<T = any> {
  label: string;
  value: T;
  disabled?: boolean;
}

type Size = 'sm' | 'md' | 'lg';

@Component({
  selector: 'animax-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AnimaxSelectComponent),
      multi: true,
    },
  ],
  template: `
    <label *ngIf="label" class="ui-label">{{ label }}</label>

    <div class="ui-wrap"
         [class.ui-disabled]="disabled"
         [class.ui-invalid]="invalid"
         [attr.data-size]="size">
      <select class="ui-select"
              [disabled]="disabled"
              [ngModel]="value()"
              (ngModelChange)="onChange($event)">
        <option *ngIf="placeholder" [ngValue]="undefined" disabled selected hidden>
          {{ placeholder }}
        </option>

        <option *ngFor="let opt of normalizedOptions"
                [ngValue]="opt.value"
                [disabled]="opt.disabled">
          {{ opt.label }}
        </option>
      </select>
      <span class="ui-caret" aria-hidden="true">▾</span>
    </div>

    <small class="ui-hint" *ngIf="hint">{{ hint }}</small>
  `,
  // CSS puro usando os tokens do Animax (var(--ads-*))
  styles: [`
    :host { display: inline-block; width: 100%; }
    :host-context(.ads-theme-base) { /* garante que herdamos tokens */ }

    .ui-label {
      display: block;
      margin: 0 0 6px;
      font-weight: 600;
      color: var(--ads-text);
    }

    .ui-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
      width: 100%;
      background: var(--ads-surface);
      color: var(--ads-text);
      border: 1px solid var(--ads-border, color-mix(in oklab, var(--ads-text), transparent 85%));
      border-radius: var(--ads-radius, 10px);
      transition: border-color .15s ease, box-shadow .15s ease, background .15s ease;
    }

    .ui-wrap:hover:not(.ui-disabled) {
      border-color: color-mix(in oklab, var(--ads-text), transparent 70%);
    }

    .ui-wrap.ui-disabled {
      opacity: .6;
      cursor: not-allowed;
    }

    .ui-wrap.ui-invalid {
      border-color: var(--ads-danger, #dc2626);
      box-shadow: 0 0 0 2px color-mix(in oklab, var(--ads-danger), transparent 70%);
    }

    .ui-select {
      appearance: none;
      -webkit-appearance: none;
      background: transparent;
      color: inherit;
      border: 0;
      outline: 0;
      width: 100%;
      padding: 10px 36px 10px 12px; /* espaço pro caret */
      border-radius: inherit;
      font: inherit;
      line-height: 1.25;
    }

    .ui-select:focus-visible {
      box-shadow: 0 0 0 3px color-mix(in oklab, var(--ads-primary), transparent 75%);
      border-radius: inherit;
    }

    .ui-caret {
      position: absolute;
      right: 10px;
      pointer-events: none;
      opacity: .7;
    }

    .ui-hint {
      display: block;
      margin-top: 6px;
      color: var(--ads-muted, #6b7280);
      font-size: .875rem;
    }

    /* tamanhos */
    .ui-wrap[data-size="sm"] .ui-select { padding: 6px 30px 6px 10px; font-size: .875rem; }
    .ui-wrap[data-size="md"] .ui-select { padding: 10px 36px 10px 12px; font-size: 1rem; }
    .ui-wrap[data-size="lg"] .ui-select { padding: 14px 42px 14px 14px; font-size: 1.0625rem; }
  `]
})
export class AnimaxSelectComponent<T = any> implements ControlValueAccessor {
  /** Texto acima do select */
  @Input() label?: string;
  /** Placeholder exibido como primeira opção oculta */
  @Input() placeholder?: string;
  /** Texto auxiliar abaixo */
  @Input() hint?: string;
  /** Desabilita o controle */
  @Input() disabled = false;
  /** Estado inválido (para exibir borda/realce de erro) */
  @Input() invalid = false;
  /** Tamanho visual */
  @Input() size: Size = 'md';

  /** Aceita UiOption<T>[] **ou** string[]  */
  @Input() set options(value: Array<UiOption<T> | string>) {
    this.normalizedOptions = (value ?? []).map((it) =>
      typeof it === 'string' ? { label: it, value: it as unknown as T } : it
    );
  }
  /** Opções normalizadas */
  normalizedOptions: UiOption<T>[] = [];

  // valor interno usando signal (compat Angular 16+)
  private _value = signal<T | undefined>(undefined);
  value = this._value.asReadonly();

  private onChangeFn: (v: T | undefined) => void = () => {};
  private onTouchedFn: () => void = () => {};

  // CVA
  writeValue(v: T | undefined): void { this._value.set(v); }
  registerOnChange(fn: (v: T | undefined) => void): void { this.onChangeFn = fn; }
  registerOnTouched(fn: () => void): void { this.onTouchedFn = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; }

  onChange(v: T | undefined) {
    this._value.set(v);
    this.onChangeFn(v);
    this.onTouchedFn();
  }
}