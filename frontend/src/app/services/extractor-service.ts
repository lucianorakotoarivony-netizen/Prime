import { Injectable } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { BehindTheSceneExtractorService } from "./behind-the-scene.extractorService";
import { ActivatedRoute } from "@angular/router";

@Injectable({
    providedIn: 'root'
})
export class ExtractorService extends BehindTheSceneExtractorService{

    extractValueFromList<T, K extends keyof T >(
        list: T[],
        key: K,
        predicate: (item: T) => boolean,
        errorCategory: keyof typeof this.errorService.category,
        errorMessage: string
    ): T[K]{
        const value: T[K] | undefined = this.findValueFromList(list, key, predicate);
        this.failIfNotFoundFromList<T, K>(value, errorCategory, errorMessage);
        return value
    }

    
    extractIdFromUrl(
        route: ActivatedRoute,
        errorCategory: keyof typeof this.errorService.category,
        errorMessage: string): string {
            const id: string | null = this.findIdFromUrl(route);
            this.failIfNotFoundFromUrl(id, errorCategory, errorMessage);
            return id 
        }

    extractFieldValueFromForm<T, K extends keyof T>(form: FormGroup,
        _list: T[],
        controleName: K,
        errorCategory: keyof typeof this.errorService.category,
        errorMessage: string): T[K]{
            const value: T[K] | null | undefined = this.findFieldFromForm<T, K>(form, controleName);
            this.failIfNotFoundFromForm<T, K>(value, errorCategory, errorMessage);
            return value;
    }

}