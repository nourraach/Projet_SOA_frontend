# Guide de Test - E-Commerce SOA

## 🧪 Tests à Effectuer

### 1. Test des Produits

#### Afficher la liste des produits
```
URL: http://localhost:4200/products
Vérifier: La liste des produits s'affiche correctement
```

#### Voir les détails d'un produit
```
Action: Cliquer sur un produit
Vérifier: Les détails complets du produit s'affichent
```

### 2. Test du Panier

#### Ajouter un produit au panier
```
Action: Cliquer sur "Ajouter au panier" depuis la liste ou les détails
Vérifier: Message de confirmation "Produit ajouté au panier !"
```

#### Voir le panier
```
URL: http://localhost:4200/cart
Vérifier: 
- Les produits ajoutés sont affichés
- Les quantités sont correctes
- Le total est calculé correctement
```

#### Modifier les quantités
```
Action: Utiliser les boutons +/- dans le panier
Vérifier: 
- La quantité change
- Le sous-total se met à jour
- Le total général se met à jour
```

#### Retirer un produit
```
Action: Cliquer sur "Retirer" pour un produit
Vérifier: Le produit est supprimé du panier
```

#### Vider le panier
```
Action: Cliquer sur "Vider le panier"
Vérifier: Tous les produits sont supprimés
```

### 3. Test des Codes Promo

#### Appliquer un code promo
```
Action: 
1. Entrer un code promo (ex: PROMO10)
2. Cliquer sur "Appliquer"

Vérifier:
- Message "Code promo appliqué !"
- La remise est affichée
- Le total final est réduit
```

#### Retirer un code promo
```
Action: Cliquer sur "Retirer le code promo"
Vérifier: 
- La remise disparaît
- Le total revient au montant initial
```

### 4. Test de la Commande

#### Passer une commande
```
Action: 
1. Avoir des produits dans le panier
2. Cliquer sur "Commander" ou "Checkout"

Vérifier:
- Message "Commande passée avec succès !"
- Redirection vers la page de commande
- Le panier est vidé
```

#### Voir l'historique des commandes
```
URL: http://localhost:4200/commande
Vérifier: Les commandes passées sont affichées
```

## 🔍 Points de Vérification API

### Backend doit être démarré sur le port 9104

Vérifier que ces endpoints répondent :

```bash
# Test produits
curl http://localhost:9104/api/produits

# Test panier
curl http://localhost:9104/cart/1

# Test catégories
curl http://localhost:9104/api/categories
```

## ⚠️ Problèmes Courants

### Erreur CORS
Si vous voyez des erreurs CORS dans la console :
- Vérifiez que le backend autorise `http://localhost:4200`
- Vérifiez la configuration CORS du backend

### Erreur 404
Si les requêtes retournent 404 :
- Vérifiez que le backend tourne sur le port **9104**
- Vérifiez les URLs dans les fichiers d'environnement

### Erreur de connexion
Si "Connection refused" :
- Démarrez le backend Spring Boot
- Vérifiez que le port 9104 n'est pas utilisé par une autre application

## 📊 Données de Test

### Codes Promo à Tester
- PROMO10 (10% de réduction)
- PROMO20 (20% de réduction)
- FIXE5 (5€ de réduction)

### User ID
Par défaut, l'application utilise userId = 1
