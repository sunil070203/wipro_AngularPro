import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Hello_world';

 anything:boolean = true;
 isHighLighted:boolean = true;
 isAnything:boolean= true;
  typedname: String | undefined;

 showname(value : String){  
  this.typedname =("Hello----->  ")+ value+"---"+ ("How are you ?");
 }
}
