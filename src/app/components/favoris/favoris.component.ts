import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FavoriService } from '../../services/favori.service';
import { CartService } from '../../services/cart.service';
import { FavoriResponse, Categorie } from '../../models/interfaces';

@Component({
  selector: 'app-favoris',
  imports: [CommonModule, RouterModule],
  templateUrl: './favoris.component.html',
  styleUrl: './favoris.component.css'
})
export class FavorisComponent implements OnInit {
  favoris: FavoriResponse[] = [];
  loading = true;

  constructor(
    private favoriService: FavoriService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFavoris();
  }

  loadFavoris(): void {
    this.favoriService.getMesFavoris().subscribe({
      next: (data) => {
        this.favoris = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur chargement favoris:', err);
        this.loading = false;
      }
    });
  }

  retirerDesFavoris(produitId: number): void {
    if (confirm('Retirer ce produit de vos favoris ?')) {
      this.favoriService.retirerDesFavoris(produitId).subscribe({
        next: () => {
          this.favoris = this.favoris.filter(f => f.produit.idProduit !== produitId);
        },
        error: (err) => {
          console.error('Erreur suppression favori:', err);
          alert('Erreur lors de la suppression');
        }
      });
    }
  }

  addToCart(produitId: number): void {
    this.cartService.addProduct(produitId).subscribe({
      next: () => {
        alert('Produit ajouté au panier !');
      },
      error: (err) => {
        console.error('Erreur ajout panier:', err);
        alert('Erreur lors de l\'ajout au panier');
      }
    });
  }

  getCategoryName(categorie: string | Categorie | any | undefined): string {
    if (!categorie) return '';
    if (typeof categorie === 'string') return categorie;
    if (typeof categorie === 'object') {
      // Gérer toutes les variations possibles de noms de propriétés
      return categorie.nom_cat || categorie.nom_Cat || categorie.libelle || categorie.name || '';
    }
    return '';
  }

  /**
   * Obtenir l'ID du produit (gère les deux formats)
   */
  getProductId(produit: any): number {
    return produit.id_produit || produit.idProduit || 0;
  }

  goToProducts(): void {
    this.router.navigate(['/products']);
  }
}
