import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContractUpdate } from './contract-update';

describe('ContractUpdate', () => {
  let component: ContractUpdate;
  let fixture: ComponentFixture<ContractUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContractUpdate],
    }).compileComponents();

    fixture = TestBed.createComponent(ContractUpdate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
