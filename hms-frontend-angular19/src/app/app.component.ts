import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  template: `
  <div class="container">
    <nav class="navbar navbar-expand-lg navbar-light bg-light mb-3">
      <a class="navbar-brand" href="#">HMS</a>
      <div class="collapse navbar-collapse">
        <ul class="navbar-nav me-auto">
          <li class="nav-item"><a class="nav-link" routerLink="/">Home</a></li>
        </ul>
        <ul class="navbar-nav">
          <li class="nav-item"><a class="nav-link" routerLink="/login">Login</a></li>
        </ul>
      </div>
    </nav>
    <router-outlet></router-outlet>
  </div>
  `
})
export class AppComponent {}
