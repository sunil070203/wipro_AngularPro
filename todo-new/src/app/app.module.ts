import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { TodoListComponent } from './todo-list/todo-list.component'; // standalone component

@NgModule({
  imports: [
    BrowserModule,
    TodoListComponent // import standalone component here only!
  ],
  bootstrap: [TodoListComponent] // or another component
})
export class AppModule { }
