import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appCreditCard]',
})
export class CreditCardDirective {
  constructor() {}

  @HostListener('keyup', ['$event'])
  validcreditcard(eve: Event) {
    let inputcontrol = eve.target as HTMLInputElement;
    this.CreateErrorContainer(inputcontrol);

    let val: string = inputcontrol.value.trim().replace(/\s+/g, '');

    if (val.length > 16) {
      val = val.substring(0, 16);
    }

    if (/[^\d]/.test(val)) {
      inputcontrol.nextElementSibling?.classList.remove('d-none');
    } else {
      inputcontrol.nextElementSibling?.classList.add('d-none');
    }
    
    val = this.formatcreditcard(val);
    inputcontrol.value = val;
  }

  formatcreditcard(data: string) {
    let chunkedarr = [];
    for (let i = 0; i < data.length; i += 4) {
      chunkedarr.push(data.slice(i, i + 4));
    }
    return chunkedarr.join(' ');
  }

  CreateErrorContainer(control: HTMLInputElement) {
    let strong = document.createElement('strong');
    strong.className = 'd-none text-danger';
    strong.innerText = 'plz Enter Valid Details...!!!';
    control.parentElement?.append(strong);
  }
}
