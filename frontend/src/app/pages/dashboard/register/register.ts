import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserRolePipe } from '../../../shared/user-role-pipe';
import { Auth } from '../../../services/auth';
import { USER_ROLE } from '../../../constants/user-role';
import { ErrorService } from '../../../services/error-service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, UserRolePipe],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private fb: FormBuilder = inject(FormBuilder);
  private auth: Auth = inject(Auth);
  error: ErrorService = inject(ErrorService);

  registerForm: FormGroup = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    role: [USER_ROLE.VENDOR]
  });

  roles: typeof USER_ROLE[keyof typeof USER_ROLE][] = Object.values(USER_ROLE);

  onSubmit(): void{
    this.error.clearError(this.error.category.register);
    if (this.registerForm.invalid) return;
    this.auth.register(this.registerForm.value).subscribe({
      next:(): void => this.registerForm.reset(),
      error:(err: unknown): void => this.error.setError(this.error.category.register, err)
    });
  }
}
