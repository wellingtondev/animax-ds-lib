import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'animax-badge',
  standalone: true,
  imports: [CommonModule],
  template: `<span class="ui-badge" [class.primary]="variant==='primary'" [class.success]="variant==='success'" [class.warning]="variant==='warning'">{{ label }}</span>`,
  styles: [`
    .ui-badge { display:inline-block; padding:4px 8px; border-radius:8px; font-size:12px; font-weight:600; background:#e5e7eb; color:#111827; }
    .ui-badge.primary { background:#0a66c2; color:#fff; }
    .ui-badge.success { background:#16a34a; color:#fff; }
    .ui-badge.warning { background:#d97706; color:#fff; }
  `]
})
export class AnimaxBadgeComponent {
  @Input() label = '';
  @Input() variant: 'default'|'primary'|'success'|'warning' = 'default';
}
