import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({ selector:'animax-image', standalone:true, imports:[CommonModule], template:`
<figure class="animax-imgslot" [style.aspectRatio]="ratio">
  <img *ngIf="src" [src]="src" [alt]="alt" (error)="src=null">
  <div class="overlay"><ng-content></ng-content></div>
</figure>` })
export class AnimaxImageSlotComponent { @Input() src:string|null=null; @Input() alt=''; @Input() ratio='16 / 9'; }
