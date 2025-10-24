import { Directive, HostListener, Input } from '@angular/core';
@Directive({ selector:'[animaxMask]', standalone:true })
export class AnimaxMaskDirective {
  @Input('animaxMask') mask='';
  @HostListener('input', ['$event']) onInput(e:Event){
    const el=e.target as HTMLInputElement; const digits=(el.value||'').replace(/\D+/g,'');
    if(!this.mask){ el.value=digits; return; }
    let i=0, out='';
    for(const ch of this.mask){ if(ch==='9'){ out += digits[i] ?? ''; i++; } else { out+=ch; } if(i>=digits.length) break; }
    el.value=out;
  }
}
