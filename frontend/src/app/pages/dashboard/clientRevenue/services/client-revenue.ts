import { inject, Injectable, WritableSignal } from '@angular/core';
import { Auth } from '../../../../services/auth';
import { ClientRevenueActionService } from './action-service';
import { ApiService } from './api-service';
import { ClientRevenueCoordinatorService } from './coordinator-service';
import { ClientRevenueLoadService } from './load-service';
import { ClientRevenueBuilderService } from './builder-service';

@Injectable({
  providedIn: 'root',
})
export class ClientRevenueService {
  auth: Auth = inject(Auth);
  userRole: WritableSignal<string | null> = this.auth.currentUserRole;
  action: ClientRevenueActionService = inject(ClientRevenueActionService);
  api: ApiService = inject(ApiService);
  coordinator: ClientRevenueCoordinatorService = inject(ClientRevenueCoordinatorService);
  load: ClientRevenueLoadService = inject(ClientRevenueLoadService);
  builder: ClientRevenueBuilderService = inject(ClientRevenueBuilderService);
}
