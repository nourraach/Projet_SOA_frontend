import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { FavoriService } from '../../services/favori.service';
import { User } from '../../models/interfaces';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  cartItemsCount = 0;
  favorisCount = 0;
  isMenuOpen = false;
  isUserMenuOpen = false;
  currentUser: User | null = null;
  isAuthenticated = false;
  isNavbarVisible = true;
  private lastScrollTop = 0;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private favoriService: FavoriService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // S'abonner aux changements d'utilisateur
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
      this.isAuthenticated = !!user;
      if (user) {
        this.loadCartCount();
        this.loadFavorisCount();
      }
    });

    // S'abonner aux changements du nombre de favoris
    this.favoriService.favorisCount$.subscribe(count => {
      this.favorisCount = count;
    });

    // Écouter le scroll
    window.addEventListener('scroll', this.onScroll.bind(this));
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll.bind(this));
  }

  onScroll(): void {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > this.lastScrollTop && scrollTop > 100) {
      // Scroll vers le bas - cacher la navbar
      this.isNavbarVisible = false;
    } else {
      // Scroll vers le haut - montrer la navbar
      this.isNavbarVisible = true;
    }
    
    this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }

  loadCartCount(): void {
    if (!this.isAuthenticated) return;
    
    this.cartService.getCart().subscribe({
      next: (cart) => {
        this.cartItemsCount = cart.lignes?.length || 0;
      },
      error: () => {
        this.cartItemsCount = 0;
      }
    });
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleUserMenu(): void {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  loadFavorisCount(): void {
    if (!this.isAuthenticated) return;
    
    this.favoriService.getNombreFavoris().subscribe({
      next: (response) => {
        this.favorisCount = response.count;
      },
      error: () => {
        this.favorisCount = 0;
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.isUserMenuOpen = false;
    this.cartItemsCount = 0;
    this.favorisCount = 0;
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  goToRegister(): void {
    this.router.navigate(['/register']);
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }
}
