import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from '../../../services/user.service';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-admin-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.css']
})
export class AdminHomeComponent implements OnInit {
  stats = {
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    revenue: 0
  };
  loading = true;

  constructor(
    private userService: UserService,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.loading = true;
    
    // Charger les utilisateurs
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        console.log('✅ [AdminHome] Utilisateurs chargés:', users.length);
        this.stats.totalUsers = users.length;
        this.checkLoading();
      },
      error: (err) => {
        console.error('❌ [AdminHome] Erreur users:', err);
        this.checkLoading();
      }
    });

    // Charger les produits
    this.productService.getAllProduits().subscribe({
      next: (products) => {
        console.log('✅ [AdminHome] Produits chargés:', products.length);
        this.stats.totalProducts = products.length;
        this.checkLoading();
      },
      error: (err) => {
        console.error('❌ [AdminHome] Erreur produits:', err);
        this.checkLoading();
      }
    });
  }

  checkLoading(): void {
    this.loading = false;
  }
}
