import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientRevenueList } from './client-revenue-list';

describe('ClientRevenueList', () => {
  let component: ClientRevenueList;
  let fixture: ComponentFixture<ClientRevenueList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientRevenueList],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientRevenueList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
