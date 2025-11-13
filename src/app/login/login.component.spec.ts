import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { Router } from '@angular/router';
import { BankService } from '../services/bank.service';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let bankService: jasmine.SpyObj<BankService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const bankSpy = jasmine.createSpyObj('BankService', ['checkPin']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: BankService, useValue: bankSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    bankService = TestBed.inject(BankService) as jasmine.SpyObj<BankService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to dashboard on valid PIN', () => {
    bankService.checkPin.and.returnValue(true);
    component.pin = '1234';
    component.onLogin();
    expect(router.navigate).toHaveBeenCalledWith(['/dashboard']);
  });

  it('should show error message on invalid PIN', () => {
    bankService.checkPin.and.returnValue(false);
    component.pin = '9999';
    component.onLogin();
    expect(component.error).toBe('Invalid PIN. Try again.');
  });
});
