import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'userRole',
})
export class UserRolePipe implements PipeTransform {
  private readonly labels: Record<string, string> ={
    VENDOR: "Vendeur",
    MANAGER: "Responsable d'équipe"
  }
  transform(value: string | null | undefined): string {
    if (!value) return "Inconnu"
    return this.labels[value] || value;
  }
}
