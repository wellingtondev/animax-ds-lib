import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({ selector:'animax-checkbox', standalone:true, imports:[CommonModule], template:`
<label class="animax-checkbox"><input type="checkbox" [checked]="checked" (change)="toggle($event)"><span>{{label}}</span></label>` })
export class AnimaxCheckboxComponent { @Input() label='Aceito os termos'; @Input() checked=false; @Output() checkedChange=new EventEmitter<boolean>();
  toggle(e:Event){ this.checked=(e.target as HTMLInputElement).checked; this.checkedChange.emit(this.checked); } }
