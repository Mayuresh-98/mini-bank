import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BankService } from '../services/bank.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  pin = '';
  error = '';

  constructor(private bankService: BankService, private router: Router) {}

  onLogin() {
    if (this.bankService.checkPin(this.pin)) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error = 'Invalid PIN. Try again.';
    }
  }
}
