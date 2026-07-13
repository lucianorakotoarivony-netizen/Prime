import { Injectable, signal, WritableSignal } from "@angular/core";
import { ErrorMessage } from "../constants/ErrorMessage";


interface ErrorState {
    readonly message: WritableSignal<string | null>,
    readonly status: WritableSignal<boolean>
}

const ERROR_CATEGORIES = {
        api: "api",
        action: "action",
        fetch: "fetch",
        register: "register",
        login: "login",
        create: "create",
        update: "update"
    } as const

type ErrorCategoryKey = keyof typeof ERROR_CATEGORIES

@Injectable({
    providedIn: 'root'
})
export class ErrorService{
    private createErrorState(): ErrorState{
        return{
            message: signal<string | null>(null),
            status: signal<boolean>(false),
        }
    }

    private readonly states: Record<ErrorCategoryKey, ErrorState> = {
        api: this.createErrorState(),
        action: this.createErrorState(),
        fetch: this.createErrorState(),
        register: this.createErrorState(),
        login: this.createErrorState(),
        create: this.createErrorState(),
        update: this.createErrorState()
    };

    readonly category = ERROR_CATEGORIES;
    get api(): ErrorState { return this.states.api; }
    get action(): ErrorState { return this.states.action; }
    get fetch(): ErrorState { return this.states.fetch; }
    get register(): ErrorState { return this.states.register; }
    get login(): ErrorState { return this.states.login; }
    get create(): ErrorState { return this.states.create; }
    get update(): ErrorState { return this.states.update; }

    setError(category: ErrorCategoryKey, err: unknown): void{
        const errorCategory: ErrorState = this[category];
        errorCategory.status.set(true);
        errorCategory.message.set(this.extractErrorMessage(err));
    };
    
    clearError(category: keyof typeof this.category): void{
        const errorCategory: ErrorState = this[category];
        errorCategory.status.set(false);
        errorCategory.message.set(null);
    };

    extractErrorMessage(err: unknown): string{
        if (typeof err === "string") return err;
        if (this.isObjectWithNetworkError(err)) return err.error.message;
        if (err instanceof Error) return err.message;
        return ErrorMessage.genericErrorMessage;
    };

    private isObjectWithNetworkError(err: unknown): err is { error: { message: string } }{
        if (!err || typeof err !== "object") return false;
        if(!("error" in err)) return false;
        const innerError: unknown = (err as {error: unknown}).error;
        if (!innerError || typeof innerError !== "object") return false;
        return "message" in innerError && typeof(innerError as { message: unknown }).message === "string";
        }
}
    