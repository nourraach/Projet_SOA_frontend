import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { User } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Essayer différentes URLs possibles
  private apiUrl = `${environment.apiUrl}/api/users`;

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): { headers: HttpHeaders } {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Non authentifié');
    }
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      })
    };
  }

  getAllUsers(): Observable<User[]> {
    const token = localStorage.getItem('token');
    console.log('📡 [UserService] GET', this.apiUrl);
    console.log('🔑 [UserService] Token présent:', !!token);
    console.log('🔑 [UserService] Token:', token?.substring(0, 20) + '...');
    return this.http.get<User[]>(this.apiUrl, this.getAuthHeaders());
  }

  deleteUser(userId: number): Observable<void> {
    console.log('🗑️ [UserService] DELETE', `${this.apiUrl}/${userId}`);
    return this.http.delete<void>(`${this.apiUrl}/${userId}`, this.getAuthHeaders());
  }

  createUser(user: Partial<User>): Observable<User> {
    console.log('➕ [UserService] POST', this.apiUrl);
    return this.http.post<User>(this.apiUrl, user, this.getAuthHeaders());
  }
}
