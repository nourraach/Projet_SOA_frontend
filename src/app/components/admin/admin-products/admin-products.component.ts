import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminProductService } from '../../../services/admin-product.service';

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
    description: '',
    prix: 0,
    stock: 0,
    imageUrl: '',
    categorie: { idCategorie: null }
  };

  constructor(private adminProductService: AdminProductService) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    this.loading = true;
    this.adminProductService.getAllProducts().subscribe({
      next: (data) => {
        console.log('✅ [AdminProducts] Produits chargés:', data.length);
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ [AdminProducts] Erreur chargement produits', err);
        this.loading = false;
      }
    });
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
      description: '',
      prix: 0,
      stock: 0,
      imageUrl: '',
      categorie: { idCategorie: null }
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
    this.adminProductService.updateProduct(this.currentProduct.idProduit, this.currentProduct).subscribe({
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

    this.adminProductService.deleteProduct(productId).subscribe({
      next: () => {
        alert('Produit supprimé avec succès');
        this.loadProducts();
      },
      error: (err) => {
        console.error('❌ [AdminProducts] Erreur suppression produit', err);
        alert('Erreur lors de la suppression du produit');
      }
    });
  }
}
