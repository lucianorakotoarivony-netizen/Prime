import { Component, inject, OnInit } from '@angular/core';
import { ClientRevenueService } from '../services/client-revenue';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { ErrorService } from '../../../../helper/error-service';
import { DESC_ACTION } from '../../../../constants/descAction';
import { PATH } from '../../../../constants/path';
import { DecimalPipe } from '@angular/common';
import { PrimeService } from '../../Prime/prime-service';

@Component({
  selector: 'app-client-revenue-list',
  imports: [DecimalPipe, RouterLink, RouterModule],
  templateUrl: './client-revenue-list.html',
  styleUrl: './client-revenue-list.scss',
})
export class ClientRevenueList implements OnInit {
  clientRevenueService: ClientRevenueService = inject(ClientRevenueService);
  primeService: PrimeService = inject(PrimeService);
  router: Router = inject(Router);
  errorService: ErrorService = inject(ErrorService);

  ngOnInit(): void {
    this.clientRevenueService.load.loadClientRevenueList();
    this.primeService.load.loadPrimeList();
    
  }

  onDelete(id: number, clientName: string): void{
      this.clientRevenueService.action.onAction(
      this.clientRevenueService.api.deleteClientRevenue(id),
      DESC_ACTION.delete,
      clientName,
      (): void => this.clientRevenueService.load.loadClientRevenueList(),
      this.router,
      `/${PATH.dashboard}/${PATH.clientrevenues}`
      );
    };
  
    onRestore(id: number, clientName: string): void{
      this.clientRevenueService.action.onAction(
      this.clientRevenueService.api.restoreClientRevenue(id),
      DESC_ACTION.restore,
      clientName,
      (): void => this.clientRevenueService.load.loadClientRevenueList(),
      this.router,
      `/${PATH.dashboard}/${PATH.clientrevenues}`
      );
    };
}
