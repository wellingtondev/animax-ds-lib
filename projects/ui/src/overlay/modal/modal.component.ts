import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({ selector:'animax-modal', standalone:true, imports:[CommonModule], template:`
<div *ngIf="open" class="animax-backdrop" (click)="backdropClose ? close() : null">
  <div class="animax-modal" (click)="$event.stopPropagation()">
    <div class="head"><div>{{title}}</div><button class="animax-btn" (click)="close()">Fechar</button></div>
    <div class="body"><ng-content></ng-content></div>
    <div class="foot" *ngIf="showFooter"><button class="animax-btn" (click)="confirm.emit()">Confirmar</button></div>
  </div>
</div>` })
export class AnimaxModalComponent {
  @Input() open=false; @Output() openChange=new EventEmitter<boolean>();
  @Input() title='Modal'; @Input() backdropClose=true; @Input() showFooter=false;
  @Output() confirm=new EventEmitter<void>(); close(){ this.open=false; this.openChange.emit(false); }
}
