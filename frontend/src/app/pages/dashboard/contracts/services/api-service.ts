import { Injectable } from "@angular/core";
import { ContractResponse, CreateContract, UpdateContract } from "../../../../models/site.models";
import { Observable } from "rxjs";
import { PATH } from "../../../../constants/path";
import { Data } from "../../../../services/data";

@Injectable({
    providedIn: 'root'
})
export class ContractApiService extends Data{

    getContractDetail(contractId: string): Observable<ContractResponse>{
      return this.fetchData<ContractResponse>(PATH.contract(contractId));
    };

    getContractList(): Observable<ContractResponse[]>{
        return this.fetchData<ContractResponse[]>(PATH.contracts)
    }

    createContract(dto: CreateContract): Observable<ContractResponse>{
        return this.http.post<ContractResponse>(`${this.apiUrl}/${PATH.contracts}`, dto);
    }

    updateContract(contractId: number, dto: UpdateContract): Observable<ContractResponse>{
        return this.http.patch<ContractResponse>(`${this.apiUrl}/${PATH.contract(contractId)}`, dto);
    }

    deleteContract(contractId: number): Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${PATH.contract(contractId)}`, {});
    }

    restoreContract(contractId: number): Observable<void>{
        return this.http.patch<void>(`${this.apiUrl}/${PATH.contract(contractId)}/${PATH.restore}`, {});
    }
}