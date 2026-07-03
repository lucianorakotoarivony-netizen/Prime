import { inject, Injectable, WritableSignal } from '@angular/core';
import { Auth } from '../../../../services/auth';
import { ContractActionService } from './action-service';
import { ContractLoadService } from './load-service';
import { ContractBuilderService } from './builder-service';
import { ContractCoordinatorService } from './coordinator-service';
import { ContractApiService } from './api-service';

@Injectable({
  providedIn: 'root',
})
export class ContractService {
  auth: Auth = inject(Auth);
  userRole: WritableSignal<string | null> = this.auth.currentUserRole;
  load: ContractLoadService = inject(ContractLoadService);
  action: ContractActionService = inject(ContractActionService);
  coordinator: ContractCoordinatorService = inject(ContractCoordinatorService);
  builder: ContractBuilderService = inject(ContractBuilderService);
  api: ContractApiService = inject(ContractApiService);
}
