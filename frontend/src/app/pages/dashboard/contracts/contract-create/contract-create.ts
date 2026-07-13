import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ErrorService } from '../../../../services/error-service';
import { ContractService } from '../services/contract-service';
import { ContractResponse } from '../../../../models/site.models';

@Component({
  selector: 'app-contract-create',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './contract-create.html',
  styleUrl: './contract-create.scss',
})
export class ContractCreate implements OnInit{
  contractService: ContractService = inject(ContractService);
  error: ErrorService = inject(ErrorService);
  router: Router = inject(Router);

  ngOnInit() {
    this.contractService.builder.contractForm = this.contractService.builder.buildContractForm();
  }

  onSubmit(): void{
    this.error.clearError(this.error.category.api);
    this.contractService.builder.contractForm;
    if (this.contractService.builder.contractForm.invalid) return;
    const dto: ContractResponse = { ...this.contractService.builder.contractForm.value};
    this.contractService.coordinator.createContract(dto).subscribe();
  }
}
