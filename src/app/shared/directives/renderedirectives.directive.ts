import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appRenderedirectives]'
})
export class RenderedirectivesDirective implements OnInit {

  constructor(

    private _eleref:ElementRef,
    private _renderer:Renderer2
  ) { }

ngOnInit(): void {
  this._renderer.setStyle(this._eleref.nativeElement,'background-color','blueviolet')
  this._renderer.setStyle(this._eleref.nativeElement,'color','black')
  this._renderer.setStyle(this._eleref.nativeElement,'padding','20px')
    this._eleref.nativeElement.style.border='3px dashed hotpink'
    // this.
  this._renderer.setStyle(this._eleref.nativeElement,'margin','20px')


  this._renderer.addClass(this._eleref.nativeElement,'alert')
  this._renderer.addClass(this._eleref.nativeElement,'alert-primary')
}

}

// by using classs 

@Directive({
  selector: '[appRenderedirectives1]'
})
export class RenderedirectivesDirective1 implements OnInit {

  constructor(

    private _eleref:ElementRef,
    private _renderer:Renderer2
  ) { }
  ngOnInit(): void {
    this._renderer.addClass(this._eleref.nativeElement,'alert')
    this._renderer.addClass(this._eleref.nativeElement,'alert-info')
    this._eleref.nativeElement.style.border='2px solid black'
  this._renderer.setStyle(this._eleref.nativeElement,'margin','20px')

    // this._eleref.nativeElement.style.borderLeft='5px solid skyblue'
    // this._eleref.nativeElement.style.borderTopLeftRadius='2px solid black'

    setTimeout(()=>{
       this._renderer.removeClass(this._eleref.nativeElement,'alert')
    this._renderer.removeClass(this._eleref.nativeElement,'alert-dark')
    this._eleref.nativeElement.style.border='2px dotted black'
  this._renderer.setStyle(this._eleref.nativeElement,'margin','20px')
  this._renderer.setStyle(this._eleref.nativeElement,'background-color','pink')
  this._renderer.setStyle(this._eleref.nativeElement,'padding','20px')

    },3000)
  }
}

// events tasks 

// event binding :-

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
    this._rendrer.setStyle(this._eleRef.nativeElement, 'padding', '10px');

  }

 
  @HostListener('mouseover')
  onmouseover(){
    // this._rendrer.setStyle(this._eleRef.nativeElement,"background-color","blueviolet")
// this.bgColor='blueviolet'
this.bgColor=this.hovercolor
  }

  @HostListener('mouseout')
  mouseout(){
    // this._rendrer.setStyle(this._eleRef.nativeElement,"background-color","pink")
// this.bgColor='pink'
this.bgColor=this.defaultcolor

  }
}
