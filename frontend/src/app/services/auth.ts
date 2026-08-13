import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../environments/environment';
import { Router } from '@angular/router';
import { AuthResponse, RegisterDto } from '../models/site.models';
import { Observable } from 'rxjs';
import { PATH } from '../constants/path';

//Constante pour éviter les strings dans le code donc vaut mieux qu'ils restent là pour le moment.
const JWT_TOKEN = "jwt_token" as const;

interface JwtPayload{
  username: string,
  role: string
}
const PETIT_BONHOMME = '.' as const //Constante complètement inutile. Juste pour la blague, les apostrophes les yeux, le point la bouche. Regardez, ils se ressemblent 😲

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private http: HttpClient = inject(HttpClient);
  private readonly apiUrl: string = environment.apiUrl;
  private router: Router = inject(Router);
  isAuthenticated: WritableSignal<boolean> = signal<boolean>(!!localStorage.getItem(JWT_TOKEN));
  currentUsername: WritableSignal<string | null> = signal<string | null>(this.getUsername());
  currentUserRole: WritableSignal<string | null> = signal<string | null>(this.getRole());


  login(username: string, password: string): Observable<AuthResponse>{
    return this.http.post<AuthResponse>(`${this.apiUrl}/${PATH.auth}/${PATH.login}/`,{username, password});
  }

  register(dto: RegisterDto): Observable<AuthResponse>{
    return this.http.post<AuthResponse>(`${this.apiUrl}/${PATH.auth}/${PATH.register}/`, dto)
  }

  saveSession(response: AuthResponse): void{
    localStorage.setItem(JWT_TOKEN, response.token);
    this.isAuthenticated.set(true);
    this.currentUsername.set(response.username);
    this.currentUserRole.set(response.role);
    this.router.navigate([`/${PATH.dashboard}`])
  }

  getToken(): string | null{
    return localStorage.getItem(JWT_TOKEN);
  }
  
  logout(): void{
    localStorage.removeItem(JWT_TOKEN);
    this.isAuthenticated.set(false);
    this.router.navigate([`/${PATH.login}`])
  }

  private getPayload(): JwtPayload | null{
    const token: string | null = this.getToken();
    if (!token) return null;
    try{
      const payload: JwtPayload = JSON.parse(atob(token.split(PETIT_BONHOMME)[1]));
      return payload;
    }catch(err){
      return null;
    }
  }

  private getUsername(): string | null{
    return this.getPayload()?.username ?? null;
  }

  private getRole(): string | null{
    return this.getPayload()?.role ?? null;
  }
}
