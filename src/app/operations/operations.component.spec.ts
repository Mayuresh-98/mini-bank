import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OperationsComponent } from './operations.component';
import { BankService } from '../services/bank.service';

describe('OperationsComponent', () => {
  let component: OperationsComponent;
  let fixture: ComponentFixture<OperationsComponent>;
  let bankService: jasmine.SpyObj<BankService>;

  beforeEach(async () => {
    const bankSpy = jasmine.createSpyObj('BankService', ['deposit', 'withdraw', 'getBalance']);

    await TestBed.configureTestingModule({
      imports: [OperationsComponent],
      providers: [{ provide: BankService, useValue: bankSpy }]
    }).compileComponents();

    fixture = TestBed.createComponent(OperationsComponent);
    component = fixture.componentInstance;
    bankService = TestBed.inject(BankService) as jasmine.SpyObj<BankService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call deposit on valid amount', () => {
    component.amount = 100;
    component.deposit();
    expect(bankService.deposit).toHaveBeenCalledWith(100);
  });

  it('should show message for invalid deposit amount', () => {
    component.amount = 0;
    component.deposit();
    expect(component.message).toBe('Enter valid amount.');
  });

  it('should call withdraw when amount valid', () => {
    component.amount = 50;
    bankService.withdraw.and.returnValue(true);
    component.withdraw();
    expect(bankService.withdraw).toHaveBeenCalledWith(50);
  });

  it('should show message for insufficient funds', () => {
    component.amount = 2000;
    bankService.withdraw.and.returnValue(false);
    component.withdraw();
    expect(component.message).toBe('Insufficient balance!');
  });
});
