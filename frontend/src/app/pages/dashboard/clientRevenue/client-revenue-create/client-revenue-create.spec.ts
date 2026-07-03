import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientRevenueCreate } from './client-revenue-create';

describe('ClientRevenueCreate', () => {
  let component: ClientRevenueCreate;
  let fixture: ComponentFixture<ClientRevenueCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientRevenueCreate],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientRevenueCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
