import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DoctorService {
  base = environment.api.doctor;
  constructor(private http: HttpClient) {}
  list(){ return this.http.get(`${this.base}`); }
  schedule(doctorId:number){ return this.http.get(`${this.base}/${doctorId}/schedule`); }
}
