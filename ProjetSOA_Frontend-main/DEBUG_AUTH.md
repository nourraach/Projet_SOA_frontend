# 🔐 Debug Authentification - Erreur 401

## ❌ Problème Actuel

Vous recevez une erreur **401 "Email ou mot de passe incorrect"** lors de la tentative de connexion.

## ✅ Ce qui fonctionne

- ✅ La connexion au backend (port 9108) fonctionne
- ✅ Le service d'authentification est correctement configuré
- ✅ Les requêtes HTTP sont envoyées correctement
- ✅ Le backend répond (pas d'erreur CORS ou de connexion)

## ❌ Le problème

**Les identifiants que vous utilisez n'existent pas dans la base de données.**

## 💡 Solutions

### Solution 1 : Créer un compte d'abord (RECOMMANDÉ)

1. **Allez sur la page d'inscription** : `http://localhost:4200/register`
2. **Créez un nouveau compte** avec :
   - Nom : votre nom
   - Email : un email valide (ex: test@example.com)
   - Mot de passe : au moins 6 caractères
3. **Après l'inscription**, vous serez automatiquement connecté

### Solution 2 : Utiliser un compte existant

Si vous avez déjà créé un compte dans le backend, utilisez exactement les mêmes identifiants :
- **Email** : celui utilisé lors de l'inscription
- **Mot de passe** : celui utilisé lors de l'inscription

⚠️ **Attention** : L'email et le mot de passe sont sensibles à la casse !

### Solution 3 : Vérifier le backend

Vérifiez que votre backend Spring Boot sur le port **9108** :

1. **Est démarré** et accessible
2. **A une base de données** configurée
3. **Contient des utilisateurs** (ou permet l'inscription)

#### Test rapide du backend

```bash
# Test de l'endpoint de login (devrait retourner 401 si pas d'utilisateur)
curl -X POST http://localhost:9108/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# Test de l'endpoint de register
curl -X POST http://localhost:9108/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nom":"Test User","email":"test@example.com","password":"test123"}'
```

## 🔍 Informations de Debug

### Requête envoyée

```json
{
  "email": "votre-email@example.com",
  "password": "votre-mot-de-passe"
}
```

### Réponse du serveur

```
Status: 401 Unauthorized
Message: "Email ou mot de passe incorrect"
```

### Ports utilisés

- **Port 9108** : Authentification (login/register)
- **Port 9104** : Produits, Panier, Commandes

## 📝 Checklist de vérification

- [ ] Le backend sur le port 9108 est démarré
- [ ] La base de données est accessible
- [ ] Vous avez créé un compte via `/register`
- [ ] Vous utilisez le même email que lors de l'inscription
- [ ] Vous utilisez le même mot de passe que lors de l'inscription
- [ ] L'email ne contient pas d'espaces avant/après
- [ ] Le mot de passe ne contient pas d'espaces avant/après

## 🎯 Prochaines étapes

1. **Allez sur** : `http://localhost:4200/register`
2. **Créez un compte** avec des identifiants simples pour tester
3. **Essayez de vous connecter** avec ces mêmes identifiants
4. **Si ça ne fonctionne toujours pas**, vérifiez les logs du backend Spring Boot

## 🐛 Logs à vérifier

Dans la console du backend Spring Boot, cherchez :
- Les requêtes POST vers `/api/auth/login`
- Les messages d'erreur liés à l'authentification
- Les erreurs de connexion à la base de données

## 💻 Code de test rapide

Si vous voulez tester directement dans la console du navigateur :

```javascript
// Test de login
fetch('http://localhost:9108/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'test123'
  })
})
.then(r => r.json())
.then(console.log)
.catch(console.error);
```
