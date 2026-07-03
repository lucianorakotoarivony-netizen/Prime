import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientRevenueUpdate } from './client-revenue-update';

describe('ClientRevenueUpdate', () => {
  let component: ClientRevenueUpdate;
  let fixture: ComponentFixture<ClientRevenueUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientRevenueUpdate],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientRevenueUpdate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
