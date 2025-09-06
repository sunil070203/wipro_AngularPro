import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class RecordsService {
  base = environment.api.records;
  constructor(private http: HttpClient) {}
  getPatientRecords(patientId:number){ return this.http.get(`${this.base}?patientId=${patientId}`); }
  addRecord(payload:any){ return this.http.post(`${this.base}`, payload); }
}
