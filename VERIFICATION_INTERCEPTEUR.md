# 🔍 Vérification de l'Intercepteur HTTP

## ✅ Configuration Actuelle

### 1. Intercepteur (auth.interceptor.ts) ✅
```typescript
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');

  // 🔍 Logs de debugging
  console.log('🔍 [Interceptor] URL:', req.url);
  console.log('🔑 [Interceptor] Token:', token ? 'Présent ✅' : 'Absent ❌');

  if (token) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    
    console.log('✅ [Interceptor] Header Authorization ajouté');
    console.log('📋 [Interceptor] Headers:', clonedRequest.headers.keys());
    
    return next(clonedRequest);
  }

  console.log('⚠️ [Interceptor] Pas de token');
  return next(req);
};
```

### 2. Configuration (app.config.ts) ✅
```typescript
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))  // ✅ Intercepteur enregistré
  ]
};
```

---

## 🧪 Test de l'Intercepteur

### Étape 1 : Redémarrer Angular

```bash
# Arrêter le serveur (Ctrl+C)
# Puis relancer
npm start
```

### Étape 2 : Ouvrir la Console du Navigateur

```
F12 → Console
```

### Étape 3 : Tester une Requête

1. Se connecter à l'application
2. Aller sur "Produits"
3. Cliquer sur "Ajouter au panier"
4. Vérifier les logs dans la console

**Logs attendus :**
```
🔍 [Interceptor] URL: http://localhost:9108/cart/add/11?quantite=1
🔑 [Interceptor] Token: Présent ✅
✅ [Interceptor] Header Authorization ajouté
📋 [Interceptor] Headers: ["Authorization"]
```

### Étape 4 : Vérifier dans Network

1. Ouvrir l'onglet **Network** (F12)
2. Chercher la requête vers `/cart/add/...`
3. Cliquer sur la requête
4. Aller dans l'onglet **Headers**
5. Vérifier la section **Request Headers**

**Header attendu :**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

---

## 🔍 Debugging

### Si les Logs n'Apparaissent Pas

**Cause :** L'intercepteur n'est pas appelé

**Solutions :**

1. **Vérifier que HttpClient est utilisé**
   ```typescript
   // ✅ BON
   constructor(private http: HttpClient) {}
   this.http.post(url, data).subscribe(...);
   
   // ❌ MAUVAIS
   fetch(url, { method: 'POST' });
   ```

2. **Vérifier l'import de HttpClient**
   ```typescript
   import { HttpClient } from '@angular/common/http';
   ```

3. **Redémarrer Angular**
   ```bash
   Ctrl+C
   npm start
   ```

4. **Vider le cache du navigateur**
   ```
   Ctrl+Shift+Delete → Vider le cache
   Ou
   Ctrl+F5 (rechargement forcé)
   ```

### Si le Token est "Absent ❌"

**Cause :** Pas connecté ou token expiré

**Solutions :**

1. **Vérifier le localStorage**
   ```javascript
   console.log(localStorage.getItem('token'));
   ```

2. **Se reconnecter**
   - Aller sur `/login`
   - Se connecter à nouveau
   - Vérifier que le token est stocké

3. **Vérifier l'expiration**
   ```javascript
   const token = localStorage.getItem('token');
   const payload = JSON.parse(atob(token.split('.')[1]));
   console.log('Expire le:', new Date(payload.exp * 1000));
   ```

### Si le Header n'est Pas Ajouté

**Cause :** Erreur dans le clonage de la requête

**Solution :**

1. **Vérifier les logs**
   ```
   Devrait afficher: "✅ [Interceptor] Header Authorization ajouté"
   ```

2. **Vérifier le code de l'intercepteur**
   ```typescript
   const clonedRequest = req.clone({
     setHeaders: {
       Authorization: `Bearer ${token}`  // ✅ Bon format
     }
   });
   ```

---

## 📊 Checklist de Vérification

### Configuration
- [x] Fichier `auth.interceptor.ts` créé ✅
- [x] Intercepteur enregistré dans `app.config.ts` ✅
- [x] Logs de debugging ajoutés ✅
- [x] Diagnostics TypeScript OK ✅

### Test
- [ ] Angular redémarré
- [ ] Page rechargée (F5)
- [ ] Connecté à l'application
- [ ] Logs visibles dans la console
- [ ] Header Authorization dans Network

---

## 🎯 Test Complet

### 1. Préparer l'Environnement

```bash
# Terminal 1 : Backend
cd backend
mvn spring-boot:run

# Terminal 2 : Frontend
cd frontend
npm start
```

### 2. Ouvrir l'Application

```
http://localhost:4200
```

### 3. Se Connecter

```
Email: sameh@gmail.com
Mot de passe: (votre mot de passe)
```

### 4. Ouvrir la Console

```
F12 → Console
```

### 5. Tester l'Ajout au Panier

```
1. Aller sur "Produits"
2. Cliquer sur "Ajouter au panier"
3. Vérifier les logs
```

**Logs attendus :**
```
🔍 [Interceptor] URL: http://localhost:9108/cart/add/11?quantite=1
🔑 [Interceptor] Token: Présent ✅
✅ [Interceptor] Header Authorization ajouté
📋 [Interceptor] Headers: ["Authorization"]
```

### 6. Vérifier dans Network

```
1. F12 → Network
2. Chercher la requête POST /cart/add/...
3. Vérifier Request Headers
4. Devrait contenir: Authorization: Bearer ...
```

---

## 🎨 Exemple de Logs Complets

### Connexion Réussie
```
🔍 [Interceptor] URL: http://localhost:9108/api/auth/login
⚠️ [Interceptor] Pas de token, requête sans Authorization
✅ Connexion réussie
```

### Ajout au Panier
```
🔍 [Interceptor] URL: http://localhost:9108/cart/add/11?quantite=1
🔑 [Interceptor] Token: Présent ✅
✅ [Interceptor] Header Authorization ajouté
📋 [Interceptor] Headers: ["Authorization"]
✅ Produit ajouté !
```

### Voir le Panier
```
🔍 [Interceptor] URL: http://localhost:9108/cart
🔑 [Interceptor] Token: Présent ✅
✅ [Interceptor] Header Authorization ajouté
📋 [Interceptor] Headers: ["Authorization"]
```

---

## 🚀 Commandes Utiles

### Vérifier le Token
```javascript
// Dans la console du navigateur
console.log('Token:', localStorage.getItem('token'));
```

### Décoder le Token
```javascript
const token = localStorage.getItem('token');
if (token) {
  const payload = JSON.parse(atob(token.split('.')[1]));
  console.log('Payload:', payload);
  console.log('User ID:', payload.userId);
  console.log('Email:', payload.sub);
  console.log('Expire le:', new Date(payload.exp * 1000));
}
```

### Tester avec cURL
```bash
# Remplacer YOUR_TOKEN par votre token
TOKEN="eyJhbGciOiJIUzI1NiJ9..."

curl -X POST http://localhost:9108/cart/add/11?quantite=1 \
  -H "Authorization: Bearer $TOKEN" \
  -v
```

---

## ✅ Résultat Attendu

Après avoir suivi ces étapes, vous devriez voir :

1. **Dans la Console :**
   - Logs de l'intercepteur pour chaque requête
   - Token présent ✅
   - Header Authorization ajouté ✅

2. **Dans Network :**
   - Header `Authorization: Bearer ...` dans chaque requête
   - Status 200 OK pour les requêtes réussies

3. **Dans l'Application :**
   - Ajout au panier fonctionne
   - Pas d'erreur 401 ou 403
   - Produits visibles dans le panier

---

## 🎉 Conclusion

L'intercepteur est maintenant configuré avec des logs de debugging !

**Prochaine étape :** Redémarrer Angular et tester l'ajout au panier ! 🛒

---

## 📝 Notes

### Pourquoi les Logs ?

Les logs permettent de :
- ✅ Vérifier que l'intercepteur est appelé
- ✅ Voir si le token est présent
- ✅ Confirmer que le header est ajouté
- ✅ Débugger les problèmes rapidement

### Quand Retirer les Logs ?

Une fois que tout fonctionne, vous pouvez retirer les `console.log()` pour la production.

### Performance

Les logs n'impactent pas les performances en développement, mais il est recommandé de les retirer en production.

---

## 🆘 Support

Si le problème persiste après ces vérifications :

1. Partager les logs de la console
2. Partager une capture d'écran de Network
3. Vérifier les logs du backend
4. Tester avec Postman pour isoler le problème

**Bon debugging ! 🔍**
