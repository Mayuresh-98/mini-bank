import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BankService } from '../services/bank.service';

@Component({
  selector: 'app-operations',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './operations.component.html',
  styleUrls: ['./operations.component.css']
})
export class OperationsComponent {
  amount = 0;
  message = '';

  constructor(private bankService: BankService) {}

  deposit() {
    if (this.amount > 0) {
      this.bankService.deposit(this.amount);
      this.message = `Deposited ₹${this.amount}`;
    } else {
      this.message = 'Enter valid amount.';
    }
  }

  withdraw() {
    if (this.amount > 0) {
      const success = this.bankService.withdraw(this.amount);
      this.message = success
        ? `Withdrawn ₹${this.amount}`
        : 'Insufficient balance!';
    } else {
      this.message = 'Enter valid amount.';
    }
  }

  get currentBalance() {
    return this.bankService.getBalance();
  }
}
