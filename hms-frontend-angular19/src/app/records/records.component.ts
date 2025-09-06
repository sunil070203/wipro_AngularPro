import { Component, OnInit } from '@angular/core';
import { RecordsService } from '../core/records.service';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-records',
  template: `
  <div>
    <h3>Medical Records</h3>
    <div *ngIf="records?.length; else none">
      <div *ngFor="let r of records" class="card mb-2 p-2">
        <strong>{{r.title}}</strong>
        <div>{{r.note}}</div>
        <small class="text-muted">{{r.createdAt}}</small>
      </div>
    </div>
    <ng-template #none><p>No records found.</p></ng-template>
  </div>
  `
})
export class RecordsComponent implements OnInit {
  records:any[]=[]; user:any;
  constructor(private recordsSvc: RecordsService, private auth: AuthService){}
  ngOnInit(){ this.user = this.auth.getUser(); if(this.user) this.recordsSvc.getPatientRecords(this.user.id).subscribe({ next:(r:any)=> this.records = r || [], error:()=>{} }); }
}
