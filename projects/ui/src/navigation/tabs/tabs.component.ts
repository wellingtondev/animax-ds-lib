import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({ selector:'animax-tabs', standalone:true, imports:[CommonModule], template:`
<div class="animax-tabs">
  <div class="tablist">
    <button *ngFor="let t of tabs; let i = index" class="tab" [class.active]="i===active" (click)="setActive(i)">{{t}}</button>
  </div>
  <div class="animax-surface" style="padding:16px; border-radius: var(--ads-radius);"><ng-content></ng-content></div>
</div>` })
export class AnimaxTabsComponent { @Input() tabs: string[]=['Tab 1','Tab 2']; @Input() active=0; @Output() activeChange=new EventEmitter<number>();
  setActive(i:number){ this.active=i; this.activeChange.emit(i); } }
