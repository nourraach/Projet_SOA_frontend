# 🧪 Tests Postman - Profil Utilisateur

## 📋 Prérequis

1. Backend Spring Boot démarré sur `http://localhost:9104`
2. Utilisateur créé et authentifié
3. Token JWT récupéré après connexion

---

## 🔐 Étape 1: Se Connecter et Récupérer le Token

```http
POST http://localhost:9104/api/auth/login
Content-Type: application/json

{
  "email": "nourraach89@gmail.com",
  "password": "password123"
}
```

**Réponse:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "id": 1,
  "nom": "Nour Raach",
  "email": "nourraach89@gmail.com",
  "role": "USER"
}
```

**⚠️ Copier le token pour les requêtes suivantes !**

---

## 👤 Étape 2: Récupérer les Informations de l'Utilisateur Connecté

```http
GET http://localhost:9104/api/users/me
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Réponse (200 OK):**
```json
{
  "id": 1,
  "nom": "Nour Raach",
  "email": "nourraach89@gmail.com",
  "role": "USER",
  "password": null
}
```

---

## ✏️ Étape 3: Mettre à Jour le Profil (Nom et Email)

```http
PUT http://localhost:9104/api/users/1
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "nom": "Nour Raach Updated",
  "email": "nourraach89@gmail.com"
}
```

**Réponse (200 OK):**
```json
{
  "id": 1,
  "nom": "Nour Raach Updated",
  "email": "nourraach89@gmail.com",
  "role": "USER"
}
```

**Réponse (400 Bad Request) - Email déjà utilisé:**
```json
{
  "message": "Cet email est déjà utilisé par un autre compte"
}
```

**Réponse (403 Forbidden) - Tentative de modifier un autre profil:**
```json
{
  "message": "Non autorisé à modifier ce profil"
}
```

---

## 🔒 Étape 4: Changer le Mot de Passe

```http
PUT http://localhost:9104/api/users/1/password
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "currentPassword": "password123",
  "newPassword": "newPassword456"
}
```

**Réponse (200 OK):**
```json
{
  "message": "Mot de passe modifié avec succès"
}
```

**Réponse (400 Bad Request) - Mot de passe actuel incorrect:**
```json
{
  "message": "Mot de passe actuel incorrect"
}
```

**Réponse (400 Bad Request) - Nouveau mot de passe trop court:**
```json
{
  "message": "Le nouveau mot de passe doit contenir au moins 6 caractères"
}
```

**Réponse (403 Forbidden) - Tentative de modifier le mot de passe d'un autre utilisateur:**
```json
{
  "message": "Non autorisé à modifier ce mot de passe"
}
```

---

## 🧪 Étape 5: Vérifier le Nouveau Mot de Passe

Après avoir changé le mot de passe, essayez de vous reconnecter avec le nouveau mot de passe :

```http
POST http://localhost:9104/api/auth/login
Content-Type: application/json

{
  "email": "nourraach89@gmail.com",
  "password": "newPassword456"
}
```

**Réponse (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "id": 1,
  "nom": "Nour Raach Updated",
  "email": "nourraach89@gmail.com",
  "role": "USER"
}
```

---

## 🔴 Tests d'Erreur

### Test 1: Modifier le profil sans token

```http
PUT http://localhost:9104/api/users/1
Content-Type: application/json

{
  "nom": "Test",
  "email": "test@example.com"
}
```

**Réponse (401 Unauthorized):**
```json
{
  "message": "Token manquant ou invalide"
}
```

---

### Test 2: Modifier le profil d'un autre utilisateur

```http
PUT http://localhost:9104/api/users/999
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "nom": "Hacker",
  "email": "hacker@example.com"
}
```

**Réponse (403 Forbidden):**
```json
{
  "message": "Non autorisé à modifier ce profil"
}
```

---

### Test 3: Changer le mot de passe avec un mauvais mot de passe actuel

```http
PUT http://localhost:9104/api/users/1/password
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "currentPassword": "wrongPassword",
  "newPassword": "newPassword789"
}
```

**Réponse (400 Bad Request):**
```json
{
  "message": "Mot de passe actuel incorrect"
}
```

---

### Test 4: Nouveau mot de passe trop court

```http
PUT http://localhost:9104/api/users/1/password
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "currentPassword": "password123",
  "newPassword": "123"
}
```

**Réponse (400 Bad Request):**
```json
{
  "message": "Le nouveau mot de passe doit contenir au moins 6 caractères"
}
```

---

## 📊 Collection Postman

Vous pouvez créer une collection Postman avec ces requêtes :

1. **Auth** → Login
2. **Profile** → Get Current User
3. **Profile** → Update Profile
4. **Profile** → Change Password

### Variables d'environnement suggérées :

- `baseUrl`: `http://localhost:9104`
- `token`: (à remplir après login)
- `userId`: (à remplir après login)

---

## ✅ Checklist de Tests

- [ ] Login réussi et token récupéré
- [ ] GET /api/users/me retourne les infos utilisateur
- [ ] PUT /api/users/{id} met à jour le nom
- [ ] PUT /api/users/{id} met à jour l'email
- [ ] PUT /api/users/{id} refuse un email déjà utilisé
- [ ] PUT /api/users/{id} refuse la modification d'un autre profil
- [ ] PUT /api/users/{id}/password change le mot de passe
- [ ] PUT /api/users/{id}/password refuse un mauvais mot de passe actuel
- [ ] PUT /api/users/{id}/password refuse un mot de passe trop court
- [ ] Login avec le nouveau mot de passe fonctionne
- [ ] Requêtes sans token sont refusées (401)

---

## 🎉 Résultat Attendu

Tous les tests doivent passer avec succès ! Une fois validé, le frontend Angular fonctionnera parfaitement avec le backend. 🚀
