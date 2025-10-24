import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export interface AnimaxColumn { key: string; label: string; width?: string; sortable?: boolean; align?: 'left'|'center'|'right'; }
type Row = Record<string, any>;

@Component({
  selector: 'animax-table',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="table-wrapper animax-surface">
    <table>
      <thead>
        <tr>
          <th *ngFor="let c of columns"
              [style.width]="c.width || 'auto'"
              [class.clickable]="c.sortable"
              (click)="c.sortable && toggleSort(c.key)">
            <span>{{c.label}}</span>
            <span class="sort" *ngIf="c.sortable">
              <span [class.active]="sort?.key===c.key && sort?.dir==='asc'">▲</span>
              <span [class.active]="sort?.key===c.key && sort?.dir==='desc'">▼</span>
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let row of sortedData; let i = index" [class.striped]="striped && i % 2 === 1">
          <td *ngFor="let c of columns" [class.right]="c.align==='right'" [class.center]="c.align==='center'">
            {{ row[c.key] }}
          </td>
        </tr>
        <tr *ngIf="sortedData.length === 0">
          <td [attr.colspan]="columns.length" class="empty">Sem dados</td>
        </tr>
      </tbody>
    </table>
  </div>
  `,
  styles: [`
    .table-wrapper { padding: 12px; }
    table { width:100%; border-collapse: collapse; }
    thead th {
      text-align: left; color: var(--ads-muted); font-weight: 700; padding: 10px 8px;
      position: sticky; top: 0; background: var(--ads-surface);
      border-bottom: 1px solid rgba(255,255,255,.08);
    }
    thead th.clickable { cursor: pointer; user-select: none; }
    thead th .sort { margin-left: 6px; font-size: 10px; opacity: .6; }
    thead th .sort .active { opacity: 1; color: var(--ads-accent); }
    tbody td { padding: 10px 8px; border-bottom: 1px solid rgba(255,255,255,.06); color: var(--ads-text); }
    tbody tr.striped td { background: var(--ads-surface-2); }
    td.right { text-align: right; } td.center { text-align: center; }
    .empty { text-align: center; color: var(--ads-muted); padding: 24px 0; }
  `]
})
export class AnimaxTableComponent {
  @Input() columns: AnimaxColumn[] = [];
  @Input() data: Row[] = [];
  @Input() striped = true;

  sort: { key: string, dir: 'asc'|'desc' } | null = null;

  get sortedData(){
    if(!this.sort) return this.data;
    const { key, dir } = this.sort;
    return [...this.data].sort((a,b)=>{
      const av = a[key]; const bv = b[key];
      if(av == null && bv == null) return 0;
      if(av == null) return dir==='asc' ? -1 : 1;
      if(bv == null) return dir==='asc' ? 1 : -1;
      if(typeof av === 'number' && typeof bv === 'number') return dir==='asc' ? av-bv : bv-av;
      return dir==='asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
  }

  toggleSort(key: string){
    if(this.sort?.key !== key){ this.sort = { key, dir: 'asc' }; return; }
    this.sort = { key, dir: this.sort.dir === 'asc' ? 'desc' : 'asc' };
  }
}
