# 🔍 Debug: Erreur 403 sur le Profil

## ✅ Modifications Effectuées

1. ✅ Création de `ProfileService` avec logs détaillés
2. ✅ Mise à jour du composant Profile avec logs de debug
3. ✅ Intercepteur déjà configuré correctement

---

## 🧪 Étapes de Diagnostic

### Étape 1: Vérifier le Token dans la Console

Ouvrez la console du navigateur (F12) et tapez :

```javascript
console.log('Token:', localStorage.getItem('token'));
console.log('User:', localStorage.getItem('currentUser'));
```

**Résultat attendu :**
```
Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
User: {"id":2,"nom":"Raach","email":"nourraach89@gmail.com","role":"USER"}
```

**Si le token est null :**
1. Déconnectez-vous
2. Reconnectez-vous
3. Vérifiez à nouveau

---

### Étape 2: Vérifier les Logs de l'Intercepteur

Quand vous essayez de modifier le profil, vous devriez voir dans la console :

```
🔍 [Interceptor] URL: http://localhost:9104/api/users/2
🔑 [Interceptor] Token: Présent ✅
✅ [Interceptor] Header Authorization ajouté
📋 [Interceptor] Headers: ["authorization"]
```

**Si vous ne voyez pas ces logs :**
- L'intercepteur n'est pas appelé
- Redémarrez Angular : `ng serve`

---

### Étape 3: Vérifier les Logs du ProfileService

Vous devriez voir :

```
🔄 [Profile] Début de la mise à jour du profil
👤 [Profile] User ID: 2
📝 [Profile] Données: {nom: "...", email: "..."}
📤 [ProfileService] Mise à jour du profil: 2 {...}
```

---

### Étape 4: Vérifier la Réponse du Backend

Si vous voyez une erreur 403, regardez le message exact :

```
❌ [Profile] Erreur lors de la mise à jour: {...}
❌ [Profile] Status: 403
❌ [Profile] Message: {...}
```

**Messages possibles :**

1. **"No Authorization header or invalid format"**
   → Le token n'est pas envoyé ou mal formaté

2. **"Token expiré"**
   → Reconnectez-vous pour obtenir un nouveau token

3. **"Non autorisé à modifier ce profil"**
   → L'ID utilisateur ne correspond pas

---

## 🔧 Solutions par Problème

### Problème 1: Token non envoyé

**Vérification :**
```javascript
// Dans la console du navigateur
const token = localStorage.getItem('token');
fetch('http://localhost:9104/api/users/2', {
  method: 'PUT',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    nom: 'Test',
    email: 'nourraach89@gmail.com'
  })
})
.then(r => r.json())
.then(data => console.log('✅ Succès:', data))
.catch(err => console.error('❌ Erreur:', err));
```

**Si ce test fonctionne :**
- Le backend est OK
- Le problème est dans Angular
- Redémarrez Angular

**Si ce test échoue :**
- Le backend n'accepte pas le token
- Vérifiez les logs du backend

---

### Problème 2: Token expiré

**Solution :**
1. Déconnexion : Cliquez sur l'icône utilisateur → Déconnexion
2. Reconnexion : Entrez vos identifiants
3. Vérifiez le nouveau token :
   ```javascript
   console.log('Nouveau token:', localStorage.getItem('token'));
   ```

---

### Problème 3: CORS

**Vérifiez dans la console :**
```
Access to XMLHttpRequest at 'http://localhost:9104/api/users/2' 
from origin 'http://localhost:4200' has been blocked by CORS policy
```

**Solution Backend :**

Dans votre configuration Spring Security :

```java
@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration configuration = new CorsConfiguration();
    configuration.setAllowedOrigins(Arrays.asList("http://localhost:4200"));
    configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
    configuration.setAllowedHeaders(Arrays.asList("*"));
    configuration.setAllowCredentials(true);
    configuration.setExposedHeaders(Arrays.asList("Authorization"));
    
    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", configuration);
    return source;
}
```

---

### Problème 4: Backend n'a pas les endpoints

**Vérification :**

Testez avec Postman :

```http
POST http://localhost:9104/api/auth/login
Content-Type: application/json

{
  "email": "nourraach89@gmail.com",
  "password": "votre_mot_de_passe"
}
```

Copiez le token, puis :

```http
PUT http://localhost:9104/api/users/2
Content-Type: application/json
Authorization: Bearer VOTRE_TOKEN_ICI

{
  "nom": "Test Nom",
  "email": "nourraach89@gmail.com"
}
```

**Si vous obtenez 404 :**
- Les endpoints n'existent pas
- Implémentez `UserController.java` (voir BACKEND_PROFILE_URGENT.md)

**Si vous obtenez 403 :**
- Le backend refuse l'accès
- Vérifiez la configuration de sécurité

---

## 🎯 Checklist Complète

### Frontend
- [ ] Token existe dans localStorage
- [ ] Intercepteur enregistré dans app.config.ts
- [ ] Logs de l'intercepteur visibles dans la console
- [ ] ProfileService créé et utilisé
- [ ] Angular redémarré (`ng serve`)
- [ ] Cache du navigateur vidé (Ctrl+Shift+R)

### Backend
- [ ] UserController.java créé avec les endpoints
- [ ] UserService.java a les méthodes updateProfile et changePassword
- [ ] CORS configuré pour http://localhost:4200
- [ ] Endpoints autorisés dans la configuration de sécurité
- [ ] Backend redémarré

### Test
- [ ] Test manuel dans la console réussi
- [ ] Test Postman réussi
- [ ] Logs du backend montrent la requête reçue
- [ ] Modification du profil depuis l'interface fonctionne

---

## 📊 Logs Attendus (Succès)

### Console Frontend
```
🔍 [Interceptor] URL: http://localhost:9104/api/users/2
🔑 [Interceptor] Token: Présent ✅
✅ [Interceptor] Header Authorization ajouté
🔄 [Profile] Début de la mise à jour du profil
👤 [Profile] User ID: 2
📤 [ProfileService] Mise à jour du profil: 2 {nom: "...", email: "..."}
✅ [Profile] Profil mis à jour avec succès: {id: 2, nom: "...", ...}
```

### Console Backend
```
✅ Requête PUT /api/users/2 reçue
✅ Token JWT valide
✅ Utilisateur authentifié: nourraach89@gmail.com
✅ Profil mis à jour avec succès
```

---

## 🚀 Prochaines Étapes

1. Suivez les étapes de diagnostic dans l'ordre
2. Notez les logs que vous voyez
3. Identifiez à quelle étape ça bloque
4. Appliquez la solution correspondante

Une fois le problème résolu, le profil fonctionnera parfaitement ! 🎉
