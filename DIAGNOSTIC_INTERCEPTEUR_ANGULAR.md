# 🔴 DIAGNOSTIC INTERCEPTEUR ANGULAR - PROBLÈME CRITIQUE

## ❌ SYMPTÔME

Le token existe dans localStorage mais n'est JAMAIS envoyé au backend.

**Preuve dans les logs:**
```
🔑 [UserService] Token présent: true
🔑 [UserService] Token: eyJhbGciOiJIUzI1NiJ9...
GET http://localhost:9104/api/users 403 (Forbidden)
```

**Ce qui MANQUE dans les logs:**
```
🚀 [Interceptor] APPELÉ !     ← ABSENT !
```

---

## 🔍 DIAGNOSTIC EN 5 ÉTAPES

### Étape 1: Vérifier que l'interceptor est appelé

Ouvrez la console du navigateur et cherchez:
```
🚀 [Interceptor] APPELÉ !
```

- ✅ **Si présent**: L'interceptor fonctionne, passez à l'étape 2
- ❌ **Si absent**: L'interceptor n'est PAS enregistré, suivez la solution ci-dessous

---

### Étape 2: Test manuel dans la console

Collez ce code dans la console du navigateur:

```javascript
const token = localStorage.getItem('token');
console.log('Token:', token);

fetch('http://localhost:9104/api/users', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})
.then(r => r.json())
.then(data => console.log('✅ Backend OK:', data))
.catch(err => console.error('❌ Backend erreur:', err));
```

- ✅ **Si ça fonctionne**: Le backend est OK, le problème est 100% dans Angular
- ❌ **Si ça échoue**: Problème backend (vérifier Spring Security)

---

### Étape 3: Vérifier app.config.ts

Le fichier doit contenir:

```typescript
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([authInterceptor]))  // ← CRITIQUE
  ]
};
```

---

### Étape 4: Vérifier main.ts

Le fichier doit utiliser `appConfig`:

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig);
```

---

### Étape 5: Redémarrage complet

```bash
# 1. Arrêter Angular (Ctrl+C)
# 2. Fermer le terminal
# 3. Vider le cache du navigateur (Ctrl+Shift+Delete)
# 4. Rouvrir un nouveau terminal
# 5. Relancer
ng serve
```

---

## ✅ SOLUTION SI L'INTERCEPTOR N'EST PAS APPELÉ

### Option A: Vérifier l'import dans app.config.ts

```typescript
// ❌ MAUVAIS
import { authInterceptor } from './interceptors/auth.interceptor.ts';

// ✅ BON
import { authInterceptor } from './interceptors/auth.interceptor';
```

### Option B: Recréer l'interceptor

```bash
# Supprimer l'ancien
rm src/app/interceptors/auth.interceptor.ts

# Recréer
ng generate interceptor interceptors/auth --functional
```

Puis coller ce code:

```typescript
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('🚀 [Interceptor] APPELÉ pour:', req.url);
  
  const token = localStorage.getItem('token');
  
  if (token) {
    console.log('✅ [Interceptor] Token trouvé, ajout au header');
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedRequest);
  }
  
  console.log('⚠️ [Interceptor] Pas de token');
  return next(req);
};
```

### Option C: Vérifier qu'il n'y a pas de conflit

Cherchez dans tout le projet s'il y a un autre `provideHttpClient`:

```bash
# Windows
findstr /s /i "provideHttpClient" src\*.ts

# Résultat attendu: UNE SEULE occurrence dans app.config.ts
```

---

## 🧪 TEST FINAL

Après avoir appliqué la solution:

1. Redémarrez Angular
2. Videz le cache du navigateur
3. Reconnectez-vous
4. Allez sur la page admin
5. Ouvrez la console

**Vous DEVEZ voir:**
```
🚀 [Interceptor] APPELÉ pour: http://localhost:9104/api/users
✅ [Interceptor] Token trouvé, ajout au header
```

**Si vous voyez ça, le problème est résolu !**

---

## 📊 TOUS LES PROBLÈMES RÉSOLUS

Une fois l'interceptor fonctionnel, TOUS ces problèmes disparaîtront:

- ✅ Panier
- ✅ Commandes
- ✅ Profil utilisateur
- ✅ Gestion des utilisateurs (admin)
- ✅ Toutes les requêtes authentifiées

---

## 🔴 SI ÇA NE FONCTIONNE TOUJOURS PAS

Vérifiez la version d'Angular:

```bash
ng version
```

Si Angular < 15, utilisez l'ancienne syntaxe:

```typescript
// Pour Angular < 15
import { HTTP_INTERCEPTORS } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ]
};
```

---

## 🎯 CHECKLIST FINALE

- [ ] Console montre `🚀 [Interceptor] APPELÉ`
- [ ] Test manuel fetch() fonctionne
- [ ] app.config.ts contient `withInterceptors([authInterceptor])`
- [ ] main.ts utilise `appConfig`
- [ ] Angular redémarré complètement
- [ ] Cache navigateur vidé
- [ ] Reconnexion effectuée
- [ ] Requête /api/users retourne 200 OK

---

## 🚀 RÉSULTAT ATTENDU

```
🚀 [Interceptor] APPELÉ pour: http://localhost:9104/api/users
✅ [Interceptor] Token trouvé, ajout au header
📡 [UserService] GET http://localhost:9104/api/users
✅ [AdminHome] Utilisateurs chargés: 5
```

**Pas de 403 Forbidden !**
