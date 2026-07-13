import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { CreatePrime, PrimeResponse, UpdatePrime } from "../../../models/site.models";
import { Data } from "../../../services/data";
import { PATH } from "../../../constants/path";

@Injectable({
    providedIn:"root"
})
export class PrimeApiService extends Data{
    getPrimeDetail(primeId: string): Observable<PrimeResponse>{
        return this.fetchData<PrimeResponse>(PATH.prime(primeId));
    }
    getPrimeList(): Observable<PrimeResponse[]>{
        return this.fetchData<PrimeResponse[]>(PATH.primes);
    }
    createPrime(dto: CreatePrime): Observable<PrimeResponse>{
        return this.http.post<PrimeResponse>(`${this.apiUrl}/${PATH.primes}`, dto)
    }
    updatePrime(primeId: number, dto: UpdatePrime): Observable<PrimeResponse>{
        return this.http.patch<PrimeResponse>(`${this.apiUrl}/${PATH.prime(primeId)}`, dto)
    }
    deletePrime(primeId: number): Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${PATH.prime(primeId)}`, {})
    }
    restorePrime(primeId: number): Observable<void>{
        return this.http.patch<void>(`${this.apiUrl}/${PATH.prime(primeId)}/${PATH.restore}`, {})
    }
}