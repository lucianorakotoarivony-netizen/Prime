import { inject, Injectable, signal, WritableSignal } from "@angular/core";
import { ApiService } from "./api-service";
import { Data } from "../../../../services/data";
import { ClientRevenueResponse } from "../../../../models/site.models";

@Injectable({
    providedIn: "root"
})
export class ClientRevenueLoadService extends Data{
    api: ApiService = inject(ApiService);
    clientRevenueList: WritableSignal<ClientRevenueResponse[]> = signal<ClientRevenueResponse[]>([]);
    clientRevenueDetail: WritableSignal<ClientRevenueResponse | null> = signal<ClientRevenueResponse | null>(null);
    loadClientRevenueDetail(id: string): void{
        this.fetchAndSetData<ClientRevenueResponse>(
        this.clientRevenueDetail,
        null,
        this.api.getClientRevenueDetail(id),
        this.error.category.fetch);
    };

    loadClientRevenueList(): void{
        this.fetchAndSetData<ClientRevenueResponse[]>(
        this.clientRevenueList,
        [],
        this.api.getClientRevenueList(),
        this.error.category.fetch
        );
    };

    loadDetail(id: string): void {
        this.loadClientRevenueDetail(id);
    };

    loadList(): void {
    this.loadClientRevenueList();
    };
}