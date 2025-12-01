import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { CartComponent } from './components/cart/cart/cart.component';
import { DetailProductComponent } from './components/detail-product/detail-product.component';
import { CommandeComponent } from './components/commande/commande.component';
import { FavorisComponent } from './components/favoris/favoris.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { GestUsersComponent } from './components/admin/gest-users/gest-users.component';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  // Redirection par défaut vers login
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  // Authentification (accessible sans authentification)
  { path: 'login', component: LoginComponent, title: 'Connexion' },
  { path: 'register', component: RegisterComponent, title: 'Inscription' },

  // Page d'accueil (protégée)
  { path: 'home', component: HomeComponent, title: 'Accueil - E-Commerce', canActivate: [authGuard] },

  // Produits (protégé)
  { path: 'products', component: ProductListComponent, title: 'Nos Produits', canActivate: [authGuard] },
  { path: 'products/:id', component: DetailProductComponent, title: 'Détails du Produit', canActivate: [authGuard] },

  // Panier (protégé)
  { 
    path: 'cart', 
    component: CartComponent, 
    title: 'Mon Panier',
    canActivate: [authGuard]
  },

  // Favoris (protégé)
  { 
    path: 'favoris', 
    component: FavorisComponent, 
    title: 'Mes Favoris',
    canActivate: [authGuard]
  },

  // Commandes (protégé)
  { 
    path: 'commande', 
    component: CommandeComponent, 
    title: 'Mes Commandes',
    canActivate: [authGuard]
  },
  { 
    path: 'orders/:id', 
    component: CommandeComponent, 
    title: 'Détails de la Commande',
    canActivate: [authGuard]
  },

  // Admin (protégé - ADMIN seulement)
  {
    path: 'admin/users',
    component: GestUsersComponent,
    title: 'Gestion des Utilisateurs',
    canActivate: [authGuard, adminGuard]
  },

  // Route 404 - Redirection vers login
  { path: '**', redirectTo: '/login' }
];
