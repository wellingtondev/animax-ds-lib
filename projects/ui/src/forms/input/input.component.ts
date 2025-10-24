import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'animax-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <label *ngIf="label" class="ui-label">{{ label }}</label>
    <input
      class="ui-input"
      [type]="type"
      [placeholder]="placeholder"
      [disabled]="disabled"
      [(ngModel)]="value"
      (ngModelChange)="changed.emit($event)"
    />
    <small class="ui-hint" *ngIf="hint">{{ hint }}</small>
    <small class="ui-error" *ngIf="error">{{ error }}</small>
  `,
  styles: [`
    .ui-label { display:block; margin-bottom: 6px; font-weight:500; }
    .ui-input {
      width:100%; border:1px solid #d1d5db; border-radius: 8px; padding: 8px 12px;
      outline: none;
    }
    .ui-input:focus { border-color:#0a66c2; box-shadow: 0 0 0 3px rgba(10,102,194,.15); }
    .ui-hint { color:#6b7280; }
    .ui-error { color:#dc2626; }
  `]
})
export class AnimaxInputComponent {
  @Input() label?: string;
  @Input() placeholder?: string;
  @Input() hint?: string;
  @Input() error?: string;
  @Input() type: 'text'|'email'|'password' = 'text';
  @Input() disabled = false;

  @Input() value: string = '';
  @Output() changed = new EventEmitter<string>();
}
