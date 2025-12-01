import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Commande } from '../models/interfaces';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CommandeService {
  private apiUrl = `${environment.apiUrl}/orders`;

  constructor(private http: HttpClient) {}

  /**
   * Passer la commande (checkout) pour l'utilisateur connecté
   * Le backend utilise automatiquement l'utilisateur depuis le token JWT
   */
  checkout(): Observable<Commande> {
    return this.http.post<Commande>(`${this.apiUrl}/checkout`, {});
  }

  /**
   * Récupérer toutes les commandes de l'utilisateur connecté
   * Le backend utilise automatiquement l'utilisateur depuis le token JWT
   */
  getOrders(): Observable<Commande[]> {
    return this.http.get<Commande[]>(`${this.apiUrl}`);
  }

  /**
   * Récupérer une commande par son ID
   * @param orderId ID de la commande
   */
  getOrderById(orderId: number): Observable<Commande> {
    return this.http.get<Commande>(`${this.apiUrl}/${orderId}`);
  }
}
