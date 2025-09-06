import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { AdminRoutingModule } from './modules/admin/admin-routing.module';
import { MaterialModule } from './material.module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink , AdminRoutingModule , MaterialModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'QUIZ-APPLICATION-UI';
}
