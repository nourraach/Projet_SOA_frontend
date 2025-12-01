import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Panier } from '../models/interfaces';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class CartService {
  private apiUrl = 'http://localhost:9104/cart';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): { headers: HttpHeaders } {
    const token = localStorage.getItem('token');
    console.log('🔑 [CartService] Token:', token ? 'Présent ✅' : 'ABSENT ❌');
    
    if (!token) {
      console.error('❌ [CartService] Pas de token!');
      throw new Error('Non authentifié');
    }

    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      })
    };
  }

  getCart(): Observable<any> {
    console.log('🛒 [CartService] getCart()');
    return this.http.get(`${this.apiUrl}`, this.getAuthHeaders());
  }

  addProduct(productId: number, quantite: number = 1): Observable<any> {
    console.log('➕ [CartService] addProduct:', productId);
    return this.http.post(
      `${this.apiUrl}/add/${productId}?quantite=${quantite}`, 
      {}, 
      this.getAuthHeaders()
    );
  }

  /**
   * Retirer un produit du panier
   * @param produitId ID du produit à retirer
   */
  removeProduct(produitId: number): Observable<Panier> {
    return this.http.delete<Panier>(`${this.apiUrl}/remove/${produitId}`, this.getAuthHeaders());
  }

  /**
   * Appliquer un code promo
   * @param code Code promo à appliquer
   */
  applyPromo(code: string): Observable<Panier> {
    return this.http.post<Panier>(`${this.apiUrl}/applyPromo/${code}`, {}, this.getAuthHeaders());
  }

  /**
   * Retirer le code promo
   */
  removePromo(): Observable<Panier> {
    return this.http.delete<Panier>(`${this.apiUrl}/removePromo`, this.getAuthHeaders());
  }

  /**
   * Vider le panier
   */
  clearCart(): Observable<Panier> {
    return this.http.delete<Panier>(`${this.apiUrl}/clear`, this.getAuthHeaders());
  }
}

