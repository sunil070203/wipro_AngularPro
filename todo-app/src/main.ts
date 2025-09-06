  import { importProvidersFrom } from '@angular/core';
import { TodoListComponent } from './app/todo-list/todo-list.component';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));

import { HttpClientModule } from '@angular/common/http';

bootstrapApplication(TodoListComponent, {
  providers: [importProvidersFrom(HttpClientModule)],
});
