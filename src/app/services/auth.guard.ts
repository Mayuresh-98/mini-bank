import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { BankService } from './bank.service';

export const authGuard: CanActivateFn = () => {
  const bankService = inject(BankService);
  const router = inject(Router);

  if (bankService.isLoggedIn()) {
    return true;
  } else {
    router.navigate(['/']);
    return false;
  }
};
