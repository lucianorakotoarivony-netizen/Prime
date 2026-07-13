import { inject } from "@angular/core";
import { ErrorService } from "./error-service";
import { ActivatedRoute } from "@angular/router";
import { FormGroup } from "@angular/forms";
import { magicString } from "../constants/magicString";

export abstract class BehindTheSceneExtractorService{
    protected errorService: ErrorService = inject(ErrorService);
    

    protected findIdFromUrl(route: ActivatedRoute): string | null{
        const id: string | null = route.snapshot.paramMap.get(magicString.id);
        return id;
    };

    protected failIfNotFoundFromUrl(id: string | null,
        errorCategory: keyof typeof this.errorService.category,
        errorMessage: string): asserts id is string {
        this.errorService.clearError(errorCategory);
        if(id === null || id === undefined || isNaN(Number(id))){
            this.errorService.setError(errorCategory, errorMessage);
            throw new Error(errorMessage);
        }
    };
    
    protected findValueFromList<T, K extends keyof T>(
        list: T[],
        key: K,
        predicate: (item: T) => boolean,
    ): T[K] | undefined {
        const item: T | undefined = list.find(predicate);
        if (item === undefined || item === null) {
            return undefined;
        }
    
    return item[key];
}
    
    protected failIfNotFoundFromList<T, K extends keyof T>(
        value: T[K] | undefined,
        errorCategory: keyof typeof this.errorService.category,
        errorMessage: string
        ): asserts value is T[K]{
            if(value === undefined){
                this.errorService.setError(errorCategory, errorMessage);
                throw new Error(errorMessage);
            }
    };

    protected findFieldFromForm<T, K extends keyof T>(form: FormGroup,
        controlName: K): T[K] | null | undefined{
        const value: T[K] | null | undefined = 
            form.get(controlName as string)?.getRawValue();
        return value;
    };

    protected failIfNotFoundFromForm<T, K extends keyof T>(value: T[K] | null | undefined,
        errorCategory: keyof typeof this.errorService.category,
        errorMessage: string
    ): asserts value is T[K] {
        this.errorService.clearError(errorCategory);
        if(value === null || value === undefined){
            this.errorService.setError(errorCategory, errorMessage);
            throw new Error(errorMessage);
        }
    };
}