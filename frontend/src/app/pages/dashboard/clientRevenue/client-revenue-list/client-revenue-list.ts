import { Component, inject, OnInit } from '@angular/core';
import { ClientRevenueService } from '../services/client-revenue';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { ErrorService } from '../../../../services/error-service';
import { DESC_ACTION } from '../../../../constants/descAction';
import { PATH } from '../../../../constants/path';
import { DecimalPipe } from '@angular/common';
import { PrimeService } from '../../Prime/prime-service';
import { ErrorMessage } from '../../../../constants/ErrorMessage';
import { ExtractorService } from '../../../../services/extractor-service';
import { PrimeResponse } from '../../../../models/site.models';
import { CONTRACT_FORM } from '../../../../constants/contract.form';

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
  extractorService: ExtractorService = inject(ExtractorService);

  ngOnInit(): void {
    this.clientRevenueService.load.loadClientRevenueList();
    this.primeService.load.loadPrimeList();
    this.clientRevenueService.coordinator.onInitForList().subscribe();
  };

  onDelete(id: number, clientName: string): void{
    const primeId: number = this.extractorService.extractValueFromList
                              (this.primeService.load.primeList(),
                              "id",
                              (p: PrimeResponse): boolean => p.clientRevenueId === id,
                              this.errorService.category.action,
                              ErrorMessage.nullOrUndefined);

    this.clientRevenueService.action.onAction(
    this.clientRevenueService.api.deleteClientRevenue(id),
    this.primeService.api.deletePrime(primeId),
    DESC_ACTION.delete,
    clientName,
    (): void => this.clientRevenueService.load.loadClientRevenueList(),
    `/${PATH.dashboard}/${PATH.clientrevenues}`
    );
  };
  
  onRestore(id: number, clientName: string): void{
    const primeId: number = this.extractorService.extractValueFromList
                              (this.primeService.load.primeList(),
                              "id",
                              (p: PrimeResponse): boolean => p.clientRevenueId === id,
                              this.errorService.category.action,
                              ErrorMessage.nullOrUndefined);
    this.clientRevenueService.action.onAction(
    this.clientRevenueService.api.restoreClientRevenue(id),
    this.primeService.api.restorePrime(primeId!),
    DESC_ACTION.restore,
    clientName,
    (): void => this.clientRevenueService.load.loadClientRevenueList(),
    `/${PATH.dashboard}/${PATH.clientrevenues}`
    );
  };
}
