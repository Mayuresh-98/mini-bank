import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { BankService } from '../services/bank.service';
import { Router } from '@angular/router';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let bankService: jasmine.SpyObj<BankService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const bankSpy = jasmine.createSpyObj('BankService', ['getBalance', 'logout']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        { provide: BankService, useValue: bankSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    bankService = TestBed.inject(BankService) as jasmine.SpyObj<BankService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should get current balance from service', () => {
    bankService.getBalance.and.returnValue(2000);
    component = new DashboardComponent(bankService, router);
    expect(component.balance).toBe(2000);
  });

  it('should navigate to operations', () => {
    component.goToOperations();
    expect(router.navigate).toHaveBeenCalledWith(['/operations']);
  });

  it('should logout and navigate to login', () => {
    component.logout();
    expect(bankService.logout).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });
});
