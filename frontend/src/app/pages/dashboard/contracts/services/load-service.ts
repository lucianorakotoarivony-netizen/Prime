import { inject, Injectable, signal, WritableSignal } from "@angular/core";
import { Data } from "../../../../services/data";
import { ContractResponse } from "../../../../models/site.models";
import { ContractApiService} from "./api-service";

@Injectable({
    providedIn: "root"
})
export class ContractLoadService extends Data{
    protected api: ContractApiService = inject(ContractApiService);
    contractList: WritableSignal<ContractResponse[]> = signal<ContractResponse[]>([]);
    contractDetail: WritableSignal<ContractResponse | null> = signal<ContractResponse | null>(null);
    loadContractDetail(id: string): void{
        this.fetchAndSetData<ContractResponse>(
        this.contractDetail,
        null,
        this.api.getContractDetail(id),
        this.error.category.fetch);
    };

    loadContractList(): void{
        this.fetchAndSetData<ContractResponse[]>(
        this.contractList,
        [],
        this.api.getContractList(),
        this.error.category.fetch
        );
    };

    loadDetail(id: string): void {
        this.loadContractDetail(id);
    };

    loadList(): void {
    this.loadContractList();
    };
}