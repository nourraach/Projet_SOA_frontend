# Structure du Projet E-Commerce SOA

## 📁 Architecture

```
E_commerceSOA/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── product-list/          # Liste des produits
│   │   │   ├── detail-product/        # Détails d'un produit
│   │   │   ├── cart/cart/             # Panier d'achat
│   │   │   └── commande/              # Gestion des commandes
│   │   ├── services/
│   │   │   ├── product.service.ts     # Service produits & catégories
│   │   │   ├── cart.service.ts        # Service panier
│   │   │   └── commande.service.ts    # Service commandes
│   │   ├── models/
│   │   │   └── interfaces.ts          # Interfaces TypeScript
│   │   ├── app.config.ts              # Configuration (HttpClient)
│   │   └── app.routes.ts              # Routes de l'application
│   ├── environments/
│   │   ├── environment.ts             # Config développement
│   │   └── environment.prod.ts        # Config production
│   └── index.html
├── public/
│   └── assets/
└── package.json
```

## 🔧 Services

### ProductService
**Responsabilité :** Gestion des produits et catégories

**Méthodes :**
- `getAllProduits()` - Récupère tous les produits
- `getProduit(id)` - Récupère un produit par ID
- `createProduit(produit, idCat)` - Crée un nouveau produit
- `updateProduit(id, produit)` - Met à jour un produit
- `deleteProduit(id)` - Supprime un produit
- `getAllCategories()` - Récupère toutes les catégories
- `getCategorie(id)` - Récupère une catégorie par ID

### CartService
**Responsabilité :** Gestion du panier d'achat

**Méthodes :**
- `getCart(userId)` - Récupère le panier d'un utilisateur
- `addProduct(produitId, quantite, userId)` - Ajoute un produit au panier
- `removeProduct(produitId, userId)` - Retire un produit du panier
- `applyPromo(code, userId)` - Applique un code promo
- `removePromo(userId)` - Retire le code promo
- `clearCart(userId)` - Vide le panier

### CommandeService
**Responsabilité :** Gestion des commandes

**Méthodes :**
- `checkout(userId)` - Valide le panier et crée une commande
- `getOrders(userId)` - Récupère toutes les commandes d'un utilisateur
- `getOrderById(orderId)` - Récupère une commande par ID

## 🎨 Composants

### ProductListComponent
- Affiche la liste de tous les produits
- Permet d'ajouter des produits au panier
- Navigation vers les détails d'un produit

### DetailProductComponent
- Affiche les détails complets d'un produit
- Informations : prix, description, marque, type de peau, etc.
- Bouton retour vers la liste

### CartComponent
- Affiche le contenu du panier
- Gestion des quantités (+/-)
- Application de codes promo
- Calcul du total avec remise et frais de livraison
- Bouton de validation de commande

### CommandeComponent
- Affiche l'historique des commandes
- Détails de chaque commande
- Possibilité de passer une nouvelle commande

## 🌐 Routes

| Route | Composant | Description |
|-------|-----------|-------------|
| `/` | ProductListComponent | Page d'accueil (redirection) |
| `/products` | ProductListComponent | Liste des produits |
| `/products/:id` | DetailProductComponent | Détails d'un produit |
| `/cart` | CartComponent | Panier d'achat |
| `/commande` | CommandeComponent | Historique des commandes |
| `/orders/:id` | CommandeComponent | Détails d'une commande |

## 📦 Interfaces TypeScript

### Principales Interfaces

```typescript
Produit {
  idProduit, libelle, prix_unitaires, image,
  descriptionCourte, descriptionLongue, marque,
  typePeau, paysOrigine, hypoallergenique, note, ingredients
}

Panier {
  idPanier, total, remise, totalFinal,
  codePromo, lignes[]
}

Commande {
  idCommande, total, remise, totalFinal,
  dateCmd, lignes[]
}
```

## 🔌 Configuration API

**URL de base :** `http://localhost:9104`

**Endpoints utilisés :**
- `/api/produits` - Produits
- `/api/categories` - Catégories
- `/cart/{userId}` - Panier
- `/orders/{userId}` - Commandes

## 🚀 Commandes Utiles

```bash
# Installer les dépendances
npm install

# Démarrer en développement
npm start

# Build de production
npm run build

# Lancer les tests
npm test
```

## ✅ Fonctionnalités Implémentées

- ✅ Affichage des produits
- ✅ Détails des produits
- ✅ Ajout au panier
- ✅ Gestion des quantités
- ✅ Codes promo
- ✅ Validation de commande
- ✅ Historique des commandes
- ✅ Types TypeScript complets
- ✅ Gestion des erreurs
- ✅ Configuration par environnement
