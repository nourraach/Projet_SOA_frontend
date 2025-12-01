# 🔧 Configuration Complète du Projet

## 🌐 Architecture Multi-Backend

Votre application utilise **2 backends différents** :

### Backend 1 : Authentification (Port 9108)
```
http://localhost:9108
```
**Endpoints :**
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion

**Utilisé par :**
- LoginComponent
- RegisterComponent
- AuthService

### Backend 2 : E-Commerce (Port 9104)
```
http://localhost:9104
```
**Endpoints :**
- `GET /api/produits` - Liste des produits
- `GET /api/categories` - Liste des catégories
- `GET /cart/{userId}` - Panier
- `POST /orders/{userId}/checkout` - Commande

**Utilisé par :**
- ProductService
- CartService
- CommandeService

## 📁 Structure des Services

```
src/app/services/
├── auth.service.ts          → Port 9108 (Authentification)
├── product.service.ts       → Port 9104 (Produits)
├── cart.service.ts          → Port 9104 (Panier)
└── commande.service.ts      → Port 9104 (Commandes)
```

## 🔐 Flux d'Authentification

### 1. Inscription
```
User → RegisterComponent → AuthService → Backend (9108)
                                       ↓
                              Token + User stockés
                                       ↓
                              Redirection vers /products
```

### 2. Connexion
```
User → LoginComponent → AuthService → Backend (9108)
                                    ↓
                         Vérification identifiants
                                    ↓
                    ✅ OK: Token + User stockés → /products
                    ❌ KO: Erreur 401 → Message d'erreur
```

### 3. Accès aux ressources protégées
```
User → Cart/Commande → AuthGuard → Vérifie token
                                  ↓
                        ✅ OK: Accès autorisé
                        ❌ KO: Redirection vers /login
```

## 🛡️ Routes Protégées

### Routes publiques (sans authentification)
- `/` - Accueil
- `/home` - Page d'accueil
- `/login` - Connexion
- `/register` - Inscription
- `/products` - Liste des produits
- `/products/:id` - Détails d'un produit

### Routes protégées (avec authentification)
- `/cart` - Panier
- `/commande` - Commandes
- `/orders/:id` - Détails d'une commande

## 🔑 Gestion du Token

### Stockage
```typescript
localStorage.setItem('token', response.token);
localStorage.setItem('currentUser', JSON.stringify(response.user));
```

### Récupération
```typescript
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('currentUser'));
```

### Suppression (logout)
```typescript
localStorage.removeItem('token');
localStorage.removeItem('currentUser');
```

## 📊 Interfaces TypeScript

### Authentification
```typescript
interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  nom: string;
  email: string;
  password: string;
}

interface AuthResponse {
  token: string;
  user: User;
  message?: string;
}

interface User {
  id: number;
  nom: string;
  email: string;
  role?: string;
}
```

### E-Commerce
```typescript
interface Produit { ... }
interface Panier { ... }
interface Commande { ... }
```

## 🚀 Démarrage du Projet

### 1. Démarrer les backends

**Backend Authentification (Port 9108)**
```bash
cd backend-auth
./mvnw spring-boot:run
```

**Backend E-Commerce (Port 9104)**
```bash
cd backend-ecommerce
./mvnw spring-boot:run
```

### 2. Démarrer le frontend

```bash
npm install
npm start
```

Application disponible sur : `http://localhost:4200`

## 🧪 Tests

### Test de l'authentification
```bash
# Inscription
curl -X POST http://localhost:9108/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nom":"Test","email":"test@test.com","password":"test123"}'

# Connexion
curl -X POST http://localhost:9108/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

### Test de l'e-commerce
```bash
# Produits
curl http://localhost:9104/api/produits

# Panier
curl http://localhost:9104/cart/1
```

## ⚙️ Configuration CORS

Les backends doivent autoriser les requêtes depuis `http://localhost:4200`

**Spring Boot (application.properties)**
```properties
# Backend Auth (9108)
server.port=9108
spring.web.cors.allowed-origins=http://localhost:4200

# Backend E-Commerce (9104)
server.port=9104
spring.web.cors.allowed-origins=http://localhost:4200
```

## 🐛 Troubleshooting

### Erreur 401 sur /login
→ Les identifiants sont incorrects ou l'utilisateur n'existe pas
→ **Solution** : Créer un compte via `/register`

### Erreur CORS
→ Le backend n'autorise pas localhost:4200
→ **Solution** : Configurer CORS dans le backend

### Erreur de connexion (status 0)
→ Le backend n'est pas démarré
→ **Solution** : Démarrer le backend sur le bon port

### Token expiré
→ Le token JWT a expiré
→ **Solution** : Se reconnecter

## 📝 Variables d'Environnement

### Development (environment.ts)
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:9108'  // Auth
};
```

### Production (environment.prod.ts)
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.votre-domaine.com'
};
```

## ✅ Checklist de Déploiement

- [ ] Backend Auth démarré sur port 9108
- [ ] Backend E-Commerce démarré sur port 9104
- [ ] Base de données configurée et accessible
- [ ] CORS configuré pour autoriser le frontend
- [ ] Variables d'environnement configurées
- [ ] Frontend build sans erreur (`npm run build`)
- [ ] Tests d'authentification passent
- [ ] Tests e-commerce passent
