# 🧪 Guide de Test Rapide - E-Commerce SOA

## 🚀 Démarrage

### 1. Backend
```bash
cd backend
mvn spring-boot:run
```
**Port :** 9108  
**Status :** Doit afficher "Started Application"

### 2. Frontend
```bash
cd frontend
npm start
```
**Port :** 4200  
**URL :** http://localhost:4200

---

## ✅ Tests à Effectuer

### Test 1 : Inscription ✨

1. Ouvrir http://localhost:4200
2. Devrait rediriger vers `/login`
3. Cliquer sur **"S'inscrire"**
4. Remplir le formulaire :
   - Nom : Test User
   - Email : test@test.com
   - Mot de passe : test123
   - Confirmer : test123
5. Cliquer sur **"S'inscrire"**

**Résultat attendu :**
- ✅ Redirection vers `/login`
- ✅ Message vert : "Inscription réussie ! Connectez-vous maintenant."

---

### Test 2 : Connexion USER 🔐

1. Sur la page `/login`
2. Entrer les identifiants :
   - Email : test@test.com
   - Mot de passe : test123
3. Cliquer sur **"Se connecter"**

**Résultat attendu :**
- ✅ Redirection vers `/home`
- ✅ Navbar visible
- ✅ Menu : Accueil, Produits, Commandes, Panier
- ✅ Pas de "Gestion Utilisateurs"

---

### Test 3 : Connexion ADMIN 👑

1. Se déconnecter (menu utilisateur → Déconnexion)
2. Se connecter avec un compte ADMIN :
   - Email : admin@admin.com
   - Mot de passe : admin123
3. Cliquer sur **"Se connecter"**

**Résultat attendu :**
- ✅ Redirection vers `/admin/users`
- ✅ Navbar visible
- ✅ Menu : Accueil, Produits, Commandes, Panier, **Gestion Utilisateurs**
- ✅ Liste des utilisateurs affichée

---

### Test 4 : Gestion Utilisateurs (ADMIN) 👥

1. Sur la page `/admin/users`
2. Vérifier la liste des utilisateurs
3. Essayer de supprimer un utilisateur USER
4. Essayer de supprimer un ADMIN (devrait être désactivé)

**Résultat attendu :**
- ✅ Liste des utilisateurs avec badges colorés
- ✅ Badge rouge pour ADMIN
- ✅ Badge rose pour USER
- ✅ Bouton "Supprimer" actif pour USER
- ✅ Bouton "Supprimer" désactivé pour ADMIN
- ✅ Message de confirmation avant suppression
- ✅ Message de succès après suppression

---

### Test 5 : Navigation 🧭

1. Cliquer sur **"Accueil"** dans la navbar
2. Cliquer sur **"Produits"**
3. Cliquer sur **"Commandes"**
4. Cliquer sur **"Panier"**

**Résultat attendu :**
- ✅ Navigation fluide entre les pages
- ✅ Navbar toujours visible
- ✅ Lien actif surligné

---

### Test 6 : Ajout au Panier 🛒

1. Aller sur **"Produits"**
2. Cliquer sur **"Ajouter au panier"** pour un produit
3. Vérifier la console du navigateur (F12)

**Résultat attendu :**
- ✅ Message d'alerte : "Produit ajouté au panier !"
- ✅ Console : "✅ Produit ajouté !"
- ✅ Compteur du panier dans la navbar augmente

**Si erreur :**
- ❌ Vérifier que le backend est démarré
- ❌ Vérifier CORS dans le backend
- ❌ Vérifier le token JWT dans localStorage (F12 → Application → Local Storage)

---

### Test 7 : Voir le Panier 🛍️

1. Cliquer sur l'icône **panier** dans la navbar
2. Vérifier les produits ajoutés

**Résultat attendu :**
- ✅ Liste des produits dans le panier
- ✅ Quantités affichées
- ✅ Prix unitaires et sous-totaux
- ✅ Total général
- ✅ Boutons +/- pour modifier les quantités
- ✅ Bouton "Retirer" pour supprimer un produit

---

### Test 8 : Modifier les Quantités ➕➖

1. Dans le panier, cliquer sur **"+"** pour augmenter la quantité
2. Cliquer sur **"-"** pour diminuer la quantité

**Résultat attendu :**
- ✅ Quantité mise à jour
- ✅ Sous-total recalculé
- ✅ Total général recalculé
- ✅ Pas d'erreur dans la console

---

### Test 9 : Code Promo 🎟️

1. Dans le panier, entrer un code promo : **PROMO10**
2. Cliquer sur **"Appliquer"**

**Résultat attendu :**
- ✅ Message : "Code promo appliqué !"
- ✅ Remise affichée
- ✅ Total final réduit
- ✅ Bouton "Retirer le code promo" visible

**Codes promo à tester :**
- PROMO10 (10% de réduction)
- PROMO20 (20% de réduction)
- FIXE5 (5€ de réduction)

---

### Test 10 : Passer Commande 📦

1. Dans le panier avec des produits
2. Cliquer sur **"Commander"** ou **"Checkout"**

**Résultat attendu :**
- ✅ Message : "Commande passée avec succès !"
- ✅ Redirection vers `/commande`
- ✅ Panier vidé
- ✅ Commande visible dans l'historique

---

### Test 11 : Historique des Commandes 📋

1. Aller sur **"Commandes"** dans la navbar
2. Vérifier la liste des commandes

**Résultat attendu :**
- ✅ Liste des commandes passées
- ✅ Date de chaque commande
- ✅ Total de chaque commande
- ✅ Détails des produits

---

### Test 12 : Déconnexion 🚪

1. Cliquer sur l'icône **utilisateur** dans la navbar
2. Cliquer sur **"Déconnexion"**

**Résultat attendu :**
- ✅ Redirection vers `/login`
- ✅ Navbar disparaît
- ✅ Token supprimé du localStorage
- ✅ Impossible d'accéder aux pages protégées

---

### Test 13 : Protection des Routes 🛡️

1. Se déconnecter
2. Essayer d'accéder à `/home` directement
3. Essayer d'accéder à `/products` directement
4. Essayer d'accéder à `/admin/users` directement

**Résultat attendu :**
- ✅ Redirection vers `/login` pour toutes les pages
- ✅ Message dans l'URL : `?returnUrl=/home`

---

### Test 14 : Responsive Design 📱

1. Ouvrir les DevTools (F12)
2. Activer le mode responsive (Ctrl+Shift+M)
3. Tester différentes tailles d'écran :
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1920px)

**Résultat attendu :**
- ✅ Navbar s'adapte (menu hamburger sur mobile)
- ✅ Cartes de produits s'adaptent
- ✅ Formulaires restent lisibles
- ✅ Boutons accessibles

---

## 🎨 Tests Visuels

### Design Login/Register

1. Vérifier le fond avec dégradé rouge/rose
2. Vérifier les cercles animés en rotation
3. Vérifier l'émoji flottant (✨ pour login, 🌟 pour register)
4. Vérifier l'effet glassmorphism sur la carte
5. Hover sur le bouton → effet de brillance

**Résultat attendu :**
- ✅ Animations fluides
- ✅ Couleurs vibrantes
- ✅ Effets visuels spectaculaires

### Design Admin Panel

1. Vérifier le header avec dégradé
2. Vérifier l'effet de rotation sur le header
3. Vérifier les badges pulsants
4. Hover sur une ligne → effet de vague

**Résultat attendu :**
- ✅ Design cohérent
- ✅ Animations subtiles
- ✅ Badges colorés et animés

---

## 🐛 Debugging

### Console Navigateur (F12)

**Onglet Console :**
- Vérifier les messages de succès (✅)
- Vérifier les erreurs (❌)

**Onglet Network :**
- Vérifier les requêtes HTTP
- Vérifier les codes de statut (200, 201, 401, 403)
- Vérifier les headers (Authorization: Bearer ...)

**Onglet Application :**
- Vérifier localStorage :
  - `token` : Token JWT
  - `currentUser` : Objet utilisateur

---

## 📊 Checklist Complète

### Authentification
- [ ] Inscription fonctionne
- [ ] Login USER fonctionne
- [ ] Login ADMIN fonctionne
- [ ] Déconnexion fonctionne
- [ ] Redirections correctes

### Navigation
- [ ] Navbar visible si authentifié
- [ ] Navbar cachée si non authentifié
- [ ] Menu adapté selon le rôle
- [ ] Liens actifs surlignés

### Panier
- [ ] Ajout au panier fonctionne
- [ ] Voir le panier fonctionne
- [ ] Modifier quantités fonctionne
- [ ] Retirer produit fonctionne
- [ ] Code promo fonctionne
- [ ] Vider panier fonctionne

### Commandes
- [ ] Passer commande fonctionne
- [ ] Voir historique fonctionne
- [ ] Détails commande affichés

### Admin
- [ ] Liste utilisateurs affichée
- [ ] Suppression USER fonctionne
- [ ] Suppression ADMIN bloquée
- [ ] Badges colorés affichés

### Design
- [ ] Animations fluides
- [ ] Couleurs rouge/rose
- [ ] Effets visuels présents
- [ ] Responsive fonctionne

### Sécurité
- [ ] Routes protégées
- [ ] Token JWT ajouté automatiquement
- [ ] Accès admin restreint
- [ ] Déconnexion nettoie tout

---

## 🎉 Résultat Final

Si tous les tests passent, vous avez une application **100% fonctionnelle** ! 🚀

**Félicitations ! 🎊**
