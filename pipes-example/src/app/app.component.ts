import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Multipleof5Pipe } from './multipleof5.pipe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule , Multipleof5Pipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'pipes-example';
   name:string="SuNiL"
   num:number= 12345;
   percentage:number=77;


  //  person1 = {
  //   "name": "sunil",
  //   "Age": "23"
  //  }

   dob = new Date();
}
