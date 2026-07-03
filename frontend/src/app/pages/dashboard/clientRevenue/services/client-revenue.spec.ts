import { TestBed } from '@angular/core/testing';

import { ClientRevenueService } from './client-revenue';

describe('ClientRevenue', () => {
  let service: ClientRevenueService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ClientRevenueService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
