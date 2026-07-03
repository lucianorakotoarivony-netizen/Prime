import { inject, Injectable } from "@angular/core";
import { ClientRevenueResponse } from "../../../../models/site.models";
import { catchError, EMPTY, Observable, switchMap, throwError } from "rxjs";
import { ApiService } from "./api-service";
import { RollbackError } from "../../../../helper/rollback-error";
import { ErrorMessage } from "../../../../constants/ErrorMessage";
import { CriticalError } from "../../../../helper/critical-error";
import { PATH } from "../../../../constants/path";
import { Router } from "@angular/router";
import { ErrorService } from "../../../../helper/error-service";
import { ClientRevenueLoadService } from "./load-service";
import { ClientRevenueBuilderService } from "./builder-service";
import { ContractLoadService } from "../../contracts/services/load-service";
import { ContractApiService } from "../../contracts/services/api-service";
import { PrimeApiService } from "../../Prime/api-service";
import { PrimeLoadService } from "../../Prime/load-service";

@Injectable({
    providedIn: 'root'
})
export abstract class BehindTheSceneCoordinatorService{
    protected api: ApiService = inject(ApiService);
    protected primeApi: PrimeApiService = inject(PrimeApiService);
    protected primeLoad: PrimeLoadService = inject(PrimeLoadService);
    protected router: Router = inject(Router);
    protected errorService: ErrorService = inject(ErrorService);
    protected load: ClientRevenueLoadService = inject(ClientRevenueLoadService);
    protected contractLoad: ContractLoadService = inject(ContractLoadService);
    protected contractApi: ContractApiService = inject(ContractApiService);
    protected clientRevenuebuilder: ClientRevenueBuilderService = inject(ClientRevenueBuilderService);

    protected createPrimeWithRollback(clientRevenue: ClientRevenueResponse, contractId: number): Observable<unknown>{
            return this.primeApi.createPrime({
                contractId: contractId,
                clientRevenueId: clientRevenue.id
            }).pipe(
                catchError((err: unknown) => {
                    return this.api.hardDeleteClientRevenue(clientRevenue.id).pipe(
                        switchMap((): Observable<never> => throwError((): RollbackError => new RollbackError(ErrorMessage.rollbackError, err))
                    ));
                }),
                        catchError((deleteErr: unknown) => {
                            return throwError((): CriticalError => new CriticalError(ErrorMessage.criticalError, deleteErr));
                        }),
    
            );
        }
    
    protected navigateToContract(contractId: number): Observable<void>{
        this.router.navigate([`${PATH.dashboard}/${PATH.contract(contractId)}`]);
        return EMPTY;
    }
    
    protected handleError(err: unknown): Observable<never>{
        this.errorService.setError(this.errorService.category.api, err);
        return throwError((): unknown => err)
    }

    protected updatePrime(primeId: number, contractId: number, clientRevenueId: number): Observable<unknown>{
        return this.primeApi.updatePrime(primeId, {contractId: contractId, clientRevenueId: clientRevenueId}).pipe(
            catchError((err: unknown): Observable<never> => {
                return throwError((): unknown => err);
            })
        )
    } 
}