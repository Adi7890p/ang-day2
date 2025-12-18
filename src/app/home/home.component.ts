import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  // templateUrl: './home.component.html',
  template:`
  <div>
    <h5>Home Component</h5>
    <h6>Parent Message: {{parentmsg}}</h6>

    <hr>
    <input type="text" #text placeholder="Write msg for parent"><br><br>
    <button (click)="msgEmitter(text.value)">Send to App(Parent)</button>
  </div>
    
  `,
  styleUrl: './home.component.css'
})
export class HomeComponent {
  @Input() parentmsg:String="";

  @Output() msgEmit = new EventEmitter<String>();

  msgEmitter(m:string){
    this.msgEmit.emit(m);
  }

}
