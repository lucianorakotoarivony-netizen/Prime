import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClientRevenueService } from '../services/client-revenue';
import { ClientRevenueResponse,  PrimeResponse, UpdateClientRevenue } from '../../../../models/site.models';
import { ReactiveFormsModule } from '@angular/forms';
import { ErrorMessage } from '../../../../constants/ErrorMessage';
import { ErrorService } from '../../../../services/error-service';
import { PrimeService } from '../../Prime/prime-service';
import { ExtractorService } from '../../../../services/extractor-service';
import { ContractService } from '../../contracts/services/contract-service';
import { OnInitUpdateData } from '../../../../type/types';



@Component({
  selector: 'app-client-revenue-update',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './client-revenue-update.html',
  styleUrl: './client-revenue-update.scss',
})
export class ClientRevenueUpdate implements OnInit{
  router = inject(Router);
  clientRevenueService: ClientRevenueService = inject(ClientRevenueService);
  contractService: ContractService = inject(ContractService);
  clientRevenueId: WritableSignal<number | null> = signal<number | null>(null);
  primeService: PrimeService = inject(PrimeService);
  errorService: ErrorService = inject(ErrorService);
  extractorService: ExtractorService = inject(ExtractorService);
  route: ActivatedRoute = inject(ActivatedRoute);

  
  ngOnInit(): void {
    this.errorService.clearError(this.errorService.category.update);
    this.errorService.clearError(this.errorService.category.api);
    const id: string = this.extractorService.extractIdFromUrl(this.route, this.errorService.category.update, ErrorMessage.notId);
    this.clientRevenueId.set(+id);
    this.clientRevenueService.coordinator.onInitForUpdate(id).subscribe();
  };

  onSubmit(): void{
    this.errorService.clearError(this.errorService.category.update);
    this.errorService.clearError(this.errorService.category.api);
    if(this.clientRevenueService.builder.clientRevenueForm.invalid) return;

    const patchDto: UpdateClientRevenue = this.clientRevenueService.builder.buildPatchDto();

    const clientRevenueId: number = this.clientRevenueId()!; // Id déjà validé dans le ngOnInit

    const contractId: number = this.extractorService.extractValueFromList
                                      (this.clientRevenueService.load.clientRevenueList(),
                                      "id",
                                      (cr: ClientRevenueResponse): boolean => cr.id === clientRevenueId && cr.isActive === true,
                                      this.errorService.category.create,
                                      ErrorMessage.nullOrUndefined);

    const primeId: number = this.extractorService.extractValueFromList
                                (this.primeService.load.primeList(),
                                "id",
                                (p: PrimeResponse): boolean => p.clientRevenueId === clientRevenueId,
                                this.errorService.category.update,
                                ErrorMessage.nullOrUndefined);
    console.log(clientRevenueId)
    console.log(contractId);
    console.log(primeId);
    this.clientRevenueService.coordinator.updateRevenueAndPrime(patchDto, contractId, clientRevenueId, primeId)
      .subscribe();
  }
}
