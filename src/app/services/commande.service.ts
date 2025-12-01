import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Commande } from '../models/interfaces';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CommandeService {
  private apiUrl = `${environment.apiUrl}/orders`;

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

  /**
   * Passer la commande (checkout) pour l'utilisateur connecté
   */
  checkout(): Observable<Commande> {
    const currentUser = localStorage.getItem('currentUser');
    
    console.log('🛒 [CommandeService] Checkout');
    
    if (!currentUser) {
      console.error('❌ [CommandeService] Utilisateur non connecté');
      throw new Error('Utilisateur non connecté');
    }
    
    const user = JSON.parse(currentUser);
    const userId = user.id;
    
    console.log('🆔 [CommandeService] UserId:', userId);
    console.log('📡 [CommandeService] Calling:', `${this.apiUrl}/${userId}/checkout`);
    
    return this.http.post<Commande>(`${this.apiUrl}/${userId}/checkout`, {}, this.getAuthHeaders());
  }

  /**
   * Récupérer toutes les commandes de l'utilisateur connecté
   * Le backend utilise automatiquement l'utilisateur depuis le token JWT
   */
  getOrders(): Observable<Commande[]> {
    return this.http.get<Commande[]>(`${this.apiUrl}`, this.getAuthHeaders());
  }

  /**
   * Récupérer une commande par son ID
   * @param orderId ID de la commande
   */
  getOrderById(orderId: number): Observable<Commande> {
    return this.http.get<Commande>(`${this.apiUrl}/${orderId}`, this.getAuthHeaders());
  }
}
