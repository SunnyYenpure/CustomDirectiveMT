import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[appCssHighliterdirective]'
})
export class CssHighliterdirectiveDirective implements OnInit {

  constructor(
    private _eleref:ElementRef,
  
  ) { }


  ngOnInit(): void {
    console.log('cssHighliterbind..!!!');
    this._eleref.nativeElement.style.backgroundColor='orange'
    this._eleref.nativeElement.style.color='white'
    this._eleref.nativeElement.style.padding='10px'
    this._eleref.nativeElement.style.border='3px solid black'
    
  }

}
