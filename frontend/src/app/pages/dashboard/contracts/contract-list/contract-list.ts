import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { DatePipe } from '@angular/common';
import { PATH } from '../../../../constants/path';
import { ContractService } from '../services/contract-service';
import { ErrorService } from '../../../../helper/error-service';
import { DESC_ACTION } from '../../../../constants/descAction';


@Component({
  selector: 'app-contract-list',
  imports: [RouterLink, RouterModule, DatePipe],
  templateUrl: './contract-list.html',
  styleUrl: './contract-list.scss',
})
export class ContractList implements OnInit{
  contractService: ContractService = inject(ContractService);
  router: Router = inject(Router);
  errorService: ErrorService = inject(ErrorService); //Permettra de récupérer les erreurs que le template devra afficher
  
  
  ngOnInit(): void {
    this.contractService.load.loadContractList();
  }

  onDelete(id: number, clientName: string): void{
    this.contractService.action.onAction(
    this.contractService.api.deleteContract(id),
    DESC_ACTION.delete,
    clientName,
    (): void => this.contractService.load.loadContractList(),
    this.router,
    `/${PATH.dashboard}/${PATH.contracts}`
    );
    console.log(this.contractService.load.contractList());
  };

  onRestore(id: number, clientName: string): void{
    this.contractService.action.onAction(
    this.contractService.api.restoreContract(id),
    DESC_ACTION.restore,
    clientName,
    (): void => this.contractService.load.loadContractList(),
    this.router,
    `/${PATH.dashboard}/${PATH.contracts}`
    );
    console.log(this.contractService.load.contractList())
  };
}
