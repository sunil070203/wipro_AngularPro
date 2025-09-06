import { Component, OnInit } from '@angular/core';
import { DoctorService } from '../core/doctor.service';
import { AppointmentService } from '../core/appointment.service';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-appointment',
  template: `
  <div>
    <h3>Appointments</h3>
    <div *ngIf="doctors?.length">
      <label>Select Doctor</label>
      <select class="form-select mb-2" [(ngModel)]="selectedDoctor">
        <option *ngFor="let d of doctors" [ngValue]="d">{{d.name}} ({{d.specialty}})</option>
      </select>
      <button class="btn btn-primary mb-3" (click)="book()">Book Appointment</button>
    </div>
    <h5>Your Appointments</h5>
    <ul *ngIf="appointments?.length" class="list-group">
      <li *ngFor="let a of appointments" class="list-group-item">
        {{a.date}} - {{a.doctorName}} - {{a.status}}
      </li>
    </ul>
  </div>
  `
})
export class AppointmentComponent implements OnInit {
  doctors:any[] = []; selectedDoctor:any = null;
  appointments:any[] = [];
  user:any;
  constructor(private docSvc: DoctorService, private apptSvc: AppointmentService, private auth: AuthService){}
  ngOnInit(){
    this.user = this.auth.getUser();
    this.docSvc.list().subscribe({ next:(d:any)=> this.doctors = d || [], error:()=>{} });
    if(this.user) this.apptSvc.listForUser(this.user.id).subscribe({ next:(a:any)=> this.appointments = a || [], error:()=>{} });
  }
  book(){
    if(!this.selectedDoctor){ alert('select a doctor'); return; }
    const payload = { patientId: this.user.id, doctorId: this.selectedDoctor.id, date: new Date().toISOString() };
    this.apptSvc.book(payload).subscribe({ next:()=> { alert('Booked'); }, error:(e)=> alert('Error booking') });
  }
}
