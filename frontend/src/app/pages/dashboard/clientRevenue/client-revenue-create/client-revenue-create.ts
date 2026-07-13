import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ClientRevenueService } from '../services/client-revenue';
import { ClientRevenueResponse, ContractResponse, CreateClientRevenue } from '../../../../models/site.models';
import { ContractService } from '../../contracts/services/contract-service';
import { ErrorService } from '../../../../services/error-service';
import { ErrorMessage } from '../../../../constants/ErrorMessage';
import { ExtractorService } from '../../../../services/extractor-service';
import { CLIENT_REVENUE_FORM } from '../../../../constants/client-revenue.form';
import { CONTRACT_FORM } from '../../../../constants/contract.form';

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
  extractorService: ExtractorService = inject(ExtractorService);

  onSubmit(): void {
    this.errorService.clearError(this.errorService.category.api);
    if (this.clientRevenueService.builder.clientRevenueForm.invalid) return;
    const formValue: CreateClientRevenue & {clientName: string | undefined} = 
      this.clientRevenueService.builder.clientRevenueForm.getRawValue();
    const {[CLIENT_REVENUE_FORM.clientName]:_, ... dto}: CreateClientRevenue & {clientName: string | undefined} = formValue;
    const contractId: number = this.extractorService.extractFieldValueFromForm
                              (this.clientRevenueService.builder.clientRevenueForm,
                              this.clientRevenueService.load.clientRevenueList(),
                              "contractId",
                              this.errorService.category.create,
                              ErrorMessage.nullOrUndefined
                              );
    this.clientRevenueService
      .coordinator.createRevenueAndPrime(dto, contractId).subscribe();
  };

  onIdAssigned(): void{
    const contractId: number = this.extractorService.extractFieldValueFromForm
                              (this.clientRevenueService.builder.clientRevenueForm,
                              this.clientRevenueService.load.clientRevenueList(),
                              "contractId",
                              this.errorService.category.create,
                              ErrorMessage.nullOrUndefined
                              );
        
    const clientName: string = this.extractorService
                          .extractValueFromList
                          <ContractResponse, typeof CLIENT_REVENUE_FORM.clientName>
                          (this.contractService.load.contractList(),
                          CLIENT_REVENUE_FORM.clientName,
                          (c: ContractResponse): boolean => c.id === contractId && c.isActive === true,
                          this.errorService.category.create,
                          ErrorMessage.nullOrUndefined);

    this.clientRevenueService
      .builder
      .clientRevenueForm
      .get(CLIENT_REVENUE_FORM.clientName)
      ?.setValue(clientName);
  };

  onClientNameAssigned(): void {
    const clientName: string = this.extractorService
                          .extractValueFromList
                          <ContractResponse, typeof CLIENT_REVENUE_FORM.clientName>
                          (this.contractService.load.contractList(),
                          CLIENT_REVENUE_FORM.clientName,
                          (c: ContractResponse): boolean => c.id === contractId && c.isActive === true,
                          this.errorService.category.create,
                          ErrorMessage.nullOrUndefined);

    const contractId: number = this.extractorService.extractValueFromList
                                  (this.contractService.load.contractList(),
                                  "id",
                                  (c: ContractResponse): boolean => c.clientName === clientName && c.isActive === true,
                                  this.errorService.category.create,
                                  ErrorMessage.nullOrUndefined);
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
