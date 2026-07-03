import { HttpClient } from '@angular/common/http';
import { inject, WritableSignal } from '@angular/core';
import { environment } from '../../environments/environment';
import { ErrorService } from '../helper/error-service';
import { Observable } from 'rxjs';

export abstract class Data {
  protected http: HttpClient = inject(HttpClient);
  protected apiUrl: string = environment.apiUrl;
  error: ErrorService = inject(ErrorService);
  

  fetchData<T>(url: string, params?: Record<string, string>): Observable<T>{
    return this.http.get<T>(`${this.apiUrl}/${url}`, {params});
  }

  setData<T>(
    target: WritableSignal<T | null>,
    fetch: Observable<T>,
    errorCategory: keyof typeof this.error.category,
    ): void{
    this.error.clearError(errorCategory);
    fetch.subscribe({
      next:(data: T): void => target.set(data),
      error:(err: unknown): void => this.error.setError(errorCategory, err)
    })
  }

  fetchAndSetData<T>(
    target: WritableSignal<T | null>,
    initialValue: T | null,
    fetch: Observable<T>,
    errorCategory: keyof typeof this.error.category):void{
    target.set(initialValue);
    this.setData(target, fetch, errorCategory)
  };
}
