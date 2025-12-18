import { Component } from '@angular/core';
import { CustomCssDirective } from "./custom-css.directive";
import { HomeComponent } from "./home/home.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CustomCssDirective, HomeComponent],
  // templateUrl: './app.component.html',
  template:`
  <h1>Practice Angular Day2</h1>

  <h4>Class Binding :</h4>
  <p [style.color]="true?'red':'green'">Example of Class binding red colored.</p>

  <h4>Custom Css Directive :</h4>

  <p appCustomCss>Example of Custom Css Directive.(designed by customCss.directive.ts file)</p>

  <h4>Parent to child Communication (1 way) using Input-decorator and property binding</h4>

  <app-home [parentmsg]="appmsg" (msgEmit)="getmsg($event)"></app-home>

  <h4>Child to parent Communication (1 way) using Output-decorator and EventEmitter</h4>

  <p>Write On Home Component's text box and click send to get message into app Component(parent)</p>

  <h3 >Child's Emitted message : {{childmsg}}</h3>






  `,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'day2';
  appmsg = "Hello From parent";
  childmsg:String="";
  getmsg(m:String){
    this.childmsg=m;
  }

}
