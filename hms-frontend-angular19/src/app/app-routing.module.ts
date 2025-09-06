import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { PatientDashboardComponent } from './patient/patient-dashboard.component';
import { DoctorDashboardComponent } from './doctor/doctor-dashboard.component';
import { AdminDashboardComponent } from './admin/admin-dashboard.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { BillingComponent } from './billing/billing.component';
import { RecordsComponent } from './records/records.component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'login', component: LoginComponent },
  { path: 'patient', component: PatientDashboardComponent },
  { path: 'doctor', component: DoctorDashboardComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'appointments', component: AppointmentComponent },
  { path: 'billing', component: BillingComponent },
  { path: 'records', component: RecordsComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
