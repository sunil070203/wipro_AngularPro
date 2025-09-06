import { Component, signal } from '@angular/core';
import { MatInputModule } from "@angular/material/input";
import { MatCard } from "@angular/material/card";
import { MaterialModule } from "../../../material.module";

@Component({
  selector: 'app-login',
  imports: [MatInputModule, MatCard, MaterialModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
 hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
 

}
