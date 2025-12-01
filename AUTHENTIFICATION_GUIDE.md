# 🔐 Guide d'Authentification et Gestion des Rôles

## ✅ Fonctionnalités Implémentées

### 1. Système d'Authentification Complet
- ✅ Inscription (Register)
- ✅ Connexion (Login)
- ✅ Déconnexion (Logout)
- ✅ Gestion des tokens JWT
- ✅ Persistance de la session (localStorage)

### 2. Gestion des Rôles
- ✅ Rôle **USER** : Accès aux fonctionnalités standard
- ✅ Rôle **ADMIN** : Accès à la gestion des utilisateurs
- ✅ Guards pour protéger les routes selon les rôles

### 3. Redirections Intelligentes

#### Après Inscription Réussie
```
Register → Login (avec message de succès)
```

#### Après Login Réussi
```
USER  → /home
ADMIN → /admin/users
```

#### Route par Défaut
```
Application démarre sur → /login
```

### 4. Navbar Conditionnelle
- ✅ Navbar visible **uniquement** si l'utilisateur est authentifié
- ✅ Menu adapté selon le rôle :
  - **USER** : Accueil, Produits, Commandes, Panier
  - **ADMIN** : Accueil, Produits, Commandes, Panier, **Gestion Utilisateurs**
- ✅ Bouton Logout dans le menu utilisateur

### 5. Thème Rouge/Pink
- ✅ Login : Dégradé rouge/pink (#e53e3e → #fc8181)
- ✅ Register : Dégradé rouge/pink (#e53e3e → #fc8181)
- ✅ Boutons et liens en rouge/pink
- ✅ Focus et hover en rouge/pink

### 6. Composant Admin - Gestion des Utilisateurs
- ✅ Liste de tous les utilisateurs
- ✅ Affichage des rôles (badges colorés)
- ✅ Suppression d'utilisateurs (sauf ADMIN)
- ✅ Design cohérent avec le thème rouge/pink

---

## 📁 Fichiers Créés

### Guards (Protection des Routes)
```
src/app/guards/
├── auth.guard.ts       # Vérifie si l'utilisateur est authentifié
├── admin.guard.ts      # Vérifie si l'utilisateur est ADMIN
└── role.guard.ts       # Vérifie le rôle spécifique
```

### Composant Admin
```
src/app/components/admin/gest-users/
├── gest-users.component.ts
├── gest-users.component.html
└── gest-users.component.css
```

---

## 📝 Fichiers Modifiés

### 1. Routes (`app.routes.ts`)
```typescript
// Route par défaut → Login
{ path: '', redirectTo: '/login', pathMatch: 'full' }

// Routes publiques
{ path: 'login', component: LoginComponent }
{ path: 'register', component: RegisterComponent }

// Routes protégées (authGuard)
{ path: 'home', component: HomeComponent, canActivate: [authGuard] }
{ path: 'products', component: ProductListComponent, canActivate: [authGuard] }
{ path: 'cart', component: CartComponent, canActivate: [authGuard] }
{ path: 'commande', component: CommandeComponent, canActivate: [authGuard] }

// Routes ADMIN (authGuard + adminGuard)
{ path: 'admin/users', component: GestUsersComponent, canActivate: [authGuard, adminGuard] }
```

### 2. AuthService (`auth.service.ts`)
Nouvelles méthodes ajoutées :
```typescript
hasRole(role: 'USER' | 'ADMIN'): boolean
isAdmin(): boolean
isUser(): boolean
```

### 3. Login Component (`login.component.ts`)
```typescript
// Redirection selon le rôle après login
if (response.user.role === 'ADMIN') {
  this.router.navigate(['/admin/users']);
} else {
  this.router.navigate(['/home']);
}

// Message de succès après inscription
if (queryParams['registered'] === 'true') {
  this.successMessage = 'Inscription réussie ! Connectez-vous maintenant.';
}
```

### 4. Register Component (`register.component.ts`)
```typescript
// Redirection vers login après inscription
this.router.navigate(['/login'], { 
  queryParams: { registered: 'true' } 
});
```

### 5. Navbar Component
- Ajout de la méthode `isAdmin()`
- Lien "Gestion Utilisateurs" visible uniquement pour les ADMIN
- Menu adapté selon le rôle

### 6. App Component (`app.component.ts`)
```typescript
// Navbar conditionnelle
<app-navbar *ngIf="isAuthenticated"></app-navbar>
```

### 7. Interfaces (`models/interfaces.ts`)
```typescript
export interface User {
  id: number;
  nom: string;
  email: string;
  password?: string;
  role: 'USER' | 'ADMIN';  // Type strict
}
```

---

## 🎨 Thème Rouge/Pink

### Couleurs Principales
```css
/* Dégradé principal */
background: linear-gradient(135deg, #e53e3e 0%, #fc8181 100%);

/* Couleur primaire */
#e53e3e (rouge)

/* Couleur secondaire */
#fc8181 (pink)

/* Hover */
#c53030 (rouge foncé)
```

### Fichiers CSS Modifiés
- `login.component.css`
- `register.component.css`
- `gest-users.component.css`

---

## 🔒 Sécurité

### Guards Implémentés

#### authGuard
- Vérifie si l'utilisateur est authentifié
- Redirige vers `/login` si non authentifié
- Conserve l'URL de retour dans les queryParams

#### adminGuard
- Vérifie si l'utilisateur est ADMIN
- Redirige vers `/home` si pas ADMIN
- Doit être utilisé avec `authGuard`

#### roleGuard (optionnel)
- Vérifie un rôle spécifique
- Redirige selon le rôle de l'utilisateur

---

## 🚀 Flux d'Utilisation

### Scénario 1 : Nouvel Utilisateur
```
1. Accès à l'application → Redirigé vers /login
2. Clic sur "S'inscrire" → /register
3. Remplir le formulaire → Inscription
4. Redirection vers /login avec message de succès
5. Connexion → Redirigé vers /home (rôle USER)
```

### Scénario 2 : Utilisateur Existant (USER)
```
1. Accès à l'application → /login
2. Connexion → Redirigé vers /home
3. Navbar visible avec : Accueil, Produits, Commandes, Panier
4. Navigation libre dans l'application
5. Logout → Retour à /login
```

### Scénario 3 : Administrateur (ADMIN)
```
1. Accès à l'application → /login
2. Connexion → Redirigé vers /admin/users
3. Navbar visible avec : Accueil, Produits, Commandes, Panier, Gestion Utilisateurs
4. Accès à la gestion des utilisateurs
5. Peut supprimer des utilisateurs (sauf ADMIN)
6. Logout → Retour à /login
```

### Scénario 4 : Accès Non Autorisé
```
1. USER tente d'accéder à /admin/users
2. adminGuard bloque l'accès
3. Redirection vers /home
```

---

## 🧪 Tests à Effectuer

### Test 1 : Inscription
- [ ] Remplir le formulaire d'inscription
- [ ] Vérifier la redirection vers login
- [ ] Vérifier le message de succès

### Test 2 : Login USER
- [ ] Se connecter avec un compte USER
- [ ] Vérifier la redirection vers /home
- [ ] Vérifier que la navbar s'affiche
- [ ] Vérifier que "Gestion Utilisateurs" n'est pas visible

### Test 3 : Login ADMIN
- [ ] Se connecter avec un compte ADMIN
- [ ] Vérifier la redirection vers /admin/users
- [ ] Vérifier que "Gestion Utilisateurs" est visible
- [ ] Tester la suppression d'un utilisateur

### Test 4 : Navbar
- [ ] Vérifier que la navbar n'est pas visible sur /login
- [ ] Vérifier que la navbar n'est pas visible sur /register
- [ ] Vérifier que la navbar est visible après connexion
- [ ] Tester le bouton Logout

### Test 5 : Guards
- [ ] Tenter d'accéder à /home sans être connecté
- [ ] Vérifier la redirection vers /login
- [ ] Tenter d'accéder à /admin/users avec un compte USER
- [ ] Vérifier la redirection vers /home

---

## 📊 API Endpoints Utilisés

### Authentification
```
POST /api/auth/register  - Inscription
POST /api/auth/login     - Connexion
```

### Gestion des Utilisateurs (ADMIN)
```
GET    /users           - Liste des utilisateurs
DELETE /users/{id}      - Supprimer un utilisateur
```

---

## 🎯 Points Clés

1. **Route par défaut** : L'application s'ouvre sur `/login`
2. **Navbar conditionnelle** : Visible uniquement si authentifié
3. **Redirections intelligentes** : Selon le rôle après login
4. **Thème cohérent** : Rouge/Pink sur login et register
5. **Sécurité** : Guards sur toutes les routes protégées
6. **UX optimale** : Messages de succès/erreur clairs

---

## 🔧 Configuration Backend Requise

Assurez-vous que votre backend :
- Retourne le rôle de l'utilisateur dans la réponse de login/register
- Supporte les rôles 'USER' et 'ADMIN'
- Protège les endpoints admin côté serveur
- Retourne un token JWT valide

---

## 📝 Notes Importantes

- Le userId est stocké dans le localStorage
- Le token JWT est stocké dans le localStorage
- La session persiste après rafraîchissement de la page
- Le logout nettoie complètement le localStorage
- Les guards vérifient l'authentification à chaque navigation
