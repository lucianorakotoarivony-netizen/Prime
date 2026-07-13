import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { ErrorService } from '../../services/error-service';
import { AuthResponse } from '../../models/site.models';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private auth: Auth = inject(Auth);
  error : ErrorService = inject(ErrorService);
  username: WritableSignal<string> = signal<string>('');
  password: WritableSignal<string> = signal<string>('');

  onSubmit(): void{
    this.error.clearError(this.error.category.login)
    this.auth.login(this.username(), this.password()).subscribe({
      next:(response: AuthResponse): void => this.auth.saveSession(response),
      error:(err: unknown): void => {
        this.error.setError(this.error.category.login, err);
      }
    })
  }
}
