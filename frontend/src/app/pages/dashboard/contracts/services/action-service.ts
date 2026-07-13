import { Observable } from "rxjs";
import { Router } from "@angular/router";
import { inject, Injectable } from "@angular/core";
import { ErrorService } from "../../../../services/error-service";

@Injectable({
    providedIn: 'root',
})
export class ContractActionService{
    error: ErrorService = inject(ErrorService);
    onAction<T>(
        action: Observable<T>,
        descAction: string,
        clientName: string,
        reloadFn:() => void,
        router: Router,
        path: string):void{
        
        const confirmed = confirm(`Êtes-vous sûr de vouloir ${descAction} le contrat de ${clientName} ?`)
        this.error.clearError(this.error.category.action);
        if (confirmed){
            action.subscribe({
                next:(): void => {
                reloadFn();
                router.navigate([path]);
                },
                error:(err: unknown): void => 
                    this.error.setError(this.error.category.action, err)
            });
        }
    }
  };

