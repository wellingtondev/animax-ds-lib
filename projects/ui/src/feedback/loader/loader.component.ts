import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({ selector:'animax-loader', standalone:true, imports:[CommonModule],
template:`<div class="animax-loader" [style.width.px]="size" [style.height.px]="size"></div>` })
export class AnimaxLoaderComponent { @Input() size=40; }
