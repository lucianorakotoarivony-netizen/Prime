import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ErrorService } from '../../../../helper/error-service';
import { PATH } from '../../../../constants/path';
import { ReactiveFormsModule } from '@angular/forms';
import { ContractService } from '../services/contract-service';
import { ContractResponse, UpdateContract } from '../../../../models/site.models';
import { magicString } from '../../../../constants/magicString';
import { ErrorMessage } from '../../../../constants/ErrorMessage';

@Component({
  selector: 'app-contract-update',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './contract-update.html',
  styleUrl: './contract-update.scss',
})
export class ContractUpdate implements OnInit{
  private route: ActivatedRoute = inject(ActivatedRoute);
  contractService: ContractService = inject(ContractService);
  contractId = signal<number | null>(null);
  error: ErrorService = inject(ErrorService);
  router: Router = inject(Router);
  
  
  ngOnInit(): void {
    this.error.clearError(this.error.category.api);
    const id: string | null = this.route.snapshot.paramMap.get(magicString.id);
    if(!id || isNaN(Number(id))){
      this.error.setError(this.error.category.api, ErrorMessage.notId);
      return;
    };

    this.contractId.set(+id);
    this.contractService.coordinator.onInitForUpdate(id).subscribe();
  }

  onSubmit(): void{
    this.error.clearError(this.error.category.api);
    if (this.contractService.builder.contractForm.invalid) return;
    const patchDto: UpdateContract = this.contractService.builder.buildPatchDto();
    const id: number | null = this.contractId()!; // id déjà validé dans le ngOnInit
    this.contractService.coordinator.updateContractAndAllPrimes(id, patchDto).subscribe();
  };
}
