import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  success: boolean;
  data?: {
    user: User;
    token: string;
  };
  message?: string;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8000/api';
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  });

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    // Vérifier si un token existe dans le localStorage
    this.checkAuthStatus();
  }

  private checkAuthStatus(): void {
    const token = localStorage.getItem('auth_token');
    const user = localStorage.getItem('current_user');
    
    if (token && user) {
      this.currentUserSubject.next(JSON.parse(user));
      this.setAuthHeaders(token);
    }
  }

  private setAuthHeaders(token: string): void {
    this.headers = this.headers.set('Authorization', `Bearer ${token}`);
  }

  // Connexion
  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, credentials, { headers: this.headers })
      .pipe(
        tap(response => {
          if (response.success && response.data) {
            localStorage.setItem('auth_token', response.data.token);
            localStorage.setItem('current_user', JSON.stringify(response.data.user));
            this.currentUserSubject.next(response.data.user);
            this.setAuthHeaders(response.data.token);
          }
        })
      );
  }

  // Inscription
  register(userData: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/register`, userData, { headers: this.headers })
      .pipe(
        tap(response => {
          if (response.success && response.data) {
            localStorage.setItem('auth_token', response.data.token);
            localStorage.setItem('current_user', JSON.stringify(response.data.user));
            this.currentUserSubject.next(response.data.user);
            this.setAuthHeaders(response.data.token);
          }
        })
      );
  }

  // Déconnexion
  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/logout`, {}, { headers: this.headers })
      .pipe(
        tap(() => {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('current_user');
          this.currentUserSubject.next(null);
        })
      );
  }

  // Vérifier si l'utilisateur est connecté
  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  // Obtenir l'utilisateur actuel
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  // Obtenir le token
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  // Rafraîchir les headers avec le token actuel
  refreshHeaders(): void {
    const token = this.getToken();
    if (token) {
      this.setAuthHeaders(token);
    }
  }
}
