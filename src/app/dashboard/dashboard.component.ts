import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BankService } from '../services/bank.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  balance = 0;

  constructor(private bankService: BankService, private router: Router) {
    this.balance = this.bankService.getBalance();
  }

  goToOperations() {
    this.router.navigate(['/operations']);
  }

  logout() {
    this.bankService.logout();
    this.router.navigate(['/']);
  }

}
