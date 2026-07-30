import { Injectable } from "@angular/core";
import { ClientRevenueResponse, ContractResponse, CreateClientRevenue, PrimeResponse, UpdateClientRevenue } from "../../../../models/site.models";
import { catchError, forkJoin, map, Observable, switchMap, tap } from "rxjs";
import { RollbackError } from "../../../../helper/rollback-error";
import { CriticalError } from "../../../../helper/critical-error";
import { magicString } from "../../../../constants/magicString";
import { BehindTheSceneCoordinatorService } from "./behind-the-scene.coordinator-service";
import { OnInitUpdateData } from "../../../../type/types";

@Injectable({
    providedIn: "root"
})
export class ClientRevenueCoordinatorService extends BehindTheSceneCoordinatorService{

    createRevenueAndPrime(dto: CreateClientRevenue, contractId: number): Observable<void>{
        return this.api.createClientRevenue(dto).pipe(
            switchMap((clientRevenue: ClientRevenueResponse): Observable<unknown> => this.createPrimeWithRollback(clientRevenue, contractId)),
            switchMap(() => this.navigateToContract(contractId)),
            catchError((err: unknown): Observable<never> => {
                if (err instanceof CriticalError){
                    console.error(magicString.critical, err);
                }
                if (err instanceof RollbackError){
                    console.warn(magicString.rollback, err)
                }
                return this.handleError(err);
            },
            )
        )
    };

    updateRevenueAndPrime(dto: UpdateClientRevenue, contractId: number, clientRevenueId: number, primeId: number): Observable<void>{
        return this.api.updateClientRevenue(clientRevenueId, dto).pipe(
            switchMap((): Observable<unknown> => this.updatePrime(primeId, contractId, clientRevenueId)),
            switchMap((): Observable<void> => this.navigateToContract(contractId)),
            catchError((err: unknown): Observable<never> => this.handleError(err)),
        )
    };

    onInitForCreate(): Observable<ContractResponse[]>{
        return this.contractApi.getContractList().pipe(
            tap((contracts: ContractResponse[]): void => this.contractLoad.contractList.set(contracts)),
            catchError((err: unknown) => this.handleError(err))
        )
    };

    onInitForUpdate(id: string): Observable<OnInitUpdateData>{
        return forkJoin({
            contracts: this.contractApi.getContractList(),
            clientRevenue: this.api.getClientRevenueDetail(id),
            clientRevenues: this.api.getClientRevenueList(),
            primes: this.primeApi.getPrimeList()
        }).pipe(
            tap((data: OnInitUpdateData) => {
                this.contractLoad.contractList.set(data.contracts);
                this.clientRevenueBuilder.patchForm(data.clientRevenue);
                this.load.clientRevenueList.set(data.clientRevenues);
                this.primeLoad.primeList.set(data.primes);
            }),
            catchError((err: unknown): Observable<never> => this.handleError(err))
        )
    };

    onInitForList(): Observable<PrimeResponse[]>{
        return this.primeApi.getPrimeList().pipe(
            tap((data: PrimeResponse[]): void => this.primeLoad.primeList.set(data)),
            catchError((err: unknown): Observable<never> => this.handleError(err)),
        )
    };
    
    setValueInForm(): Observable<ContractResponse[]>{
        return this.contractApi.getContractList().pipe(
            catchError((err: unknown): Observable<never> => this.handleError(err)),
        )
    }
    executeActionsVoid(reloadFn: () => void, path: string, ...actions: Observable<unknown>[]): Observable<void> {
        return this.executeActions(reloadFn, path, ...actions).pipe(map((): undefined => void 0));
    };
}