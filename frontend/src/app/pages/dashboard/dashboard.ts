import { Component, inject, WritableSignal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Auth } from '../../services/auth';
import { UserRolePipe } from '../../shared/user-role-pipe';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, RouterOutlet, UserRolePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  auth: Auth = inject(Auth);
  currentUsername: WritableSignal<string | null> = this.auth.currentUsername;
  currentUserRole: WritableSignal<string | null> = this.auth.currentUserRole;
  logout(): void{
    this.auth.logout();
  }
}
