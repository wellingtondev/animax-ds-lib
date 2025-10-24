import { Component, Input, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({ selector:'animax-tooltip', standalone:true, imports:[CommonModule], template:`
<span class="animax-tooltip"><ng-content></ng-content><span *ngIf="show" class="bubble" [attr.data-pos]="position">{{text}}</span></span>` })
export class AnimaxTooltipComponent { @Input() text='Tooltip'; @Input() position:'top'|'bottom'='top'; @Input() trigger:'hover'|'click'='hover'; show=false;
  @HostListener('mouseenter') enter(){ if(this.trigger==='hover') this.show=true; }
  @HostListener('mouseleave') leave(){ if(this.trigger==='hover') this.show=false; }
  @HostListener('click') click(){ if(this.trigger==='click') this.show=!this.show; } }
