# 🔐 Solution pour l'erreur 401 - Login

## ❌ Erreur actuelle

```
Status: 401 Unauthorized
Message: "Email ou mot de passe incorrect"
```

## ✅ Ce que j'ai corrigé

1. **Amélioration du message d'erreur** dans le composant login
   - Message plus clair selon le type d'erreur
   - Nettoyage automatique des espaces dans l'email et le mot de passe
   - Logs de debug dans la console

2. **Ajout d'un message d'aide** dans le template
   - Lien direct vers l'inscription si erreur 401
   - Message explicatif pour guider l'utilisateur

## 🎯 Comment résoudre votre problème

### Étape 1 : Créer un compte

**Vous devez d'abord créer un compte avant de vous connecter !**

1. Allez sur : `http://localhost:4200/register`
2. Remplissez le formulaire :
   ```
   Nom : Test User
   Email : test@example.com
   Mot de passe : test123
   Confirmer : test123
   ```
3. Cliquez sur "S'inscrire"
4. Vous serez automatiquement connecté et redirigé

### Étape 2 : Se connecter

Maintenant que vous avez un compte, vous pouvez vous connecter :

1. Allez sur : `http://localhost:4200/login`
2. Utilisez les mêmes identifiants :
   ```
   Email : test@example.com
   Mot de passe : test123
   ```
3. Cliquez sur "Se connecter"

## 🔍 Vérifications importantes

### Backend sur port 9108

Assurez-vous que votre backend d'authentification est démarré :

```bash
# Vérifier que le port 9108 répond
curl http://localhost:9108/api/auth/login
```

Si vous obtenez une erreur de connexion, démarrez votre backend Spring Boot.

### Base de données

Vérifiez que votre backend a accès à une base de données et peut :
- Créer des utilisateurs (POST /api/auth/register)
- Vérifier les identifiants (POST /api/auth/login)

## 🐛 Debug

### Dans la console du navigateur

Après avoir cliqué sur "Se connecter", vous verrez :

```javascript
// Si succès
✅ Connexion réussie { token: "...", user: {...} }

// Si erreur
❌ Erreur lors de la connexion { status: 401, error: "..." }
```

### Dans les logs du backend

Cherchez dans les logs Spring Boot :
```
POST /api/auth/login
Status: 401
Message: Email ou mot de passe incorrect
```

## 📝 Checklist

- [ ] Le backend sur port 9108 est démarré
- [ ] J'ai créé un compte via `/register`
- [ ] J'utilise le même email que lors de l'inscription
- [ ] J'utilise le même mot de passe que lors de l'inscription
- [ ] Pas d'espaces avant/après l'email ou le mot de passe
- [ ] Le mot de passe fait au moins 6 caractères

## 💡 Astuce

Si vous voulez tester rapidement, utilisez ces identifiants de test :

```
Email : admin@test.com
Mot de passe : admin123
```

Mais créez d'abord ce compte via `/register` !

## 🔧 Test manuel de l'API

Pour vérifier que votre backend fonctionne :

```bash
# 1. Créer un utilisateur
curl -X POST http://localhost:9108/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "Test User",
    "email": "test@example.com",
    "password": "test123"
  }'

# 2. Se connecter avec cet utilisateur
curl -X POST http://localhost:9108/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }'
```

Si ces commandes fonctionnent, alors le problème vient des identifiants que vous utilisez dans l'interface.

## ✅ Résultat attendu

Après avoir créé un compte et vous être connecté, vous devriez :
1. Voir un message "✅ Connexion réussie" dans la console
2. Être redirigé vers `/products`
3. Avoir un token stocké dans localStorage
4. Pouvoir accéder au panier et aux commandes

## 🆘 Si ça ne fonctionne toujours pas

1. **Vérifiez les logs du backend** pour voir l'erreur exacte
2. **Vérifiez la base de données** pour voir si l'utilisateur existe
3. **Testez avec Postman** pour isoler le problème (frontend vs backend)
4. **Vérifiez la configuration CORS** du backend (doit autoriser localhost:4200)
