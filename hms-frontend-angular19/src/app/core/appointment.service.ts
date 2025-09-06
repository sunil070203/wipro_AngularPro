import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  base = environment.api.appointment;
  constructor(private http: HttpClient) {}
  book(payload:any){ return this.http.post(`${this.base}`, payload); }
  listForUser(userId:number){ return this.http.get(`${this.base}?userId=${userId}`); }
}
