import { inject, Injectable, signal, WritableSignal } from "@angular/core";
import { PrimeApiService } from "./api-service";
import { Data } from "../../../services/data";
import { PrimeResponse } from "../../../models/site.models";

@Injectable({
    providedIn: "root"
})
export class PrimeLoadService extends Data{
    api: PrimeApiService = inject(PrimeApiService);
    primeList: WritableSignal<PrimeResponse[]> = signal<PrimeResponse[]>([]);
    primeDetail: WritableSignal<PrimeResponse | null> = signal<PrimeResponse | null>(null);
    loadPrimeDetail(id: string): void{
        this.fetchAndSetData<PrimeResponse>(
        this.primeDetail,
        null,
        this.api.getPrimeDetail(id),
        this.error.category.fetch);
    };

    loadPrimeList(): void{
        this.fetchAndSetData<PrimeResponse[]>(
        this.primeList,
        [],
        this.api.getPrimeList(),
        this.error.category.fetch
        );
    };

    loadDetail(id: string): void {
        this.loadPrimeDetail(id);
    };

    loadList(): void {
    this.loadPrimeList();
    };
}