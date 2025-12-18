import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appCustomCss]',
  standalone: true
})
export class CustomCssDirective {

  constructor(ele:ElementRef) {
    ele.nativeElement.style.color="green";
    ele.nativeElement.style.fontWeight="bold";
    ele.nativeElement.style.border="2px dotted green";
    ele.nativeElement.style.width="fit-content"
   }

}
