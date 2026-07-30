import { inject, Injectable } from "@angular/core";
import { ClientRevenueResponse } from "../../../../models/site.models";
import { catchError, EMPTY, forkJoin, Observable, switchMap, tap, throwError } from "rxjs";
import { ApiService } from "./api-service";
import { RollbackError } from "../../../../helper/rollback-error";
import { ErrorMessage } from "../../../../constants/ErrorMessage";
import { CriticalError } from "../../../../helper/critical-error";
import { PATH } from "../../../../constants/path";
import { ClientRevenueLoadService } from "./load-service";
import { ClientRevenueBuilderService } from "./builder-service";
import { ContractLoadService } from "../../contracts/services/load-service";
import { ContractApiService } from "../../contracts/services/api-service";
import { PrimeApiService } from "../../Prime/api-service";
import { PrimeLoadService } from "../../Prime/load-service";
import { WardrobeCoordinatorService } from "../../../../services/wardrobe.coordinator-service";
import { ExtractorService } from "../../../../services/extractor-service";

@Injectable({
    providedIn: 'root'
})
export abstract class BehindTheSceneCoordinatorService extends WardrobeCoordinatorService{
    protected api: ApiService = inject(ApiService);
    protected primeApi: PrimeApiService = inject(PrimeApiService);
    protected primeLoad: PrimeLoadService = inject(PrimeLoadService);
    protected load: ClientRevenueLoadService = inject(ClientRevenueLoadService);
    protected contractLoad: ContractLoadService = inject(ContractLoadService);
    protected contractApi: ContractApiService = inject(ContractApiService);
    protected extractorService: ExtractorService = inject(ExtractorService);
    protected clientRevenueBuilder: ClientRevenueBuilderService = inject(ClientRevenueBuilderService);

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
        };
    
    protected navigateToContract(contractId: number): Observable<void>{
        this.router.navigate([`${PATH.dashboard}/${PATH.contract(contractId)}`]);
        return EMPTY;
    };
    

    protected updatePrime(primeId: number, contractId: number, clientRevenueId: number): Observable<unknown>{
        return this.primeApi.updatePrime(primeId, {contractId: contractId, clientRevenueId: clientRevenueId}).pipe(
            catchError((err: unknown): Observable<never> => {
                return throwError((): unknown => err);
            })
        )
    }; 

    
}