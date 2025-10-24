import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({ selector:'animax-card', standalone:true, imports:[CommonModule], template:`
<article class="animax-card">
  <header class="card-head" *ngIf="title">{{title}}</header>
  <section class="card-body"><ng-content></ng-content></section>
  <footer class="card-foot" *ngIf="footer"><ng-container [ngTemplateOutlet]="footer"></ng-container></footer>
</article>` })
export class AnimaxCardComponent { @Input() title?:string; @Input() footer?:any; }
