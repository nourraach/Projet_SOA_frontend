import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  /**
   * Obtenir les headers avec le token
   */
  private getHeaders(): { headers: HttpHeaders } {
    const token = localStorage.getItem('token');
    console.log('🔐 [ProfileService] Token récupéré:', token ? 'Présent ✅' : 'Absent ❌');
    
    if (!token) {
      console.error('❌ [ProfileService] Aucun token trouvé !');
    }
    
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      })
    };
  }

  /**
   * Mettre à jour le profil utilisateur
   */
  updateProfile(userId: number, data: { nom: string; email: string }): Observable<any> {
    console.log('📤 [ProfileService] Mise à jour du profil:', userId, data);
    return this.http.put(`${this.apiUrl}/api/users/${userId}`, data, this.getHeaders());
  }

  /**
   * Changer le mot de passe
   */
  changePassword(userId: number, passwords: { currentPassword: string; newPassword: string }): Observable<any> {
    console.log('📤 [ProfileService] Changement de mot de passe pour userId:', userId);
    return this.http.put(`${this.apiUrl}/api/users/${userId}/password`, passwords, this.getHeaders());
  }

  /**
   * Récupérer les informations de l'utilisateur connecté
   */
  getCurrentUser(): Observable<any> {
    console.log('📤 [ProfileService] Récupération de l\'utilisateur connecté');
    return this.http.get(`${this.apiUrl}/api/users/me`);
  }
}
