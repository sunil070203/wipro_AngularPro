import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PatientService {
  base = environment.api.patient;
  constructor(private http: HttpClient) {}
  register(payload:any){ return this.http.post(`${this.base}`, payload); }
  get(id:number){ return this.http.get(`${this.base}/${id}`); }
  search(q:any){ return this.http.get(`${this.base}?q=${q}`); }
}
