import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from "@angular/core";

@Directive({
  selector: '[appRendrercssHigh6]',
})
export class RendrercssHighDirective6 implements OnInit {


  @Input()   defaultcolor:string='blueviolet'
  @Input()  hovercolor:string='orange'

  @HostBinding('style.background-color')
  bgColor=this.defaultcolor
  constructor(private _rendrer: Renderer2, private _eleRef: ElementRef) {}
  ngOnInit(): void {
    // this._rendrer.setStyle(
    //   this._eleRef.nativeElement,
    //   'background-color',
    //   'pink'
    // );
    this.bgColor=this.defaultcolor
    this._rendrer.setStyle(this._eleRef.nativeElement, 'color', 'black');
    this._rendrer.setStyle(this._eleRef.nativeElement, 'padding', '20px');
    //  this._eleref.nativeElement.style.color='white'
    // this._eleref.nativeElement.style.padding='10px'
    this._rendrer.setStyle(this._eleRef.nativeElement, 'margin', '10px');
    this._rendrer.setStyle(this._eleRef.nativeElement, 'border', '3px solid black');

  }

 
  @HostListener('mouseover')
  onmouseover(){
    // this._rendrer.setStyle(this._eleRef.nativeElement,"background-color","blueviolet")
// this.bgColor='blueviolet'
this.bgColor=this.hovercolor
    this._rendrer.setStyle(this._eleRef.nativeElement, 'border', '3px solid grey');

  }

  @HostListener('mouseout')
  mouseout(){
    // this._rendrer.setStyle(this._eleRef.nativeElement,"background-color","pink")
// this.bgColor='pink'
this.bgColor=this.defaultcolor
    this._rendrer.setStyle(this._eleRef.nativeElement, 'border', '3px solid black');


  }
}
