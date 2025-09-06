import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-login',
  template: `
  <div class="card p-3">
    <h3>Login</h3>
    <form (ngSubmit)="onSubmit()" #f="ngForm">
      <div class="mb-2">
        <input name="username" [(ngModel)]="credentials.username" class="form-control" placeholder="username" required />
      </div>
      <div class="mb-2">
        <input name="password" [(ngModel)]="credentials.password" type="password" class="form-control" placeholder="password" required />
      </div>
      <button class="btn btn-primary" [disabled]="loading">Login</button>
    </form>
    <div *ngIf="error" class="text-danger mt-2">{{error}}</div>
  </div>
  `
})
export class LoginComponent {
  credentials = { username: '', password: '' };
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.loading = true;
    this.error = '';
    this.auth.login(this.credentials).subscribe({
      next: (res:any) => {
        // expecting { token, user }
        this.auth.setSession(res.token, res.user);
        this.loading = false;
        // route based on role
        const role = res.user?.role || 'patient';
        if (role === 'doctor') this.router.navigate(['/doctor']);
        else if (role === 'admin') this.router.navigate(['/admin']);
        else this.router.navigate(['/patient']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Login failed';
      }
    });
  }
}
