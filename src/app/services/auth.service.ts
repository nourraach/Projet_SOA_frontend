import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { LoginRequest, RegisterRequest, AuthResponse, User } from '../models/interfaces';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/api/auth`;
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<User | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public get isAuthenticated(): boolean {
    return !!this.getToken();
  }

  public hasRole(role: 'USER' | 'ADMIN'): boolean {
    const user = this.currentUserValue;
    return user?.role === role;
  }

  public isAdmin(): boolean {
    return this.hasRole('ADMIN');
  }

  public isUser(): boolean {
    return this.hasRole('USER');
  }

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, request).pipe(
      tap(response => {
        if (response.token) {
          this.saveAuthData(response);
        }
      })
    );
  }

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, request).pipe(
      tap(response => {
        if (response.token) {
          this.saveAuthData(response);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  private saveAuthData(response: AuthResponse): void {
    console.log('🔐 [AuthService] Sauvegarde du token:', response.token ? 'Token présent' : 'Token absent');
    localStorage.setItem('token', response.token);
    
    // Créer l'objet User à partir de la réponse
    const user: User = {
      id: response.id,
      nom: response.nom,
      email: response.email,
      role: response.role
    };
    
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUserSubject.next(user);
    console.log('✅ [AuthService] Token et user sauvegardés dans localStorage');
  }

  getUserId(): number | null {
    const user = this.currentUserValue;
    return user ? user.id : null;
  }
}
