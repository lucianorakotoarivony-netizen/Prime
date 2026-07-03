import { Observable } from "rxjs";
import { Router } from "@angular/router";
import { inject, Injectable } from "@angular/core";
import { ErrorService } from "../../../../helper/error-service";

@Injectable({
    providedIn: 'root',
})
export class ClientRevenueActionService{
    private errorService: ErrorService = inject(ErrorService);
    onAction<T>(
        action: Observable<T>,
        descAction: string,
        clientName: string,
        reloadFn:() => void,
        router: Router,
        path: string):void{
        
        const confirmed = confirm(`Êtes-vous sûr de vouloir ${descAction} le revenu de ${clientName} ?`)
        this.errorService.clearError(this.errorService.category.action);
        if (confirmed){
            action.subscribe({
                next:(): void => {
                reloadFn();
                router.navigate([path]);
                },
                error:(err: unknown): void => 
                    this.errorService.setError(this.errorService.category.action, err)
            });
        }
    }
  };

