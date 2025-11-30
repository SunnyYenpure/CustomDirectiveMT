import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appToLowercase]',
})
export class ToLowercaseDirective {
  constructor(private _eleref: ElementRef, private renderer: Renderer2) {}

  @HostListener('keyup')
  onsearch() {
   let val:string=this.renderer.selectRootElement(this._eleref.nativeElement).value
    console.log(val)
    this.renderer.selectRootElement(this._eleref.nativeElement).value=val.toLowerCase()
     this.renderer.setStyle(this._eleref.nativeElement, 'color', 'black');
     this.renderer.setStyle(this._eleref.nativeElement, 'background-color', '#FFFDD0');
    this.renderer.setStyle(this._eleref.nativeElement, 'padding', '20px');
  }
}
