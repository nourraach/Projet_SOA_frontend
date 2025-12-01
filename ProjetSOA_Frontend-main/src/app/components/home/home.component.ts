import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Produit } from '../../models/interfaces';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  featuredProducts: Produit[] = [];
  loading = true;

  categories = [
    { name: 'Soins Visage', image: 'assets/images/face-care.jpg', description: 'Révélez votre éclat naturel' },
    { name: 'Maquillage', image: 'assets/images/makeup.jpg', description: 'Sublimez votre beauté' },
    { name: 'Soins Corps', image: 'assets/images/body-care.jpg', description: 'Prenez soin de vous' }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadFeaturedProducts();
  }

  loadFeaturedProducts(): void {
    this.productService.getAllProduits().subscribe({
      next: (products) => {
        this.featuredProducts = products.slice(0, 5);
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits', err);
        this.loading = false;
      }
    });
  }
}
