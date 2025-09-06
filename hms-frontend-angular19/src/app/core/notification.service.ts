import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  base = environment.api.notification;
  constructor(private http: HttpClient) {}
  sendEmail(payload:any){ return this.http.post(`${this.base}/email`, payload); }
  sendSms(payload:any){ return this.http.post(`${this.base}/sms`, payload); }
}
