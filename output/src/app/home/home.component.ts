import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
 

  @Output() messageEvent= new EventEmitter<string>();
 
  messageXYZ="hello i am coming from from Child Component"
 
  sendMessage()
  {
    this.messageEvent.emit(this.messageXYZ);
}
}
