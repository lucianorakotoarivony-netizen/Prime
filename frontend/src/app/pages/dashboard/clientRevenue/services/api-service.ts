import { Injectable } from "@angular/core";
import { Data } from "../../../../services/data";
import { Observable } from "rxjs";
import { ClientRevenueResponse, CreateClientRevenue, UpdateClientRevenue } from "../../../../models/site.models";
import { PATH } from "../../../../constants/path";

@Injectable({
    providedIn: 'root'
})
export class ApiService extends Data{
    getClientRevenueDetail(clientRevenueId: string): Observable<ClientRevenueResponse>{
        return this.fetchData<ClientRevenueResponse>(PATH.clientrevenue(clientRevenueId));
    };

    getClientRevenueList(): Observable<ClientRevenueResponse[]>{
        return this.fetchData<ClientRevenueResponse[]>(PATH.clientrevenues);
    };

    createClientRevenue(dto: CreateClientRevenue): Observable<ClientRevenueResponse>{
        return this.http.post<ClientRevenueResponse>(`${this.apiUrl}/${PATH.clientrevenues}`, dto);
    };

    updateClientRevenue(clientRevenueId: number, dto: UpdateClientRevenue): Observable<ClientRevenueResponse>{
        return this.http.patch<ClientRevenueResponse>(`${this.apiUrl}/${PATH.clientrevenue(clientRevenueId)}`, dto);
    };

    deleteClientRevenue(clientRevenueId: number): Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${PATH.clientrevenue(clientRevenueId)}`, {});
    };

    restoreClientRevenue(clientRevenueId: number): Observable<void>{
        return this.http.patch<void>(`${this.apiUrl}/${PATH.clientrevenue(clientRevenueId)}/${PATH.restore}`, {});
    };

    hardDeleteClientRevenue(clientRevenueId: number): Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${PATH.clientrevenue(clientRevenueId)}/${PATH.hardDelete}`, {});
    };
}