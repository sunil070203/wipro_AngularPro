import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BillingService {
  base = environment.api.billing;
  constructor(private http: HttpClient) {}
  pay(payload:any){ return this.http.post(`${this.base}/pay`, payload); }
  invoices(userId:number){ return this.http.get(`${this.base}?userId=${userId}`); }
}
