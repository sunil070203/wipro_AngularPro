import { Component, OnInit } from '@angular/core';
import { BillingService } from '../core/billing.service';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-billing',
  template: `
  <div>
    <h3>Billing & Payments</h3>
    <button class="btn btn-success mb-2" (click)="pay()">Pay Sample Bill</button>
    <h5>Invoices</h5>
    <ul *ngIf="invoices?.length" class="list-group">
      <li *ngFor="let inv of invoices" class="list-group-item">
        Invoice #{{inv.id}} - ₹{{inv.amount}} - {{inv.status}}
      </li>
    </ul>
  </div>
  `
})
export class BillingComponent implements OnInit {
  invoices:any[] = []; user:any;
  constructor(private billing: BillingService, private auth: AuthService) {}
  ngOnInit(){ this.user = this.auth.getUser(); if(this.user) this.billing.invoices(this.user.id).subscribe({ next:(r:any)=> this.invoices = r || [], error:()=>{} }); }
  pay(){ const payload = { userId: this.user.id, amount: 1000 }; this.billing.pay(payload).subscribe({ next:()=> alert('Payment succeeded'), error:()=> alert('Payment failed') }); }
}
