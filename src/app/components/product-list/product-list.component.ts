import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { FavoriService } from '../../services/favori.service';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { Produit, Categorie } from '../../models/interfaces';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {

  produits: Produit[] = [];
  produitsFiltered: Produit[] = [];
  loading = true;

  // Filtres
  searchTerm: string = '';
  selectedCategory: string = '';
  
  // Liste des catégories (sera remplie dynamiquement)
  categories: string[] = [];
  
  // Liste des catégories prédéfinies (fallback) - correspondant à votre BDD
  categoriesPredefinies: string[] = [
    'Maquillage',
    'Soin visage',
    'Parfum',
    'Soin cheveux'  ];

  // Favoris
  favorisMap: Map<number, boolean> = new Map();
  isAuthenticated = false;

  // Modal détails produit
  showModal = false;
  selectedProduct: Produit | null = null;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private favoriService: FavoriService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Vérifier si l'utilisateur est connecté
    this.authService.currentUser.subscribe(user => {
      this.isAuthenticated = !!user;
      if (this.isAuthenticated) {
        this.loadFavorisStatus();
      }
    });
    
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAll().subscribe({
      next: data => {
        console.log('📦 [Products] Produits chargés:', data);
        
        // Vérifier la structure d'un produit
        if (data.length > 0) {
          console.log('🔍 [Products] Structure du premier produit:', data[0]);
          console.log('🏷️ [Products] Catégorie du premier produit:', data[0].categorie);
          console.log('🔍 [Products] Type de catégorie:', typeof data[0].categorie);
        }
        
        // Extraire les catégories uniques des produits
        // Gérer à la fois string et objet
        const categoriesFromProducts = [...new Set(data
          .map(p => {
            if (typeof p.categorie === 'string') {
              return p.categorie;
            } else if (p.categorie && typeof p.categorie === 'object') {
              return p.categorie.nom_cat;
            }
            return null;
          })
          .filter(cat => cat)
        )] as string[];
        
        console.log('📂 [Products] Catégories trouvées dans les produits:', categoriesFromProducts);
        
        // Utiliser les catégories des produits si disponibles, sinon utiliser les prédéfinies
        if (categoriesFromProducts.length > 0) {
          this.categories = categoriesFromProducts.sort();
          console.log('✅ [Products] Utilisation des catégories dynamiques:', this.categories);
        } else {
          this.categories = this.categoriesPredefinies;
          console.log('⚠️ [Products] Utilisation des catégories prédéfinies (fallback)');
        }
        
        this.produits = data;
        this.produitsFiltered = data;
        this.loading = false;
      },
      error: err => {
        console.error('❌ [Products] Erreur chargement:', err);
        this.loading = false;
      }
    });
  }

  /**
   * Appliquer les filtres
   */
  applyFilters(): void {
    console.log('🔍 [Filter] Recherche:', this.searchTerm);
    console.log('📂 [Filter] Catégorie sélectionnée:', this.selectedCategory);
    
    this.produitsFiltered = this.produits.filter(produit => {
      // Filtre par recherche (nom, marque, description)
      const matchSearch = !this.searchTerm || 
        produit.libelle?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        produit.marque?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (produit.description_courte || produit.descriptionCourte)?.toLowerCase().includes(this.searchTerm.toLowerCase());

      // Filtre par catégorie - gérer string ET objet
      let matchCategory = !this.selectedCategory;
      
      if (this.selectedCategory) {
        if (typeof produit.categorie === 'string') {
          // Catégorie est une string directe
          matchCategory = produit.categorie === this.selectedCategory;
          console.log(`🏷️ [Filter] Produit "${produit.libelle}" - Catégorie (string): "${produit.categorie}" - Match: ${matchCategory}`);
        } else if (produit.categorie && typeof produit.categorie === 'object' && 'nom_cat' in produit.categorie) {
          // Catégorie est un objet avec nom_cat
          matchCategory = produit.categorie.nom_cat === this.selectedCategory;
          console.log(`🏷️ [Filter] Produit "${produit.libelle}" - Catégorie (objet): "${produit.categorie.nom_cat}" - Match: ${matchCategory}`);
        } else {
          console.log(`⚠️ [Filter] Produit "${produit.libelle}" - Pas de catégorie`);
        }
      }

      return matchSearch && matchCategory;
    });
    
    console.log('✅ [Filter] Résultats filtrés:', this.produitsFiltered.length, 'produits');
  }

  /**
   * Réinitialiser les filtres
   */
  resetFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.produitsFiltered = this.produits;
  }

  /**
   * Sélectionner une catégorie
   */
  selectCategory(category: string): void {
    console.log('🎯 [Filter] Catégorie cliquée:', category);
    console.log('📦 [Filter] Nombre total de produits:', this.produits.length);
    
    this.selectedCategory = category;
    
    // Log des catégories de tous les produits
    console.log('📂 [Filter] Catégories dans les produits:');
    this.produits.forEach(p => {
      const catName = this.getCategoryName(p.categorie);
      console.log(`  - ${p.libelle}: "${catName}"`);
    });
    
    console.log('🔍 [Filter] Avant filtrage - selectedCategory:', this.selectedCategory);
    this.applyFilters();
    console.log('✅ [Filter] Après filtrage - Résultats:', this.produitsFiltered.length);
  }

  /**
   * Ouvrir le modal avec les détails du produit
   */
  openProductDetails(product: Produit): void {
    this.selectedProduct = product;
    this.showModal = true;
  }

  /**
   * Fermer le modal
   */
  closeModal(): void {
    this.showModal = false;
    this.selectedProduct = null;
  }

  /**
   * Ajouter au panier
   */
  addToCart(produit: Produit): void {
    const id = this.getProductId(produit);
    console.log('🛒 [ProductList] Ajout au panier - ProduitId:', id);
    console.log('🔐 [ProductList] Token:', localStorage.getItem('token') ? 'Présent' : 'Absent');
    
    this.cartService.addProduct(id, 1).subscribe({
      next: (response) => {
        console.log('✅ [ProductList] Produit ajouté:', response);
        alert("Produit ajouté au panier !");
      },
      error: (err) => {
        console.error('❌ [ProductList] Erreur ajout panier:', err);
        console.error('❌ [ProductList] Status:', err.status);
        console.error('❌ [ProductList] Message:', err.message);
        console.error('❌ [ProductList] Error complet:', err.error);
        alert("Erreur lors de l'ajout au panier");
      }
    });
  }

  /**
   * Aller au panier
   */
  goToCart(): void {
    this.router.navigate(['/cart']);
  }

  /**
   * Obtenir le nom de la catégorie (string ou objet) - Version améliorée
   */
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
  getProductId(produit: Produit): number {
    return produit.id_produit || produit.idProduit || 0;
  }

  /**
   * Charger le statut des favoris pour tous les produits
   */
  loadFavorisStatus(): void {
    if (!this.isAuthenticated) return;

    this.favoriService.getMesFavoris().subscribe({
      next: (favoris) => {
        this.favorisMap.clear();
        favoris.forEach(f => {
          const produitId = this.getProductId(f.produit);
          if (produitId) {
            this.favorisMap.set(produitId, true);
          }
        });
      },
      error: (err) => {
        console.error('Erreur chargement favoris:', err);
      }
    });
  }

  /**
   * Vérifier si un produit est dans les favoris
   */
  isFavori(produitId: number): boolean {
    return this.favorisMap.get(produitId) || false;
  }

  /**
   * Toggle favori (ajouter/retirer)
   */
  toggleFavori(produitId: number, event: Event): void {
    event.stopPropagation();
    
    if (!this.isAuthenticated) {
      alert('Vous devez être connecté pour ajouter des favoris');
      this.router.navigate(['/login']);
      return;
    }

    const estFavori = this.isFavori(produitId);
    
    this.favoriService.toggleFavori(produitId, estFavori).subscribe({
      next: () => {
        this.favorisMap.set(produitId, !estFavori);
      },
      error: (err) => {
        console.error('Erreur toggle favori:', err);
        alert('Erreur lors de la modification des favoris');
      }
    });
  }

  /**
   * Méthode de debug pour tester les filtres
   */
  debugFilters(): void {
    console.log('🐛 [DEBUG] === ÉTAT ACTUEL DES FILTRES ===');
    console.log('🔍 Terme de recherche:', this.searchTerm);
    console.log('📂 Catégorie sélectionnée:', this.selectedCategory);
    console.log('📦 Nombre total de produits:', this.produits.length);
    console.log('🎯 Produits filtrés:', this.produitsFiltered.length);
    console.log('📋 Catégories disponibles:', this.categories);
    
    console.log('\n🔍 [DEBUG] === DÉTAIL DES PRODUITS ===');
    this.produits.forEach((p, index) => {
      const catName = this.getCategoryName(p.categorie);
      console.log(`${index + 1}. ${p.libelle} - Catégorie: "${catName}" (Type: ${typeof p.categorie})`);
    });
    
    console.log('\n🎯 [DEBUG] === TEST DE FILTRAGE MANUEL ===');
    const testFilter = this.produits.filter(produit => {
      const matchSearch = !this.searchTerm || 
        produit.libelle?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        produit.marque?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        produit.descriptionCourte?.toLowerCase().includes(this.searchTerm.toLowerCase());

      let matchCategory = !this.selectedCategory;
      
      if (this.selectedCategory) {
        if (typeof produit.categorie === 'string') {
          matchCategory = produit.categorie === this.selectedCategory;
        } else if (produit.categorie && typeof produit.categorie === 'object' && 'nom_Cat' in produit.categorie) {
          matchCategory = produit.categorie.nom_Cat === this.selectedCategory;
        }
      }

      console.log(`  - ${produit.libelle}: Search(${matchSearch}) + Category(${matchCategory}) = ${matchSearch && matchCategory}`);
      return matchSearch && matchCategory;
    });
    
    console.log(`✅ [DEBUG] Résultat du test manuel: ${testFilter.length} produits`);
    
    // Forcer un nouveau filtrage
    this.applyFilters();
  }
}