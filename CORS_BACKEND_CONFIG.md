# 🔧 Configuration CORS Backend - Spring Boot

## ❌ Problème Actuel

```
CORS Missing Allow Origin
Cross-Origin Request Blocked: The Same Origin Policy disallows reading the remote resource
Status code: 403
```

Le backend bloque les requêtes venant de `http://localhost:4200` (Angular).

---

## ✅ Solution : Configurer CORS dans Spring Boot

### Option 1 : Configuration Globale (RECOMMANDÉ)

Créez un fichier `CorsConfig.java` dans votre backend :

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
        
        // Autoriser les requêtes depuis Angular
        config.setAllowedOrigins(Arrays.asList("http://localhost:4200"));
        
        // Autoriser tous les headers
        config.setAllowedHeaders(Arrays.asList("*"));
        
        // Autoriser toutes les méthodes HTTP
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        
        // Autoriser les credentials (cookies, authorization headers)
        config.setAllowCredentials(true);
        
        // Appliquer la configuration à toutes les routes
        source.registerCorsConfiguration("/**", config);
        
        return new CorsFilter(source);
    }
}
```

### Option 2 : Annotation @CrossOrigin sur les Controllers

Ajoutez `@CrossOrigin` sur vos controllers :

```java
package com.votre.package.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/cart")
@CrossOrigin(origins = "http://localhost:4200", allowCredentials = "true")
public class CartController {
    
    @PostMapping("/{userId}/add/{produitId}")
    public Panier addProduct(
        @PathVariable Long userId,
        @PathVariable Long produitId,
        @RequestParam(defaultValue = "1") int quantite
    ) {
        // Votre logique
    }
    
    // Autres méthodes...
}
```

### Option 3 : Configuration dans application.properties

Ajoutez dans `application.properties` ou `application.yml` :

```properties
# application.properties
spring.web.cors.allowed-origins=http://localhost:4200
spring.web.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
spring.web.cors.allowed-headers=*
spring.web.cors.allow-credentials=true
```

Ou en YAML :

```yaml
# application.yml
spring:
  web:
    cors:
      allowed-origins: http://localhost:4200
      allowed-methods: GET,POST,PUT,DELETE,OPTIONS
      allowed-headers: "*"
      allow-credentials: true
```

---

## 🔐 Configuration avec Spring Security

Si vous utilisez Spring Security, ajoutez ceci dans votre `SecurityConfig` :

```java
package com.votre.package.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/cart/**").authenticated()
                .anyRequest().authenticated()
            );
        
        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList("http://localhost:4200"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("*"));
        configuration.setAllowCredentials(true);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
```

---

## 🧪 Vérifier la Configuration

### 1. Redémarrer le Backend
```bash
# Arrêter le serveur Spring Boot
# Puis redémarrer
mvn spring-boot:run
# ou
./mvnw spring-boot:run
```

### 2. Tester avec cURL
```bash
curl -X OPTIONS http://localhost:9108/cart/1/add/10?quantite=1 \
  -H "Origin: http://localhost:4200" \
  -H "Access-Control-Request-Method: POST" \
  -v
```

Vous devriez voir dans la réponse :
```
Access-Control-Allow-Origin: http://localhost:4200
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Credentials: true
```

### 3. Tester depuis Angular
Une fois le backend redémarré, essayez d'ajouter un produit au panier depuis votre application Angular.

---

## 📝 Checklist de Vérification

- [ ] Configuration CORS ajoutée dans le backend
- [ ] Backend redémarré
- [ ] Port correct (9108) dans `environment.ts`
- [ ] Test avec cURL réussi
- [ ] Test depuis Angular réussi

---

## ⚠️ Erreurs Courantes

### Erreur 1 : CORS toujours bloqué après configuration
**Solution** : Vérifiez que vous avez bien redémarré le backend

### Erreur 2 : 403 Forbidden
**Solution** : Vérifiez la configuration Spring Security

### Erreur 3 : Preflight request failed
**Solution** : Assurez-vous que la méthode OPTIONS est autorisée

---

## 🚀 Configuration pour Production

Pour la production, remplacez `http://localhost:4200` par votre domaine :

```java
config.setAllowedOrigins(Arrays.asList(
    "http://localhost:4200",           // Développement
    "https://votre-domaine.com",       // Production
    "https://www.votre-domaine.com"    // Production avec www
));
```

---

## 📞 Support

Si le problème persiste après avoir appliqué ces configurations :

1. Vérifiez les logs du backend Spring Boot
2. Vérifiez la console du navigateur (F12)
3. Utilisez les outils de développement réseau pour voir les headers de la requête
4. Assurez-vous que le backend écoute bien sur le port 9108

---

## 🎯 Résumé

Le problème CORS est **côté backend**. Vous devez :

1. ✅ Ajouter la configuration CORS dans Spring Boot
2. ✅ Autoriser `http://localhost:4200` comme origine
3. ✅ Autoriser les méthodes GET, POST, PUT, DELETE, OPTIONS
4. ✅ Redémarrer le backend
5. ✅ Tester depuis Angular

Une fois configuré, l'ajout au panier fonctionnera parfaitement ! 🎉
