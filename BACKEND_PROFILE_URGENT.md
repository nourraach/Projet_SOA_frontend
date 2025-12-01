# 🚨 URGENT - Implémenter les Endpoints Backend Profil

## ❌ Erreur Actuelle

```
PUT http://localhost:9104/api/users/2 403 (Forbidden)
```

Le frontend fonctionne mais le backend n'a pas les endpoints nécessaires.

---

## ✅ Solution Rapide - 3 Étapes

### Étape 1: Créer UserController.java

Créez le fichier : `src/main/java/com/project/api/controllers/UserController.java`

```java
package com.project.api.controllers;

import com.project.api.model.User;
import com.project.api.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {

    @Autowired
    private UserService userService;

    @PutMapping("/{id}")
    public ResponseEntity<?> updateProfile(
            @PathVariable Long id,
            @RequestBody Map<String, String> updates,
            Authentication authentication) {
        
        try {
            String email = authentication.getName();
            User currentUser = userService.findByEmail(email);
            
            if (!currentUser.getId().equals(id)) {
                return ResponseEntity.status(403)
                    .body(Map.of("message", "Non autorisé"));
            }
            
            User updatedUser = userService.updateProfile(
                id, 
                updates.get("nom"), 
                updates.get("email")
            );
            
            return ResponseEntity.ok(updatedUser);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(Map.of("message", e.getMessage()));
        }
    }

    @PutMapping("/{id}/password")
    public ResponseEntity<?> changePassword(
            @PathVariable Long id,
            @RequestBody Map<String, String> passwords,
            Authentication authentication) {
        
        try {
            String email = authentication.getName();
            User currentUser = userService.findByEmail(email);
            
            if (!currentUser.getId().equals(id)) {
                return ResponseEntity.status(403)
                    .body(Map.of("message", "Non autorisé"));
            }
            
            userService.changePassword(
                id, 
                passwords.get("currentPassword"), 
                passwords.get("newPassword")
            );
            
            return ResponseEntity.ok(Map.of(
                "message", "Mot de passe modifié avec succès"
            ));
            
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(Map.of("message", e.getMessage()));
        }
    }
}
```

---

### Étape 2: Ajouter les méthodes dans UserService.java

Ouvrez : `src/main/java/com/project/api/services/UserService.java`

Ajoutez ces méthodes :

```java
public User findByEmail(String email) {
    return userRepository.findByEmail(email)
        .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
}

public User updateProfile(Long id, String nom, String email) {
    User user = userRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
    
    if (!user.getEmail().equals(email)) {
        userRepository.findByEmail(email).ifPresent(existingUser -> {
            if (!existingUser.getId().equals(id)) {
                throw new RuntimeException("Cet email est déjà utilisé");
            }
        });
    }
    
    user.setNom(nom);
    user.setEmail(email);
    
    return userRepository.save(user);
}

public void changePassword(Long id, String currentPassword, String newPassword) {
    User user = userRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
    
    if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
        throw new RuntimeException("Mot de passe actuel incorrect");
    }
    
    if (newPassword == null || newPassword.length() < 6) {
        throw new RuntimeException("Le nouveau mot de passe doit contenir au moins 6 caractères");
    }
    
    user.setPassword(passwordEncoder.encode(newPassword));
    userRepository.save(user);
}
```

---

### Étape 3: Vérifier UserRepository.java

Assurez-vous que cette méthode existe dans `UserRepository.java` :

```java
Optional<User> findByEmail(String email);
```

---

## 🔄 Redémarrer le Backend

```bash
# Arrêter le serveur (Ctrl+C)
# Puis redémarrer
mvn spring-boot:run
```

---

## 🧪 Test Rapide avec Postman

### 1. Se connecter et récupérer le token

```http
POST http://localhost:9104/api/auth/login
Content-Type: application/json

{
  "email": "votre@email.com",
  "password": "votreMotDePasse"
}
```

Copiez le `token` de la réponse.

### 2. Tester la mise à jour du profil

```http
PUT http://localhost:9104/api/users/2
Content-Type: application/json
Authorization: Bearer VOTRE_TOKEN_ICI

{
  "nom": "Nouveau Nom",
  "email": "votre@email.com"
}
```

**Réponse attendue (200 OK):**
```json
{
  "id": 2,
  "nom": "Nouveau Nom",
  "email": "votre@email.com",
  "role": "USER"
}
```

---

## ✅ Vérification

Une fois le backend redémarré :

1. Allez sur `http://localhost:4200/profile`
2. Cliquez sur "Modifier"
3. Changez votre nom
4. Cliquez sur "Enregistrer"
5. Vous devriez voir : ✅ "Profil mis à jour avec succès !"

---

## 🔍 Si l'erreur 403 persiste

### Vérifier la configuration CORS

Dans votre configuration Spring Security, assurez-vous que CORS est autorisé :

```java
@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    http
        .cors(cors -> cors.configurationSource(corsConfigurationSource()))
        .csrf(csrf -> csrf.disable())
        // ... reste de la configuration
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
```

### Vérifier que les endpoints sont autorisés

```java
.authorizeHttpRequests(auth -> auth
    .requestMatchers("/api/auth/**").permitAll()
    .requestMatchers("/api/users/**").authenticated()  // ← Important !
    .anyRequest().authenticated()
)
```

---

## 📝 Checklist

- [ ] `UserController.java` créé avec les 2 endpoints
- [ ] Méthodes ajoutées dans `UserService.java`
- [ ] `UserRepository.findByEmail()` existe
- [ ] Backend redémarré
- [ ] Test Postman réussi
- [ ] Test depuis le frontend réussi

---

## 🎉 Résultat

Une fois ces 3 étapes complétées, le profil fonctionnera parfaitement ! 🚀
