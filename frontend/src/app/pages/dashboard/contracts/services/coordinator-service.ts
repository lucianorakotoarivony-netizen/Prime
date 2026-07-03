import { Injectable } from "@angular/core";
import { catchError, Observable, switchMap, tap } from "rxjs";
import { ClientRevenueResponse, ContractResponse, CreateContract, PrimeResponse, UpdateContract } from "../../../../models/site.models";
import { BehindTheSceneCoordinatorService } from "./behind-the-scene.coordinator-service";

@Injectable({
    providedIn: 'root'
})
export class ContractCoordinatorService extends BehindTheSceneCoordinatorService{
    createContract(dto: CreateContract): Observable<ContractResponse>{
            return this.api.createContract(dto).pipe(
                tap(() => this.navigateToContracts()),
                catchError((err: unknown): Observable<never> => this.handleError(err))
            )
        }
        
    updateContractAndAllPrimes(contractId: number, contractDto: UpdateContract): Observable<void>{
        const AllCA: ClientRevenueResponse[] = this.clientRevenueLoad.clientRevenueList();
        const AllPrime: PrimeResponse[] = this.primeLoad.primeList();
        return this.api.updateContract(contractId, contractDto).pipe(
            switchMap((): Observable<unknown> => {
                const CAofContract: ClientRevenueResponse[] = AllCA.filter(ca => ca.contractId === contractId);
                return this.updateAllPrimesSequentially(CAofContract, AllPrime, contractId);
            }),
            switchMap((): Observable<void> => this.navigateToContract(contractId)),
            catchError((err: unknown): Observable<never> => this.handleError(err))
        )
    }

    onInitForUpdate(contractId: string): Observable<ContractResponse>{
        return this.api.getContractDetail(contractId).pipe(
            tap((contract: ContractResponse): void => this.builder.patchForm(contract)),
            catchError((err: unknown): Observable<never> => this.handleError(err))
        )
    }
}