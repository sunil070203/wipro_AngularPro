import { Component, OnInit } from '@angular/core';
import { RecordsService } from '../core/records.service';
import { AuthService } from '../core/auth.service';
@Component({
  selector: 'app-patient-dashboard',
  template: `
  <div>
    <h3>Patient Dashboard</h3>
    <p>Welcome, {{user?.name}}</p>
    <a routerLink="/appointments" class="btn btn-sm btn-outline-primary">Book/View Appointments</a>
    <a routerLink="/billing" class="btn btn-sm btn-outline-secondary">Billing</a>
    <hr/>
    <h5>Medical Records</h5>
    <div *ngIf="records?.length; else none">
      <ul class="list-group">
        <li *ngFor="let r of records" class="list-group-item">
          <strong>{{r.title}}</strong> — {{r.note}}
        </li>
      </ul>
    </div>
    <ng-template #none><p>No records found.</p></ng-template>
  </div>
  `
})
export class PatientDashboardComponent implements OnInit {
  user:any; records:any[] = [];
  constructor(private recordsSvc: RecordsService, private auth: AuthService){}
  ngOnInit(){ this.user = this.auth.getUser(); if(this.user) {
    this.recordsSvc.getPatientRecords(this.user.id).subscribe({ next:(r:any)=> this.records = r || [], error:()=>{} });
  }}
}
