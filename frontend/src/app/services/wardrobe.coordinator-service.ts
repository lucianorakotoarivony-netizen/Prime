import { inject, Injectable } from "@angular/core";
import { catchError, forkJoin, Observable, tap, throwError } from "rxjs";
import { ErrorService } from "./error-service";
import { Router } from "@angular/router";

@Injectable({
    providedIn: 'root'
})
export abstract class WardrobeCoordinatorService{
    protected errorService: ErrorService = inject(ErrorService);
    protected router: Router = inject(Router);
    
    protected handleError(err: unknown): Observable<never>{
        this.errorService.setError(this.errorService.category.api, err);
        return throwError((): unknown => err)
    };
    protected executeActions(
        reloadFn: () => void,
        path: string,
        ...actions : Observable<unknown>[]): Observable<unknown>{
            return forkJoin(actions).pipe(
                tap(() => {
                    reloadFn();
                    this.router.navigate([path]);
                    }),
                catchError((err: unknown): Observable<never> => this.handleError(err)),
        )
    };
}