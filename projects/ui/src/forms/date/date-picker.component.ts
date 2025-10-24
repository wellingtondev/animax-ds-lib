import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, HostListener, Input, OnInit, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'animax-date-picker',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="animax-date">
    <label *ngIf="label" class="animax-label">{{label}}</label>
    <div class="field" (click)="toggle()" [class.open]="open">
      <input class="animax-input display" [value]="displayValue" readonly [placeholder]="placeholder"/>
      <button class="animax-btn icon" type="button" aria-label="Abrir calendário">📅</button>
    </div>

    <div class="panel" *ngIf="open" #panel>
      <div class="panel-header">
        <button type="button" class="nav" (click)="prevMonth()">‹</button>
        <div class="month">{{ monthNames[currentMonth] }} {{ currentYear }}</div>
        <button type="button" class="nav" (click)="nextMonth()">›</button>
      </div>

      <div class="weekdays">
        <span *ngFor="let d of week">{{d}}</span>
      </div>

      <div class="grid">
        <button
          *ngFor="let day of calendarDays"
          type="button"
          class="cell"
          [class.muted]="day.muted"
          [class.selected]="isSelected(day.date)"
          (click)="select(day.date)">
          {{ day.date.getDate() }}
        </button>
      </div>
    </div>
  </div>
  `,
  styles: [`
    :host { display:block; }
    .field { display:flex; gap:8px; align-items:center; position:relative; }
    .field .display { flex:1; cursor:pointer; }
    .field .icon { padding:8px 10px; }
    .panel {
      margin-top: 8px; background: var(--ads-surface); color: var(--ads-text);
      border-radius: var(--ads-radius); box-shadow: var(--ads-shadow); padding: 12px;
      width: 280px; z-index: 20;
    }
    .panel-header { display:flex; justify-content:space-between; align-items:center; margin-bottom: 8px; }
    .nav { background: transparent; color: var(--ads-text); border: 1px solid rgba(255,255,255,.15);
           border-radius: 8px; padding: 4px 8px; cursor: pointer; }
    .month { font-weight:700; }
    .weekdays { display:grid; grid-template-columns: repeat(7, 1fr); gap:4px; color: var(--ads-muted); font-size:12px; margin: 6px 0; text-align:center; }
    .grid { display:grid; grid-template-columns: repeat(7, 1fr); gap:6px; }
    .cell {
      background: var(--ads-surface-2); color: var(--ads-text);
      border: 1px solid rgba(255,255,255,.06); border-radius: 8px; padding: 6px 0;
    }
    .cell:hover { box-shadow: var(--ads-ring); }
    .cell.muted { opacity: .45; }
    .cell.selected { outline: 2px solid var(--ads-accent); }
  `]
})
export class AnimaxDatePickerComponent implements OnInit {
  @Input() label?: string;
  @Input() placeholder = 'Selecione uma data';
  @Input() value?: Date | null;
  @Output() valueChange = new EventEmitter<Date | null>();

  open = false;
  currentYear: number = new Date().getFullYear();
  currentMonth: number = new Date().getMonth();
  calendarDays: { date: Date, muted: boolean }[] = [];

  week = ['D','S','T','Q','Q','S','S'];
  monthNames = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];

  @ViewChild('panel') panelRef?: ElementRef<HTMLDivElement>;

  ngOnInit() { this.buildCalendar(); }

  toggle(){ this.open = !this.open; }
  @HostListener('document:click', ['$event'])
  closeOnOutside(e: MouseEvent){
    if(!this.open) return;
    const panel = this.panelRef?.nativeElement;
    const within = panel?.contains(e.target as Node) || (e.target as HTMLElement).closest('animax-date-picker');
    if(!within) this.open = false;
  }

  buildCalendar() {
    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
    const start = new Date(firstDay);
    const startDay = start.getDay(); // 0 dom .. 6 sab
    start.setDate(start.getDate() - startDay);

    this.calendarDays = [];
    for(let i=0;i<42;i++){
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const muted = d.getMonth() !== this.currentMonth;
      this.calendarDays.push({ date: d, muted });
    }
  }
  prevMonth(){ if(this.currentMonth===0){ this.currentMonth=11; this.currentYear--; } else this.currentMonth--; this.buildCalendar(); }
  nextMonth(){ if(this.currentMonth===11){ this.currentMonth=0; this.currentYear++; } else this.currentMonth++; this.buildCalendar(); }

  select(d: Date){ this.value = new Date(d.getFullYear(), d.getMonth(), d.getDate()); this.valueChange.emit(this.value); this.open=false; }
  isSelected(d: Date){ return !!this.value && d.toDateString() === this.value.toDateString(); }

  get displayValue(){
    if(!this.value) return '';
    const dd = String(this.value.getDate()).padStart(2,'0');
    const mm = String(this.value.getMonth()+1).padStart(2,'0');
    const yyyy = this.value.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }
}
