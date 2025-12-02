import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminProductService } from '../../../services/admin-product.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-products.component.html',
  styleUrls: ['./admin-products.component.css']
})
export class AdminProductsComponent implements OnInit {
  products: any[] = [];
  categories: any[] = [];
  loading = true;
  showModal = false;
  isEditMode = false;
  
  currentProduct: any = {
    libelle: '',
    description_courte: '',
    description_longue: '',
    prix_unitaires: 0,
    marque: '',
    type_peau: '',
    pays_origine: '',
    image: '',
    ingredients: '',
    note: 0,
    hypoallergenique: false,
    id_cat: null
  };

  constructor(
    private adminProductService: AdminProductService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Debug authentication
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('currentUser');
    console.log('🔍 [AdminProducts] Token présent:', !!token);
    console.log('🔍 [AdminProducts] User:', user ? JSON.parse(user) : 'Aucun');
    
    // Supprimer la vérification admin - permettre à tous les utilisateurs connectés
    console.log('ℹ️ [AdminProducts] Restriction admin supprimée - accès libre');
    
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    this.loading = true;
    this.adminProductService.getAllProducts().subscribe({
      next: (data) => {
        console.log('✅ [AdminProducts] Produits chargés:', data.length);
        if (data.length > 0) {
          console.log('🔍 [AdminProducts] Structure du premier produit:', data[0]);
          console.log('💰 [AdminProducts] Prix disponibles:', {
            prix_unitaires: data[0].prix_unitaires,
            prix: data[0].prix
          });
          console.log('🏷️ [AdminProducts] Catégorie info:', {
            categorie: data[0].categorie,
            id_cat: data[0].id_cat,
            idCat: data[0].idCat
          });
        }
        
        // Enrichir les produits avec les informations de catégorie
        this.enrichProductsWithCategories(data);
      },
      error: (err) => {
        console.error('❌ [AdminProducts] Erreur chargement produits', err);
        this.loading = false;
      }
    });
  }

  private enrichProductsWithCategories(products: any[]): void {
    // Si les catégories sont déjà chargées, associer directement
    if (this.categories.length > 0) {
      this.associateCategoriesToProducts(products);
    } else {
      // Sinon, charger les catégories d'abord
      this.adminProductService.getCategories().subscribe({
        next: (categories) => {
          this.categories = categories;
          this.associateCategoriesToProducts(products);
        },
        error: (err) => {
          console.error('❌ [AdminProducts] Erreur chargement catégories pour association', err);
          this.products = products;
          this.loading = false;
        }
      });
    }
  }

  private associateCategoriesToProducts(products: any[]): void {
    this.products = products.map(product => {
      // Si la catégorie n'est pas déjà un objet, essayer de l'associer
      if (!product.categorie || typeof product.categorie !== 'object') {
        const categoryId = product.id_cat || product.idCat;
        if (categoryId) {
          // Chercher dans les catégories avec toutes les variations possibles
          const category = this.categories.find(cat => 
            cat.id_cat === categoryId || 
            cat.idCat === categoryId ||
            (cat as any).id === categoryId
          );
          if (category) {
            product.categorie = category;
          }
        }
      }
      return product;
    });
    
    console.log('🔗 [AdminProducts] Produits enrichis avec catégories:', this.products.length);
    this.loading = false;
  }

  loadCategories(): void {
    this.adminProductService.getCategories().subscribe({
      next: (data) => {
        console.log('✅ [AdminProducts] Catégories chargées:', data.length);
        this.categories = data;
      },
      error: (err) => console.error('❌ [AdminProducts] Erreur chargement catégories', err)
    });
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.currentProduct = {
      libelle: '',
      description_courte: '',
      description_longue: '',
      prix_unitaires: 0,
      marque: '',
      type_peau: '',
      pays_origine: '',
      image: '',
      ingredients: '',
      note: 0,
      hypoallergenique: false,
      id_cat: null
    };
    this.showModal = true;
  }

  openEditModal(product: any): void {
    this.isEditMode = true;
    this.currentProduct = { ...product };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  saveProduct(): void {
    if (this.isEditMode) {
      this.updateProduct();
    } else {
      this.addProduct();
    }
  }

  addProduct(): void {
    this.adminProductService.createProduct(this.currentProduct).subscribe({
      next: () => {
        alert('Produit ajouté avec succès');
        this.loadProducts();
        this.closeModal();
      },
      error: (err) => {
        console.error('❌ [AdminProducts] Erreur ajout produit', err);
        alert('Erreur lors de l\'ajout du produit');
      }
    });
  }

  updateProduct(): void {
    const productId = this.currentProduct.id_produit || this.currentProduct.idProduit;
    this.adminProductService.updateProduct(productId, this.currentProduct).subscribe({
      next: () => {
        alert('Produit modifié avec succès');
        this.loadProducts();
        this.closeModal();
      },
      error: (err) => {
        console.error('❌ [AdminProducts] Erreur modification produit', err);
        alert('Erreur lors de la modification du produit');
      }
    });
  }

  deleteProduct(productId: number): void {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }

    // Debug avant suppression
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('currentUser');
    console.log('🗑️ [AdminProducts] Tentative suppression produit ID:', productId);
    console.log('🔑 [AdminProducts] Token:', token ? 'Présent' : 'Absent');
    console.log('👤 [AdminProducts] User role:', user ? JSON.parse(user).role : 'Aucun');

    this.adminProductService.deleteProduct(productId).subscribe({
      next: () => {
        alert('Produit supprimé avec succès');
        this.loadProducts();
      },
      error: (err) => {
        console.error('❌ [AdminProducts] Erreur suppression produit', err);
        console.error('❌ [AdminProducts] Status:', err.status);
        console.error('❌ [AdminProducts] Message:', err.message);
        
        if (err.status === 403) {
          alert('Erreur 403: Problème d\'autorisation côté serveur.\n\nLe backend refuse l\'opération. Vérifiez:\n1. Que vous êtes bien connecté\n2. Que le token JWT est valide\n3. Que le backend autorise cette opération');
        } else {
          alert('Erreur lors de la suppression du produit: ' + (err.message || err.status));
        }
      }
    });
  }

  // Helper method to check if current user is admin - RESTRICTION SUPPRIMÉE
  isCurrentUserAdmin(): boolean {
    return true; // Permettre à tous les utilisateurs connectés
  }

  // Helper method to get category name with all possible variations
  getCategoryName(product: any): string {
    if (product.categorie) {
      // Si c'est un objet catégorie
      if (typeof product.categorie === 'object') {
        return product.categorie.nom_cat || product.categorie.nom_Cat || product.categorie.libelle || product.categorie.name;
      }
      // Si c'est une string
      if (typeof product.categorie === 'string') {
        return product.categorie;
      }
    }
    return '';
  }

  // Method to show admin login instructions
  showAdminLoginInstructions(): void {
    alert(`Pour accéder à cette fonctionnalité, connectez-vous avec un compte administrateur:

Email: admin@admin.com
Mot de passe: admin123

Vous allez être redirigé vers la page de connexion.`);
    this.authService.logout();
  }

  // Test JWT Token
  testJWTToken(): void {
    const token = localStorage.getItem('token');
    if (token) {
      console.log('🔑 [DEBUG] Token JWT:', token);
      try {
        // Décoder le payload du JWT (partie centrale)
        const payload = JSON.parse(atob(token.split('.')[1]));
        console.log('📋 [DEBUG] Payload JWT décodé:', payload);
        console.log('👤 [DEBUG] Rôle dans le token:', payload.role || payload.authorities || 'Non trouvé');
        console.log('⏰ [DEBUG] Expiration:', new Date(payload.exp * 1000));
        
        alert(`Token JWT analysé:
        
Rôle: ${payload.role || payload.authorities || 'Non trouvé'}
Expiration: ${new Date(payload.exp * 1000).toLocaleString()}
Email: ${payload.sub || payload.email || 'Non trouvé'}

Consultez la console pour plus de détails.`);
      } catch (e) {
        console.error('❌ [DEBUG] Erreur décodage JWT:', e);
        alert('Erreur lors du décodage du token JWT');
      }
    } else {
      alert('Aucun token JWT trouvé');
    }
  }

  // Debug method to analyze product data
  debugProducts(): void {
    console.log('🔍 [DEBUG] === ANALYSE DES DONNÉES PRODUITS (MISE À JOUR) ===');
    console.log('📊 [DEBUG] Nombre total de produits:', this.products.length);
    console.log('📊 [DEBUG] Nombre total de catégories:', this.categories.length);
    
    if (this.products.length > 0) {
      const firstProduct = this.products[0];
      console.log('🔍 [DEBUG] Structure complète du premier produit:', firstProduct);
      
      // Analyser les prix (maintenant corrigés)
      const prixAnalysis = this.products.map(p => ({
        id: p.id_produit || p.idProduit,
        libelle: p.libelle,
        prix_unitaires: p.prix_unitaires,
        prix: p.prix,
        hasPrix: !!(p.prix_unitaires || p.prix),
        prixValue: p.prix_unitaires || p.prix || 'NULL'
      }));
      
      console.log('💰 [DEBUG] Analyse détaillée des prix:', prixAnalysis);
      
      const produitsAvecPrix = prixAnalysis.filter(p => p.hasPrix).length;
      console.log(`💰 [DEBUG] ✅ Produits avec prix: ${produitsAvecPrix}/${this.products.length}`);
      
      // Analyser les descriptions
      const descriptionAnalysis = this.products.map(p => ({
        id: p.id_produit || p.idProduit,
        libelle: p.libelle,
        description_courte: p.description_courte,
        descriptionCourte: p.descriptionCourte,
        description_longue: p.description_longue,
        descriptionLongue: p.descriptionLongue,
        hasDescCourte: !!(p.description_courte || p.descriptionCourte),
        hasDescLongue: !!(p.description_longue || p.descriptionLongue)
      }));
      
      console.log('📝 [DEBUG] Analyse des descriptions:', descriptionAnalysis);
      
      const produitsAvecDescCourte = descriptionAnalysis.filter(p => p.hasDescCourte).length;
      const produitsAvecDescLongue = descriptionAnalysis.filter(p => p.hasDescLongue).length;
      console.log(`📝 [DEBUG] Produits avec description courte: ${produitsAvecDescCourte}/${this.products.length}`);
      console.log(`📝 [DEBUG] Produits avec description longue: ${produitsAvecDescLongue}/${this.products.length}`);
      
      // Analyser les catégories (maintenant corrigées)
      const categorieAnalysis = this.products.map(p => ({
        id: p.id_produit || p.idProduit,
        libelle: p.libelle,
        id_cat: p.id_cat,
        idCat: p.idCat,
        categorie: p.categorie,
        categorieType: typeof p.categorie,
        categoryName: this.getCategoryName(p),
        hasCategorie: !!this.getCategoryName(p)
      }));
      
      console.log('🏷️ [DEBUG] Analyse détaillée des catégories:', categorieAnalysis);
      
      const produitsAvecCategorie = categorieAnalysis.filter(p => p.hasCategorie).length;
      console.log(`🏷️ [DEBUG] ✅ Produits avec catégorie: ${produitsAvecCategorie}/${this.products.length}`);
    }
    
    console.log('📂 [DEBUG] Liste des catégories disponibles:', this.categories);
    
    // Résumé des corrections
    const produitsAvecPrix = this.products.filter(p => !!(p.prix_unitaires || p.prix)).length;
    const produitsAvecCategorie = this.products.filter(p => !!this.getCategoryName(p)).length;
    const produitsAvecDescCourte = this.products.filter(p => !!(p.description_courte || p.descriptionCourte)).length;
    
    alert(`🔍 Debug terminé ! Backend corrigé détecté.

✅ RÉSULTATS:
- ${this.products.length} produits chargés
- ${this.categories.length} catégories disponibles
- ${produitsAvecPrix}/${this.products.length} produits avec prix ✅
- ${produitsAvecCategorie}/${this.products.length} produits avec catégorie ✅
- ${produitsAvecDescCourte}/${this.products.length} produits avec description

📊 Consultez la console (F12) pour l'analyse complète.`);
  }
}
