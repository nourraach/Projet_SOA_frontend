# 🛒 Problème d'Ajout au Panier - Solution Complète

## ❌ Erreur Actuelle

```
CORS Missing Allow Origin
Cross-Origin Request Blocked: The Same Origin Policy disallows reading the remote resource
Status code: 403
```

**URL bloquée :** `http://localhost:9108/cart/1/add/10?quantite=1`

---

## 🔍 Diagnostic

### Cause du Problème
Le **backend Spring Boot** (port 9108) bloque les requêtes venant du **frontend Angular** (port 4200) à cause de la politique CORS (Cross-Origin Resource Sharing).

### Pourquoi CORS ?
- Frontend : `http://localhost:4200`
- Backend : `http://localhost:9108`
- Origines différentes → Navigateur bloque par sécurité

---

## ✅ Solution Complète

### Étape 1 : Configurer CORS dans le Backend Spring Boot

#### Option A : Configuration Globale (RECOMMANDÉ)

Créez `CorsConfig.java` dans votre backend :

```java
package com.votre.package.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;
import java.util.Arrays;

@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        CorsConfiguration config = new CorsConfiguration();
        
        // ✅ Autoriser Angular
        config.setAllowedOrigins(Arrays.asList("http://localhost:4200"));
        
        // ✅ Autoriser tous les headers
        config.setAllowedHeaders(Arrays.asList("*"));
        
        // ✅ Autoriser toutes les méthodes
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        
        // ✅ Autoriser les credentials (JWT token)
        config.setAllowCredentials(true);
        
        // ✅ Appliquer à toutes les routes
        source.registerCorsConfiguration("/**", config);
        
        return new CorsFilter(source);
    }
}
```

#### Option B : Avec Spring Security

Si vous utilisez Spring Security, modifiez `SecurityConfig.java` :

```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            // ✅ Activer CORS
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            
            // ✅ Désactiver CSRF pour les API REST
            .csrf(csrf -> csrf.disable())
            
            // ✅ Configurer les autorisations
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/cart/**").authenticated()
                .requestMatchers("/api/**").authenticated()
                .anyRequest().authenticated()
            );
        
        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        
        // ✅ Autoriser Angular
        configuration.setAllowedOrigins(Arrays.asList("http://localhost:4200"));
        
        // ✅ Autoriser toutes les méthodes
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        
        // ✅ Autoriser tous les headers
        configuration.setAllowedHeaders(Arrays.asList("*"));
        
        // ✅ Exposer les headers de réponse
        configuration.setExposedHeaders(Arrays.asList("Authorization"));
        
        // ✅ Autoriser les credentials
        configuration.setAllowCredentials(true);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
```

### Étape 2 : Vérifier le JWT Token

Le backend doit accepter le token JWT dans le header `Authorization: Bearer <token>`.

#### Frontend (Déjà Configuré ✅)

L'intercepteur HTTP ajoute automatiquement le token :

```typescript
// src/app/interceptors/auth.interceptor.ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedRequest);
  }
  
  return next(req);
};
```

#### Backend (À Vérifier)

Assurez-vous que votre `JwtAuthenticationFilter` extrait correctement le token :

```java
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                    HttpServletResponse response, 
                                    FilterChain filterChain) throws ServletException, IOException {
        
        // ✅ Extraire le token du header Authorization
        String authHeader = request.getHeader("Authorization");
        
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            
            // Valider et extraire l'utilisateur du token
            // ...
        }
        
        filterChain.doFilter(request, response);
    }
}
```

### Étape 3 : Redémarrer le Backend

```bash
# Arrêter le serveur Spring Boot (Ctrl+C)
# Puis redémarrer
mvn spring-boot:run
```

---

## 🧪 Tests de Vérification

### Test 1 : Vérifier CORS avec cURL

```bash
curl -X OPTIONS http://localhost:9108/cart/1/add/10?quantite=1 \
  -H "Origin: http://localhost:4200" \
  -H "Access-Control-Request-Method: POST" \
  -v
```

**Réponse attendue :**
```
< HTTP/1.1 200 OK
< Access-Control-Allow-Origin: http://localhost:4200
< Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
< Access-Control-Allow-Credentials: true
```

### Test 2 : Tester l'ajout au panier avec cURL

```bash
curl -X POST http://localhost:9108/cart/1/add/10?quantite=1 \
  -H "Authorization: Bearer VOTRE_TOKEN_JWT" \
  -H "Content-Type: application/json" \
  -v
```

### Test 3 : Tester depuis Angular

1. Connectez-vous à l'application
2. Allez sur la liste des produits
3. Cliquez sur "Ajouter au panier"
4. Vérifiez la console du navigateur (F12)

---

## 📊 Checklist de Résolution

- [ ] **Backend : Configuration CORS ajoutée**
  - [ ] CorsConfig.java créé OU
  - [ ] SecurityConfig.java modifié
  
- [ ] **Backend : JWT Filter configuré**
  - [ ] Extraction du token depuis header Authorization
  - [ ] Validation du token
  
- [ ] **Backend : Endpoints du panier accessibles**
  - [ ] POST `/cart/{userId}/add/{produitId}`
  - [ ] GET `/cart/{userId}`
  - [ ] DELETE `/cart/{userId}/remove/{produitId}`
  
- [ ] **Backend : Redémarré**
  - [ ] Serveur arrêté et relancé
  
- [ ] **Frontend : Intercepteur configuré** ✅
  - [ ] authInterceptor ajoute le token
  
- [ ] **Frontend : Port correct** ✅
  - [ ] environment.ts : `http://localhost:9108`
  
- [ ] **Tests effectués**
  - [ ] Test CORS avec cURL
  - [ ] Test ajout au panier avec cURL
  - [ ] Test depuis Angular

---

## 🔍 Debugging

### Vérifier les Logs Backend

Activez les logs CORS dans `application.properties` :

```properties
logging.level.org.springframework.web.cors=DEBUG
logging.level.org.springframework.security=DEBUG
```

### Vérifier la Console Navigateur

Ouvrez les DevTools (F12) → Onglet Network :
- Cherchez la requête vers `/cart/1/add/10`
- Vérifiez les headers de la requête :
  - `Origin: http://localhost:4200`
  - `Authorization: Bearer <token>`
- Vérifiez les headers de la réponse :
  - `Access-Control-Allow-Origin: http://localhost:4200`
  - `Access-Control-Allow-Credentials: true`

### Erreurs Courantes

#### Erreur 1 : 403 Forbidden
**Cause :** CORS non configuré ou Spring Security bloque
**Solution :** Vérifier CorsConfig et SecurityConfig

#### Erreur 2 : 401 Unauthorized
**Cause :** Token JWT invalide ou expiré
**Solution :** Se reconnecter pour obtenir un nouveau token

#### Erreur 3 : Preflight request failed
**Cause :** Méthode OPTIONS non autorisée
**Solution :** Ajouter OPTIONS dans allowedMethods

---

## 🎯 Résumé

Le problème est **100% côté backend**. Voici ce qu'il faut faire :

1. ✅ **Ajouter la configuration CORS** dans Spring Boot
2. ✅ **Autoriser `http://localhost:4200`** comme origine
3. ✅ **Autoriser les méthodes** GET, POST, PUT, DELETE, OPTIONS
4. ✅ **Activer allowCredentials** pour le token JWT
5. ✅ **Redémarrer le backend**

Une fois ces étapes complétées, l'ajout au panier fonctionnera parfaitement ! 🎉

---

## 📞 Support Supplémentaire

Si le problème persiste :

1. Partagez les logs du backend Spring Boot
2. Partagez la console du navigateur (F12 → Network)
3. Vérifiez que le token JWT est bien présent dans localStorage
4. Testez avec Postman pour isoler le problème

Le frontend Angular est **déjà correctement configuré** ✅
