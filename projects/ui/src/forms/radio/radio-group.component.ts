import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface UiRadioOption<T=any> { label: string; value: T; disabled?: boolean; }

@Component({
  selector: 'animax-radio-group',
  standalone: true,
  imports: [CommonModule],
  template: `
    <fieldset class="ui-radio-group">
      <legend *ngIf="label">{{ label }}</legend>
      <label *ngFor="let opt of options" class="item">
        <input type="radio" [name]="name" [value]="opt.value" [checked]="value===opt.value"
               (change)="select(opt.value)" [disabled]="opt.disabled || disabled">
        <span>{{ opt.label }}</span>
      </label>
    </fieldset>
  `,
  styles: [`
    .ui-radio-group { display:flex; gap:12px; flex-wrap:wrap; border:0; padding:0; }
    .ui-radio-group .item { display:inline-flex; gap:6px; align-items:center; }
    legend { font-weight:600; margin-bottom:6px; }
  `]
})
export class AnimaxRadioGroupComponent<T=any> {
  @Input() label?: string;
  @Input() name = 'ui-radio';
  @Input() options: UiRadioOption<T>[] = [];
  @Input() value?: T;
  @Input() disabled = false;
  @Output() valueChange = new EventEmitter<T>();

  select(v: T){ this.value = v; this.valueChange.emit(v); }
}
