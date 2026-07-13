import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ErrorService } from '../../../../services/error-service';
import { ReactiveFormsModule } from '@angular/forms';
import { ContractService } from '../services/contract-service';
import { UpdateContract } from '../../../../models/site.models';
import { ErrorMessage } from '../../../../constants/ErrorMessage';
import { ExtractorService } from '../../../../services/extractor-service';

@Component({
  selector: 'app-contract-update',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './contract-update.html',
  styleUrl: './contract-update.scss',
})
export class ContractUpdate implements OnInit{
  contractService: ContractService = inject(ContractService);
  contractId = signal<number | null>(null);
  errorService: ErrorService = inject(ErrorService);
  extractorService: ExtractorService = inject(ExtractorService);
  route: ActivatedRoute = inject(ActivatedRoute);
  
  ngOnInit(): void {
    this.errorService.clearError(this.errorService.category.api);
    const id: string = this.extractorService.extractIdFromUrl(this.route, this.errorService.category.update, ErrorMessage.notId);
    console.log(id);
    this.contractId.set(+id);
    this.contractService.coordinator.onInitForUpdate(id).subscribe();
  }

  onSubmit(): void{
    this.errorService.clearError(this.errorService.category.api);
    if (this.contractService.builder.contractForm.invalid) return;
    const patchDto: UpdateContract = this.contractService.builder.buildPatchDto();
    const id: number = this.contractId()!; // id déjà validé dans le ngOnInit
    this.contractService.coordinator.updateContractAndAllPrimes(id, patchDto).subscribe();
  };
}
