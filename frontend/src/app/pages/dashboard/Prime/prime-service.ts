import { inject, Injectable } from '@angular/core';
import { PrimeApiService } from './api-service';
import { PrimeLoadService } from './load-service';

@Injectable({
  providedIn: 'root',
})
export class PrimeService {
  api: PrimeApiService = inject(PrimeApiService);
  load: PrimeLoadService = inject(PrimeLoadService);
}
