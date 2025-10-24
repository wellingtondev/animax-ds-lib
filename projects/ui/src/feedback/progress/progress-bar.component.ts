import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({ selector:'animax-progress', standalone:true, imports:[CommonModule],
template:`<div class="animax-progress"><div class="bar" [style.width.%]="clamped"></div></div>` })
export class AnimaxProgressBarComponent implements OnChanges {
  @Input() value=0; clamped=0; ngOnChanges(){ this.clamped=Math.max(0,Math.min(100,this.value)); }
}
