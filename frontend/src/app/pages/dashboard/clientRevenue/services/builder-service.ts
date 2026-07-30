import { computed, inject, Injectable, Signal, WritableSignal } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ContractResponse, UpdateClientRevenue } from "../../../../models/site.models";
import { ErrorService } from "../../../../services/error-service";
import { ActivatedRoute, Router } from "@angular/router";
import { magicString } from "../../../../constants/magicString";
import { ContractService } from "../../contracts/services/contract-service";
import { ExtractorService } from "../../../../services/extractor-service";
import { ErrorMessage } from "../../../../constants/ErrorMessage";



@Injectable({
    providedIn: "root"
})
export class ClientRevenueBuilderService{
    private fb = inject(FormBuilder);
    contractService: ContractService = inject(ContractService);
    errorService: ErrorService = inject(ErrorService);
    router: Router = inject(Router);
    contractList: WritableSignal<ContractResponse[]> = this.contractService.load.contractList;
    extractor: ExtractorService = inject(ExtractorService);
    clientNames: Signal<string[]> = computed((): string[] => this.getActiveContract().map(contract => contract.clientName));
    contractIds: Signal<number[]> = computed((): number[] => this.getActiveContract().map(contract => contract.id));
    private getRoute(): ActivatedRoute{
        let route: ActivatedRoute = this.router.routerState.root;
        while(route.firstChild){
            route = route.firstChild;
        }
        return route;
    }
    private getIdInUrl(): number | null {
        const route: ActivatedRoute = this.getRoute();
        const id: string | null = route.snapshot.paramMap.get(magicString.id);
        if (id === null) return null;
        return Number(id);
    }

    buildClientRevenueForm(): FormGroup {
        const idFromUrl: number | null = this.getIdInUrl();
        const isFromContract: boolean = idFromUrl !== null;
        const form: FormGroup = this.fb.group({
        contractId: [
            { value: 0, disabled: isFromContract }, 
            Validators.required
        ],
        clientName: [
            { value: '', disabled: isFromContract }, 
            Validators.required
        ],
        caHt: [0, [Validators.required, Validators.min(0)]],
        caWeb: [0, [Validators.required, Validators.min(0)]],
    });
        let clientName: string | undefined;
        if (typeof idFromUrl === "number"){
            this.contractService.api.getContractList().subscribe({
                next:(contracts: ContractResponse[]): void => {
                    clientName = contracts.find((c: ContractResponse): boolean => c.id === idFromUrl)?.clientName;
                    form.patchValue({
                        contractId: idFromUrl,
                        clientName: clientName
                    });

                },
                error: (err: unknown): void => this.errorService.setError(this.errorService.category.api, err)
            });
    }
    return form;
}
    clientRevenueForm: FormGroup = this.buildClientRevenueForm();

    getActiveContract(): ContractResponse[] {
        return this.contractList().filter((c: ContractResponse): boolean => c.isActive === true);
    }

    patchForm(clientRevenue: UpdateClientRevenue): void{
        let clientName: string | undefined;
        this.contractService.api.getContractList().subscribe({
            next: (contracts: ContractResponse[]): void => {
                clientName = contracts.find((c: ContractResponse): boolean => c.id === clientRevenue.contractId)?.clientName;
                this.clientRevenueForm.patchValue({
                    contractId: clientRevenue.contractId,
                    clientName: clientName,  
                    caHt: clientRevenue.caHt,
                    caWeb: clientRevenue.caWeb
        })
            }
        })
        
    };

    buildPatchDto(): UpdateClientRevenue{
        const formValue: Record<keyof UpdateClientRevenue, UpdateClientRevenue[keyof UpdateClientRevenue]> = this.clientRevenueForm.getRawValue();
        const dto: UpdateClientRevenue = {
        contractId: 0,
        caHt: 0,
        caWeb: 0
        }

        const fields: (keyof UpdateClientRevenue)[] = [
            "contractId",
            "caHt",
            "caWeb"];
        for (const field of fields) {
            const value = formValue[field];
            if (value !== undefined && value !== null) {
                (dto as Record<keyof UpdateClientRevenue, string | number>)[field] = value;
            }
    };
    return dto;
  };
}