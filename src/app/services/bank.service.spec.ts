import { BankService } from './bank.service';

describe('BankService', () => {
  let service: BankService;

  beforeEach(() => {
    service = new BankService();
  });

  it('should create service', () => {
    expect(service).toBeTruthy();
  });

  it('should validate correct PIN', () => {
    expect(service.checkPin('1234')).toBeTrue();
  });

  it('should reject wrong PIN', () => {
    expect(service.checkPin('9999')).toBeFalse();
  });

  it('should deposit money correctly', () => {
    const initial = service.getBalance();
    service.deposit(200);
    expect(service.getBalance()).toBe(initial + 200);
  });

  it('should withdraw money correctly if balance is sufficient', () => {
    service.deposit(500);
    const initial = service.getBalance();
    const success = service.withdraw(300);
    expect(success).toBeTrue();
    expect(service.getBalance()).toBe(initial - 300);
  });

  it('should not allow withdraw if insufficient balance', () => {
    const balance = service.getBalance();
    const success = service.withdraw(balance + 1000);
    expect(success).toBeFalse();
  });

  it('should manage login and logout state', () => {
    service.checkPin('1234');
    expect(service.isLoggedIn()).toBeTrue();
    service.logout();
    expect(service.isLoggedIn()).toBeFalse();
  });
});
