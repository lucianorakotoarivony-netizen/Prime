import { inject, Injectable } from "@angular/core";
import { concat, EMPTY, Observable, of, throwError } from "rxjs";
import { PATH } from "../../../../constants/path";
import { Router } from "@angular/router";
import { ClientRevenueLoadService } from "../../clientRevenue/services/load-service";
import { ErrorService } from "../../../../helper/error-service";
import { ContractApiService } from "./api-service";
import { PrimeApiService } from "../../Prime/api-service";
import { PrimeLoadService } from "../../Prime/load-service";
import { ClientRevenueResponse, PrimeResponse } from "../../../../models/site.models";
import { ErrorMessage } from "../../../../constants/ErrorMessage";
import { ContractBuilderService } from "./builder-service";

@Injectable({
    providedIn: 'root'
})
export abstract class BehindTheSceneCoordinatorService{
    private router: Router = inject(Router);
    protected clientRevenueLoad: ClientRevenueLoadService = inject(ClientRevenueLoadService);
    protected errorService: ErrorService = inject(ErrorService);
    protected api: ContractApiService = inject(ContractApiService);
    protected builder: ContractBuilderService = inject(ContractBuilderService);
    protected primeApi: PrimeApiService = inject(PrimeApiService);
    protected primeLoad: PrimeLoadService = inject(PrimeLoadService);

    protected navigateToContract(contractId: number): Observable<void>{
        this.router.navigate([`${PATH.dashboard}/${PATH.contract(contractId)}`]);
        return EMPTY;
    }
    protected navigateToContracts(): Observable<void>{
        this.router.navigate([`${PATH.dashboard}/${PATH.contracts}`]);
        return EMPTY;
    }

    protected handleError(err: unknown): Observable<never>{
        this.errorService.setError(this.errorService.category.api, err);
        return throwError((): unknown => err)
    }

    protected updateAllPrimesSequentially(
        clientRevenues: ClientRevenueResponse[],
        Primes: PrimeResponse[],
        contractId: number
    ): Observable<unknown>{
        if (!clientRevenues?.length) return of(null);
        const primeUpdate$: Observable<unknown>[] = clientRevenues.map((ca: ClientRevenueResponse) => {
            const primeAssociated = Primes.find(p => p.clientRevenueId === ca.id && p.contractId === contractId);
            if(!primeAssociated){
                console.warn(ErrorMessage.orphanCA(ca.id));
                return of(null);
            }
            return this.primeApi.updatePrime(primeAssociated?.id, {contractId: contractId, clientRevenueId: ca.id});
        })
        return concat(... primeUpdate$);
    }
}