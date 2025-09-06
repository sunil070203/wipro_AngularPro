import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  tokenKey = 'hms_token';
  userKey = 'hms_user';

  constructor(private http: HttpClient) {}

  login(credentials: {username:string, password:string}) {
    return this.http.post<any>(`${environment.api.auth}/login`, credentials);
  }

  setSession(token:string, user:any) {
    localStorage.setItem(this.tokenKey, token);
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }

  getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  getUser() {
    const raw = localStorage.getItem(this.userKey);
    return raw ? JSON.parse(raw) : null;
  }

  isLoggedIn() {
    return !!this.getToken();
  }
}
