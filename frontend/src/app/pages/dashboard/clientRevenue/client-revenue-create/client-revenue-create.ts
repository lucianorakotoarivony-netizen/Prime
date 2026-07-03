import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ClientRevenueService } from '../services/client-revenue';
import { ContractResponse, CreateClientRevenue } from '../../../../models/site.models';
import { ContractService } from '../../contracts/services/contract-service';
import { ErrorService } from '../../../../helper/error-service';

const CLIENT_REVENUE_FORM ={
    contractId: 'contractId',
    clientName: 'clientName',
} as const

@Component({
  selector: 'app-client-revenue-create',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './client-revenue-create.html',
  styleUrl: './client-revenue-create.scss',
})
export class ClientRevenueCreate implements OnInit{
  clientRevenueService: ClientRevenueService = inject(ClientRevenueService);
  contractService: ContractService = inject(ContractService);
  errorService: ErrorService = inject(ErrorService);

  onSubmit(): void {
    this.errorService.clearError(this.errorService.category.api);
    if (this.clientRevenueService.builder.clientRevenueForm.invalid) return;
    const formValue: CreateClientRevenue & {clientName: string | undefined} = 
      this.clientRevenueService.builder.clientRevenueForm.getRawValue();
    const {[CLIENT_REVENUE_FORM.clientName]:_, ... dto}: CreateClientRevenue & {clientName: string | undefined} = formValue;
    const contractId: number = 
      this.clientRevenueService.builder.clientRevenueForm.get(CLIENT_REVENUE_FORM.contractId)?.value;
    this.clientRevenueService
      .coordinator.createRevenueAndPrime(dto, contractId).subscribe(); 
  };

  onIdAssigned(): void{
    const contractId: number = this.clientRevenueService
                                    .builder
                                    .clientRevenueForm
                                    .get(CLIENT_REVENUE_FORM.contractId)?.value;

    const clientName: string | undefined = this.contractService
                                                .load
                                                .contractList()
                                                .find((c:ContractResponse): boolean =>
                                                  c.id === Number(contractId) && c.isActive === true)
                                                ?.clientName;

    this.clientRevenueService
      .builder
      .clientRevenueForm
      .get(CLIENT_REVENUE_FORM.clientName)
      ?.setValue(clientName);
  };

  onClientNameAssigned(){
    const clientName: string = this.clientRevenueService
                                  .builder
                                  .clientRevenueForm
                                  .get(CLIENT_REVENUE_FORM.clientName)
                                  ?.value;

    const contractId: number | undefined = this.contractService
                                            .load
                                            .contractList()
                                            .find((c:ContractResponse): boolean => 
                                              c.clientName === clientName && c.isActive === true)
                                            ?.id;
    this.clientRevenueService
      .builder
      .clientRevenueForm
      .get(CLIENT_REVENUE_FORM.contractId)
      ?.setValue(contractId);
  };

  ngOnInit(): void{
    this.errorService.clearError(this.errorService.category.api);
    this.clientRevenueService.builder.clientRevenueForm = this.clientRevenueService.builder.buildClientRevenueForm();
    this.clientRevenueService.coordinator.onInitForCreate().subscribe();
      }
}
