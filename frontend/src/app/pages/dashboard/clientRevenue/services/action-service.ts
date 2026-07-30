import { Observable } from "rxjs";
import { inject, Injectable } from "@angular/core";
import { ErrorService } from "../../../../services/error-service";
import { ClientRevenueCoordinatorService } from "./coordinator-service";
import { DESC_ACTION } from "../../../../constants/descAction";

@Injectable({
    providedIn: 'root',
})
export class ClientRevenueActionService{
    private coordinator: ClientRevenueCoordinatorService = inject(ClientRevenueCoordinatorService);
    private errorService: ErrorService = inject(ErrorService);
    onAction<T1, T2>(
        firstAction: Observable<T1>,
        secondAction : Observable<T2>,
        descAction: typeof DESC_ACTION[keyof typeof DESC_ACTION],
        clientName: string,
        reloadFn:() => void,
        path: string):void{
        
        const confirmed = confirm(`Êtes-vous sûr de vouloir ${descAction} le revenu de ${clientName} ?`)
        this.errorService.clearError(this.errorService.category.action);
        if (confirmed){
            this.coordinator.executeActionsVoid(reloadFn, path, firstAction, secondAction).subscribe();
            };
        }
    };

