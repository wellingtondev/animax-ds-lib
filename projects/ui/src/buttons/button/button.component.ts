import { CommonModule } from '@angular/common';
import { Component, Input, HostBinding } from '@angular/core';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize    = 'sm' | 'md' | 'lg';
type ButtonType    = 'button' | 'submit' | 'reset';

@Component({
  standalone: true,
  selector: 'animax-button',
  imports: [CommonModule],
  styles: [`
    :host { display:inline-block; }

    .animax-btn {
      --btn-bg: var(--ads-primary, #0a66c2);
      --btn-fg: var(--ads-on-primary, #fff);
      --btn-bg-hover: color-mix(in srgb, var(--btn-bg), black 8%);
      --btn-bg-active: color-mix(in srgb, var(--btn-bg), black 16%);
      --btn-border: transparent;

      appearance: none;
      user-select: none;
      border: 1px solid var(--btn-border);
      background: var(--btn-bg);
      color: var(--btn-fg);
      border-radius: var(--ads-radius, 8px);
      font-weight: 600;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      transition: background-color .15s ease, border-color .15s ease, transform .02s ease;
    }

    .animax-btn:focus-visible { outline: 2px solid color-mix(in srgb, var(--btn-bg), white 40%); outline-offset: 2px; }
    .animax-btn:hover:not(:disabled) { background: var(--btn-bg-hover); }
    .animax-btn:active:not(:disabled) { background: var(--btn-bg-active); transform: translateY(1px); }
    .animax-btn:disabled { opacity:.6; cursor:not-allowed; }

    /* sizes */
    .sm  { padding: 8px 12px;  font-size: 12px; }
    .md  { padding: 10px 16px; font-size: 14px; }
    .lg  { padding: 12px 20px; font-size: 16px; }

    /* variants mapped to tokens */
    .primary  { --btn-bg: var(--ads-primary, #0a66c2); --btn-fg: var(--ads-on-primary, #fff); }
    .secondary{
      --btn-bg: var(--ads-surface, #111827);
      --btn-fg: var(--ads-text, #e5e7eb);
      --btn-border: color-mix(in srgb, var(--btn-bg), white 15%);
    }
    .ghost {
      --btn-bg: transparent;
      --btn-fg: var(--ads-primary, #0a66c2);
      --btn-border: color-mix(in srgb, var(--ads-primary, #0a66c2), white 60%);
    }
    .danger { --btn-bg: var(--ads-danger, #dc2626); --btn-fg: #fff; }

    /* loading spinner */
    .spinner {
      width: 1em; height: 1em; border-radius: 50%;
      border: 2px solid color-mix(in srgb, currentColor, transparent 70%);
      border-top-color: currentColor;
      animation: spin .8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .icon {
      width: 1.1em; height: 1.1em; display:inline-flex; align-items:center; justify-content:center;
    }
  `],
  template: `
    <button
      class="animax-btn {{variant}} {{size}}"
      [disabled]="disabled || loading"
      [attr.type]="type"
      [attr.aria-busy]="loading"
      [attr.aria-disabled]="disabled || loading ? true : null">

      <span *ngIf="loading" class="spinner" aria-hidden="true"></span>

      <span *ngIf="iconLeft && !loading" class="icon" [innerHTML]="iconLeft"></span>

      <ng-content></ng-content>

      <span *ngIf="iconRight && !loading" class="icon" [innerHTML]="iconRight"></span>
    </button>
  `
})
export class AnimaxButtonComponent {
  /** visual */
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';

  /** behavior */
  @Input() disabled = false;
  @Input() loading  = false;
  @Input() type: ButtonType = 'button';

  /** opcional: inline SVGs (como string) */
  @Input() iconLeft?: string;
  @Input() iconRight?: string;

  /** tema da página (facilita theming por host) */
  @HostBinding('class.animax-theme-base') base = true;
}