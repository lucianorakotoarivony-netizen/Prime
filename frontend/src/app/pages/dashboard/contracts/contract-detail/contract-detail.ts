import { Component, inject, OnInit, WritableSignal } from '@angular/core';
import { BaseDetail } from '../../../../../base-detail';
import { ContractResponse } from '../../../../models/site.models';
import { PATH } from '../../../../constants/path';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ContractService } from '../services/contract-service';
import { ErrorService } from '../../../../services/error-service';
import { DESC_ACTION } from '../../../../constants/descAction';
import { ClientRevenueService } from '../../clientRevenue/services/client-revenue';
import { PrimeService } from '../../Prime/prime-service';

@Component({
  selector: 'app-contract-detail',
  imports: [DatePipe, RouterLink, DecimalPipe],
  templateUrl: './contract-detail.html',
  styleUrl: './contract-detail.scss',
})
export class ContractDetail extends BaseDetail<ContractResponse> implements OnInit{
  contractService: ContractService = inject(ContractService);
  clientRevenueService: ClientRevenueService = inject(ClientRevenueService);
  primeService: PrimeService = inject(PrimeService);
  detailData: WritableSignal<ContractResponse | null> = this.contractService.load.contractDetail; 
  listData : WritableSignal<ContractResponse[]> = this.contractService.load.contractList;
  backRoute: string = `/${PATH.dashboard}/${PATH.contracts}`;
  errorService: ErrorService = inject(ErrorService); 

  loadDetail(id: string): void {
    this.contractService.load.loadContractDetail(id);
  }
  loadList(): void {
    this.contractService.load.loadContractList();
  }
  
  override ngOnInit(): void {
    super.ngOnInit();
    this.primeService.load.loadPrimeList();
    this.clientRevenueService.load.loadClientRevenueList();
  }
  
  onDelete(id: number, clientName: string): void {
    this.contractService.action.onAction(
      this.contractService.api.deleteContract(id),
      DESC_ACTION.delete,
      clientName,
      (): void => this.loadDetail(String(id)),
      this.router,
      `/${PATH.dashboard}/${PATH.contracts}`
    )
}

  onRestore(id: number, clientName: string): void{
    this.contractService.action.onAction(
    this.contractService.api.restoreContract(id),
    DESC_ACTION.restore,
    clientName,
    (): void => this.loadDetail(String(id)),
    this.router,
    `/${PATH.dashboard}/${PATH.contract(id)}`
    );
}
  /*clientRevenueOnDelete(id: number, clientName: string): void{
      this.clientRevenueService.action.onAction(
      this.clientRevenueService.api.deleteClientRevenue(id),
      DESC_ACTION.delete,
      clientName,
      (): void => this.clientRevenueService.load.loadClientRevenueList(),
      this.router,
      `/${PATH.dashboard}/${PATH.clientrevenues}`
      );
    };
  
    clientRevenueOnRestore(id: number, clientName: string): void{
      this.clientRevenueService.action.onAction(
      this.clientRevenueService.api.restoreClientRevenue(id),
      DESC_ACTION.restore,
      clientName,
      (): void => this.clientRevenueService.load.loadClientRevenueList(),
      this.router,
      `/${PATH.dashboard}/${PATH.clientrevenues}`
      );
    };*/
}
