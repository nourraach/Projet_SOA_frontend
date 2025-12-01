# 🔧 Endpoints Backend pour le Profil Utilisateur

## 📋 Endpoints Nécessaires

### 1. Mettre à jour le profil (nom et email)

```http
PUT http://localhost:9104/api/users/{id}
Content-Type: application/json
Authorization: Bearer {token}

{
  "nom": "Nouveau Nom",
  "email": "nouveau@email.com"
}
```

**Réponse (200 OK):**
```json
{
  "id": 1,
  "nom": "Nouveau Nom",
  "email": "nouveau@email.com",
  "role": "USER"
}
```

---

### 2. Changer le mot de passe

```http
PUT http://localhost:9104/api/users/{id}/password
Content-Type: application/json
Authorization: Bearer {token}

{
  "currentPassword": "ancienMotDePasse",
  "newPassword": "nouveauMotDePasse"
}
```

**Réponse (200 OK):**
```json
{
  "message": "Mot de passe modifié avec succès"
}
```

**Réponse (400 Bad Request):**
```json
{
  "message": "Mot de passe actuel incorrect"
}
```

---

## 🔨 Implémentation Backend (Spring Boot)

### 1. Créer le contrôleur UserController.java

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

    // Mettre à jour le profil
    @PutMapping("/{id}")
    public ResponseEntity<?> updateProfile(
            @PathVariable Long id,
            @RequestBody Map<String, String> updates,
            Authentication authentication) {
        
        try {
            // Vérifier que l'utilisateur modifie son propre profil
            String email = authentication.getName();
            User currentUser = userService.findByEmail(email);
            
            if (!currentUser.getId().equals(id)) {
                return ResponseEntity.status(403).body(Map.of("message", "Non autorisé"));
            }
            
            User updatedUser = userService.updateProfile(id, updates.get("nom"), updates.get("email"));
            return ResponseEntity.ok(updatedUser);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    // Changer le mot de passe
    @PutMapping("/{id}/password")
    public ResponseEntity<?> changePassword(
            @PathVariable Long id,
            @RequestBody Map<String, String> passwords,
            Authentication authentication) {
        
        try {
            // Vérifier que l'utilisateur modifie son propre mot de passe
            String email = authentication.getName();
            User currentUser = userService.findByEmail(email);
            
            if (!currentUser.getId().equals(id)) {
                return ResponseEntity.status(403).body(Map.of("message", "Non autorisé"));
            }
            
            userService.changePassword(
                id, 
                passwords.get("currentPassword"), 
                passwords.get("newPassword")
            );
            
            return ResponseEntity.ok(Map.of("message", "Mot de passe modifié avec succès"));
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
}
```

---

### 2. Ajouter les méthodes dans UserService.java

```java
package com.project.api.services;

import com.project.api.model.User;
import com.project.api.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User findByEmail(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
    }

    public User updateProfile(Long id, String nom, String email) {
        User user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        
        // Vérifier si l'email est déjà utilisé par un autre utilisateur
        if (!user.getEmail().equals(email)) {
            userRepository.findByEmail(email).ifPresent(u -> {
                if (!u.getId().equals(id)) {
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
        
        // Vérifier que le mot de passe actuel est correct
        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new RuntimeException("Mot de passe actuel incorrect");
        }
        
        // Vérifier la longueur du nouveau mot de passe
        if (newPassword.length() < 6) {
            throw new RuntimeException("Le nouveau mot de passe doit contenir au moins 6 caractères");
        }
        
        // Encoder et sauvegarder le nouveau mot de passe
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }
}
```

---

### 3. Vérifier UserRepository.java

```java
package com.project.api.repository;

import com.project.api.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}
```

---

## 🧪 Tests avec Postman

### Test 1: Mettre à jour le profil

```http
PUT http://localhost:9104/api/users/1
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "nom": "Jean Dupont",
  "email": "jean.dupont@example.com"
}
```

### Test 2: Changer le mot de passe

```http
PUT http://localhost:9104/api/users/1/password
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "currentPassword": "password123",
  "newPassword": "newPassword456"
}
```

---

## ✅ Checklist Backend

- [ ] `UserController.java` créé avec les endpoints
- [ ] `UserService.java` avec les méthodes `updateProfile` et `changePassword`
- [ ] `UserRepository.java` avec la méthode `findByEmail`
- [ ] `PasswordEncoder` configuré dans la configuration Spring Security
- [ ] CORS configuré pour `http://localhost:4200`
- [ ] Tests Postman réussis
- [ ] Vérification de l'authentification (token JWT)
- [ ] Vérification des autorisations (l'utilisateur ne peut modifier que son propre profil)

---

## 🎉 Frontend Déjà Prêt !

Le composant Angular est déjà créé et configuré :
- ✅ Route `/profile` ajoutée
- ✅ Lien dans la navbar (menu utilisateur)
- ✅ Interface utilisateur moderne et responsive
- ✅ Formulaires de modification
- ✅ Gestion des erreurs et messages de succès
- ✅ Design cohérent avec le reste de l'application

Une fois le backend implémenté, tout fonctionnera automatiquement ! 🚀
