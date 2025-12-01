# 🔐 Solution à l'Erreur 401 - Authentification

## 📋 Résumé du Problème

Vous recevez une erreur **401 "Email ou mot de passe incorrect"** lors de la tentative de connexion.

## ✅ Ce qui a été corrigé

### 1. Amélioration du composant Login
- ✅ Nettoyage automatique des espaces dans l'email et le mot de passe
- ✅ Messages d'erreur plus détaillés selon le type d'erreur
- ✅ Logs de debug dans la console pour faciliter le diagnostic
- ✅ Message d'aide avec lien vers l'inscription en cas d'erreur 401

### 2. Documentation créée
- ✅ `QUICK_FIX.md` - Solution rapide en 3 étapes
- ✅ `SOLUTION_ERREUR_401.md` - Guide détaillé de résolution
- ✅ `DEBUG_AUTH.md` - Guide de debug complet
- ✅ `CONFIGURATION_COMPLETE.md` - Architecture et configuration

## 🎯 Solution Immédiate

### Vous devez créer un compte AVANT de vous connecter !

**Étape 1 : Inscription**
1. Allez sur `http://localhost:4200/register`
2. Créez un compte avec :
   - Nom : `Test`
   - Email : `test@test.com`
   - Mot de passe : `test123`
3. Cliquez sur "S'inscrire"

**Étape 2 : Connexion**
1. Vous êtes automatiquement connecté après l'inscription
2. Pour vous reconnecter plus tard, utilisez les mêmes identifiants

## 🔍 Pourquoi cette erreur ?

L'erreur 401 signifie que :
- ✅ Le backend fonctionne correctement (port 9108)
- ✅ La requête est bien envoyée
- ❌ **Les identifiants n'existent pas dans la base de données**

C'est normal si vous n'avez jamais créé de compte !

## 🏗️ Architecture

Votre application utilise **2 backends** :

| Backend | Port | Utilisation |
|---------|------|-------------|
| Authentification | 9108 | Login, Register |
| E-Commerce | 9104 | Produits, Panier, Commandes |

## 📝 Fichiers Modifiés

### `src/app/components/auth/login/login.component.ts`
```typescript
// Avant
this.errorMessage = err.error?.message || 'Email ou mot de passe incorrect';

// Après
if (err.status === 401) {
  this.errorMessage = 'Email ou mot de passe incorrect. Vérifiez vos identifiants ou créez un compte.';
} else if (err.status === 0) {
  this.errorMessage = 'Impossible de contacter le serveur. Vérifiez que le backend est démarré sur le port 9108.';
} else {
  this.errorMessage = err.error?.message || err.error || 'Une erreur est survenue lors de la connexion';
}
```

### `src/app/components/auth/login/login.component.html`
```html
<!-- Message d'aide ajouté -->
<div class="help-message" *ngIf="errorMessage.includes('incorrect')">
  <p>💡 Astuce : Si vous n'avez pas encore de compte, 
    <a routerLink="/register">créez-en un ici</a>
  </p>
</div>
```

## 🧪 Test de l'API

Pour vérifier que votre backend fonctionne :

```bash
# Test d'inscription
curl -X POST http://localhost:9108/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nom":"Test","email":"test@test.com","password":"test123"}'

# Test de connexion
curl -X POST http://localhost:9108/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

## 📊 Flux d'Authentification

```
1. Inscription
   User → /register → Backend (9108) → Crée compte
                                     ↓
                              Token + User stockés
                                     ↓
                           Redirection vers /products

2. Connexion
   User → /login → Backend (9108) → Vérifie identifiants
                                  ↓
                    ✅ OK: Token stocké → /products
                    ❌ KO: Erreur 401 → Message + Lien inscription
```

## ⚠️ Points Importants

1. **Créez un compte d'abord** via `/register`
2. **Utilisez les mêmes identifiants** pour vous connecter
3. **Le backend doit tourner** sur le port 9108
4. **L'email et le mot de passe** sont sensibles à la casse
5. **Les espaces** sont automatiquement supprimés

## 🐛 Troubleshooting

### Erreur 401 persiste
→ Vérifiez que vous avez bien créé un compte
→ Vérifiez que vous utilisez le bon email et mot de passe
→ Regardez les logs du backend Spring Boot

### Erreur de connexion (status 0)
→ Le backend n'est pas démarré
→ Démarrez le backend sur le port 9108

### Erreur CORS
→ Le backend doit autoriser `http://localhost:4200`
→ Vérifiez la configuration CORS du backend

## 🚀 Prochaines Étapes

1. ✅ Créer un compte via `/register`
2. ✅ Se connecter avec ce compte
3. ✅ Tester l'ajout de produits au panier
4. ✅ Passer une commande

## 📚 Documentation Complète

- `QUICK_FIX.md` - Solution rapide
- `SOLUTION_ERREUR_401.md` - Guide détaillé
- `DEBUG_AUTH.md` - Debug complet
- `CONFIGURATION_COMPLETE.md` - Architecture

## ✅ Résultat Attendu

Après avoir créé un compte et vous être connecté :
- ✅ Message "✅ Connexion réussie" dans la console
- ✅ Redirection vers `/products`
- ✅ Token stocké dans localStorage
- ✅ Accès au panier et aux commandes
- ✅ Nom d'utilisateur affiché dans la navbar

---

**💡 Conseil** : Commencez par créer un compte simple pour tester :
- Email : `test@test.com`
- Mot de passe : `test123`
