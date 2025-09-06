import { Component, OnInit } from '@angular/core';
import { DoctorService } from '../core/doctor.service';
import { AuthService } from '../core/auth.service';
@Component({
  selector: 'app-doctor-dashboard',
  template: `
  <div>
    <h3>Doctor Dashboard</h3>
    <p>Welcome Dr. {{user?.name}}</p>
    <hr/>
    <h5>Today's Appointments</h5>
    <p>TODO: fetch and render doctor's appointments from AppointmentService.</p>
  </div>
  `
})
export class DoctorDashboardComponent implements OnInit {
  user:any;
  constructor(private doctorSvc: DoctorService, private auth: AuthService){}
  ngOnInit(){ this.user = this.auth.getUser(); }
}
