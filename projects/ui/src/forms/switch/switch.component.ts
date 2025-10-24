import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'animax-switch',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button type="button" class="ui-switch" [attr.aria-pressed]="checked" (click)="toggle()" [disabled]="disabled">
      <span class="knob" [attr.data-on]="checked"></span>
    </button>
  `,
  styles: [`
    .ui-switch { width:42px; height:24px; border-radius:999px; border:none; background:#e5e7eb; position:relative; padding:2px; cursor:pointer; }
    .ui-switch[aria-pressed="true"] { background:#0a66c2; }
    .ui-switch:disabled { opacity:.6; cursor:not-allowed; }
    .knob { position:absolute; top:2px; left:2px; width:20px; height:20px; border-radius:50%; background:#fff; transition:left .15s ease-in-out; }
    .knob[data-on="true"] { left:20px; }
  `]
})
export class AnimaxSwitchComponent {
  @Input() checked = false;
  @Input() disabled = false;
  @Output() checkedChange = new EventEmitter<boolean>();
  toggle(){ this.checked = !this.checked; this.checkedChange.emit(this.checked); }
}
