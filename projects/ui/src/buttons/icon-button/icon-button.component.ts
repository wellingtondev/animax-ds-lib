import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'animax-button',
  standalone: true,
  imports: [CommonModule],
  host: { 'role': 'button' },
  template: `
    <button
      type="button"
      class="ui-icon-btn"
      [attr.aria-label]="ariaLabel || label || 'icon button'"
      [disabled]="disabled"
      (click)="clicked.emit($event)">
      <span class="ui-icon" aria-hidden="true"><ng-content></ng-content></span>
    </button>
  `,
  styles: [`
    .ui-icon-btn {
      display: inline-flex; align-items: center; justify-content: center;
      width: 36px; height: 36px; border-radius: 50%;
      border: none; background: #e7eef6; color: #0a66c2;
      cursor: pointer; transition: filter .15s ease-in-out;
    }
    .ui-icon-btn:hover { filter: brightness(.96); }
    .ui-icon-btn:disabled { opacity: .6; cursor: not-allowed; }
    .ui-icon { font-size: 18px; line-height: 1; }
  `]
})
export class AnimaxIconButtonComponent {
  @Input() ariaLabel?: string;
  @Input() label?: string;
  @Input() disabled = false;
  @Output() clicked = new EventEmitter<MouseEvent>();
}
