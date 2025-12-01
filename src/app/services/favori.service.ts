import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { FavoriResponse } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class FavoriService {
  private apiUrl = `${environment.apiUrl}/api/favoris`;
  
  private favorisCountSubject = new BehaviorSubject<number>(0);
  public favorisCount$ = this.favorisCountSubject.asObservable();

  constructor(private http: HttpClient) {}

  // ⭐ Ajouter cette méthode pour les headers avec token
  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      }),
      withCredentials: true
    };
  }

  /**
   * Ajouter un produit aux favoris
   */
  ajouterAuxFavoris(produitId: number): Observable<FavoriResponse> {
    return this.http.post<FavoriResponse>(
      `${this.apiUrl}/produit/${produitId}`, 
      {}, 
      this.getHeaders() // ⭐ AJOUTER LES HEADERS
    ).pipe(
      tap(() => this.refreshCount())
    );
  }

  /**
   * Retirer un produit des favoris
   */
  retirerDesFavoris(produitId: number): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/produit/${produitId}`,
      this.getHeaders() // ⭐ AJOUTER LES HEADERS
    ).pipe(
      tap(() => this.refreshCount())
    );
  }

  /**
   * Obtenir tous les favoris de l'utilisateur connecté
   */
  getMesFavoris(): Observable<FavoriResponse[]> {
    return this.http.get<FavoriResponse[]>(
      this.apiUrl, 
      this.getHeaders() // ⭐ AJOUTER LES HEADERS
    );
  }

  /**
   * Vérifier si un produit est dans les favoris
   */
  estDansFavoris(produitId: number): Observable<{ estFavori: boolean }> {
    return this.http.get<{ estFavori: boolean }>(
      `${this.apiUrl}/produit/${produitId}/check`,
      this.getHeaders() // ⭐ AJOUTER LES HEADERS
    );
  }

  /**
   * Obtenir le nombre de favoris
   */
  getNombreFavoris(): Observable<{ count: number }> {
    return this.http.get<{ count: number }>(
      `${this.apiUrl}/count`,
      this.getHeaders() // ⭐ AJOUTER LES HEADERS
    ).pipe(
      tap(response => this.favorisCountSubject.next(response.count))
    );
  }

  /**
   * Rafraîchir le compteur de favoris
   */
  refreshCount(): void {
    this.getNombreFavoris().subscribe();
  }

  /**
   * Toggle favori (ajouter ou retirer)
   */
  toggleFavori(produitId: number, estFavori: boolean): Observable<any> {
    if (estFavori) {
      return this.retirerDesFavoris(produitId);
    } else {
      return this.ajouterAuxFavoris(produitId);
    }
  }
}