import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Panier } from '../models/interfaces';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class CartService {
  private apiUrl = 'http://localhost:9108/cart';

  constructor(private http: HttpClient) {}

  // S'assurer que les headers incluent le content-type
  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      }),
      withCredentials: true // Important pour CORS avec credentials
    };
  }

  getCart(): Observable<any> {
    return this.http.get(`${this.apiUrl}`, this.getHeaders());
  }

  addProduct(productId: number, quantite: number = 1): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/add/${productId}?quantite=${quantite}`, 
      {}, 
      this.getHeaders()
    );
  }


  /**
   * Retirer un produit du panier
   * @param produitId ID du produit à retirer
   */
  removeProduct(produitId: number): Observable<Panier> {
    return this.http.delete<Panier>(`${this.apiUrl}/remove/${produitId}`);
  }

  /**
   * Appliquer un code promo
   * @param code Code promo à appliquer
   */
  applyPromo(code: string): Observable<Panier> {
    return this.http.post<Panier>(`${this.apiUrl}/applyPromo/${code}`, {});
  }

  /**
   * Retirer le code promo
   */
  removePromo(): Observable<Panier> {
    return this.http.delete<Panier>(`${this.apiUrl}/removePromo`);
  }

  /**
   * Vider le panier
   */
  clearCart(): Observable<Panier> {
    return this.http.delete<Panier>(`${this.apiUrl}/clear`);
  }
}

