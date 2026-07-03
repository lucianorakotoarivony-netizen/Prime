import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { magicString } from '../../../../constants/magicString';
import { ClientRevenueService } from '../services/client-revenue';
import { ClientRevenueResponse, PrimeResponse, UpdateClientRevenue } from '../../../../models/site.models';
import { ReactiveFormsModule } from '@angular/forms';
import { ErrorMessage } from '../../../../constants/ErrorMessage';
import { ErrorService } from '../../../../helper/error-service';
import { PrimeService } from '../../Prime/prime-service';

@Component({
  selector: 'app-client-revenue-update',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './client-revenue-update.html',
  styleUrl: './client-revenue-update.scss',
})
export class ClientRevenueUpdate implements OnInit{
  private route: ActivatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  clientRevenueService: ClientRevenueService = inject(ClientRevenueService);
  clientRevenueId: WritableSignal<number | null> = signal<number | null>(null);
  primeService: PrimeService = inject(PrimeService);
  errorService: ErrorService = inject(ErrorService);

  
  ngOnInit(): void {
    this.errorService.clearError(this.errorService.category.update);
    this.errorService.clearError(this.errorService.category.api);
    const id: string | null = this.route.snapshot.paramMap.get(magicString.id);
    if (!id || isNaN(Number(id))){
      this.errorService.setError(this.errorService.category.update, ErrorMessage.notId);
      return;
    }
    this.clientRevenueId.set(+id);
    this.clientRevenueService.coordinator.onInitForUpdate(id).subscribe();
  };

  onSubmit(): void{
    this.errorService.clearError(this.errorService.category.update);
    this.errorService.clearError(this.errorService.category.api);
    if(this.clientRevenueService.builder.clientRevenueForm.invalid) return;
    const patchDto: UpdateClientRevenue = this.clientRevenueService.builder.buildPatchDto();
    const clientRevenueId: number = this.clientRevenueId()!; // Id déjà validé dans le ngOnInit
    const contractId: number | undefined = this.clientRevenueService
                                                .load.clientRevenueList()
                                                .find((cr: ClientRevenueResponse): boolean => 
                                                  cr.id === clientRevenueId)?.contractId;
    if(!contractId){
      this.errorService.setError(this.errorService.category.update, ErrorMessage.contractNotFound(contractId));
      return;
    }
    const primeId: number | undefined = this.primeService
                                            .load.primeList()
                                            .find((p: PrimeResponse): boolean => 
                                              p.clientRevenueId === clientRevenueId)?.id;
    if (!primeId){
      this.errorService.setError(this.errorService.category.update, ErrorMessage.primeNotFound(primeId));
      return;
    }
    this.clientRevenueService.coordinator.updateRevenueAndPrime(patchDto, contractId, clientRevenueId, primeId).subscribe();
  }
}
