import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({ selector:'animax-alert', standalone:true, imports:[CommonModule], template:`
<div class="animax-alert" [ngClass]="variant"><ng-content></ng-content></div>` })
export class AnimaxAlertComponent { @Input() variant:'info'|'success'|'warning'|'danger'='info'; }
