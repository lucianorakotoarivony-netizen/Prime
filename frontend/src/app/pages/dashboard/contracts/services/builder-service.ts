import { inject, Injectable } from "@angular/core";
import { UpdateContract } from "../../../../models/site.models";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Injectable({
    providedIn: "root"
})
export class ContractBuilderService{
    private fb = inject(FormBuilder);
    buildContractForm(): FormGroup{
        return this.fb.group({
        clientName: ['', Validators.required],
        contractDate: [new Date().toISOString().split('T')[0], Validators.required],
        cat1Threshold1: [0, [Validators.required, Validators.min(0)]],
        cat1Threshold2: [0, [Validators.required, Validators.min(0)]],
        cat1Threshold3: [0, [Validators.required, Validators.min(0)]],
        cat1Rate1: [0, [Validators.required, Validators.min(0)]],
        cat1Rate2: [0, [Validators.required, Validators.min(0)]],
        cat1Rate3: [0, [Validators.required, Validators.min(0)]],
        cat1Rate4: [0, [Validators.required, Validators.min(0)]],
        cat2Rate: [0, [Validators.required, Validators.min(0)]],
    });
    }
    contractForm = this.buildContractForm();
  
    patchForm(contract: UpdateContract): void{
        this.contractForm.patchValue({
          clientName: contract.clientName,
          contractDate: this.formatDateForInput(contract.contractDate),
          cat1Threshold1: contract.cat1Threshold1,
          cat1Threshold2: contract.cat1Threshold2,
          cat1Threshold3: contract.cat1Threshold3,
          cat1Rate1: contract.cat1Rate1,
          cat1Rate2: contract.cat1Rate2,
          cat1Rate3: contract.cat1Rate3,
          cat1Rate4: contract.cat1Rate4,
          cat2Rate: contract.cat2Rate,
        })
      };

    formatDateForInput(dateString: string | null | undefined): string {
        if (!dateString) return '';
        try {
            // Si la date est déjà au format ISO, on extrait la partie date
            if (dateString.includes('T')) {
                return dateString.split('T')[0];
        }
            // Si c'est un autre format, on le parse
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return '';
                return date.toISOString().split('T')[0];
        } catch {
            return '';
        }
    }

    buildPatchDto(): UpdateContract{
        const formValue = this.contractForm.value as Record<keyof UpdateContract, string | number>;
        const dto: UpdateContract = {
        clientName: '',
        contractDate: '',
        cat1Threshold1: 0,
        cat1Threshold2: 0,
        cat1Threshold3: 0,
        cat1Rate1: 0,
        cat1Rate2: 0,
        cat1Rate3: 0,
        cat1Rate4: 0,
        cat2Rate: 0,
    }

        const fields: (keyof UpdateContract)[] = [
        "clientName",
        "cat1Threshold1", "cat1Threshold2",
        "cat1Threshold3", "cat1Rate1",
        "cat1Rate2", "cat1Rate3",
        "cat1Rate4", "cat2Rate"];
        for (const field of fields) {
            const value = formValue[field];
            if (value !== undefined && value !== '' && value !== null) {
                (dto as Record<keyof UpdateContract, string | number>)[field] = value;
            }
    };

    const rawDate = formValue['contractDate'];

    if (rawDate && typeof rawDate === 'string' && rawDate !== '') {
      // L'input date HTML5 renvoie "yyyy-MM-dd", on le convertit en ISO complet pour .NET
      dto.contractDate = new Date(rawDate + 'T00:00:00Z').toISOString();
    };

    return dto;
  };
}