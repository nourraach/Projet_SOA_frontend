# 🧪 Test Backend JWT - Vérification Complète

## 🔍 Diagnostic du Problème 403

D'après vos logs, l'interceptor Angular fonctionne:
```
🚀 [Interceptor] APPELÉ !
✅ [Interceptor] Header Authorization ajouté
```

Mais le backend retourne 403 Forbidden pour `/api/users`.

---

## 🧪 Test 1: Vérifier que le backend reçoit le header

### Dans la console du navigateur, exécutez:

```javascript
const token = localStorage.getItem('token');
console.log('Token:', token);

fetch('http://localhost:9104/api/users', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})
.then(response => {
  console.log('Status:', response.status);
  console.log('Headers:', response.headers);
  return response.text();
})
.then(data => {
  console.log('Response:', data);
})
.catch(err => console.error('Erreur:', err));
```

**Résultat attendu:**
- Si 200 OK → Le backend fonctionne, problème dans Angular
- Si 403 Forbidden → Problème dans le backend (JWT ou autorisation)

---

## 🔧 Solution Backend: Vérifier UserController

### Option 1: Le endpoint n'existe pas

Vérifiez que vous avez bien ce fichier:
`src/main/java/com/project/api/controllers/UserController.java`

```java
package com.project.api.controllers;

import com.project.api.model.User;
import com.project.api.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        System.out.println("🔵 [UserController] GET /api/users appelé");
        List<User> users = userService.getAllUsers();
        System.out.println("✅ [UserController] " + users.size() + " utilisateurs trouvés");
        return ResponseEntity.ok(users);
    }
}
```

### Option 2: Le endpoint existe mais Spring Security bloque

Vérifiez votre `SecurityConfig.java`:

```java
@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    http
        .cors(cors -> cors.configurationSource(corsConfigurationSource()))
        .csrf(csrf -> csrf.disable())
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/auth/**").permitAll()
            .requestMatchers("/api/produits/**").permitAll()
            .requestMatchers("/api/categories/**").permitAll()
            .requestMatchers("/api/users/**").authenticated()  // ← Doit être authenticated, pas hasRole
            .anyRequest().authenticated()
        )
        .sessionManagement(session -> 
            session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .addFilterBefore(jwtAuthenticationFilter, 
            UsernamePasswordAuthenticationFilter.class);
    
    return http.build();
}
```

### Option 3: Le JWT ne contient pas le bon format de rôle

Vérifiez votre `JwtUtil.java` ou `JwtService.java`:

```java
public String generateToken(User user) {
    Map<String, Object> claims = new HashMap<>();
    claims.put("userId", user.getId());
    claims.put("role", user.getRole());  // ← Doit être "ADMIN" pas "ROLE_ADMIN"
    
    return Jwts.builder()
        .setClaims(claims)
        .setSubject(user.getEmail())
        .setIssuedAt(new Date())
        .setExpiration(new Date(System.currentTimeMillis() + 86400000))
        .signWith(getSigningKey(), SignatureAlgorithm.HS256)
        .compact();
}
```

### Option 4: Le JwtAuthenticationFilter ne charge pas les authorities

Vérifiez votre `JwtAuthenticationFilter.java`:

```java
@Override
protected void doFilterInternal(
        HttpServletRequest request,
        HttpServletResponse response,
        FilterChain filterChain) throws ServletException, IOException {
    
    String authHeader = request.getHeader("Authorization");
    
    System.out.println("🔵 [JwtFilter] Header Authorization: " + 
        (authHeader != null ? "Présent" : "Absent"));
    
    if (authHeader != null && authHeader.startsWith("Bearer ")) {
        String token = authHeader.substring(7);
        String email = jwtUtil.extractEmail(token);
        
        System.out.println("🔵 [JwtFilter] Email extrait: " + email);
        
        if (email != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            UserDetails userDetails = userDetailsService.loadUserByUsername(email);
            
            if (jwtUtil.validateToken(token, userDetails)) {
                System.out.println("✅ [JwtFilter] Token valide pour: " + email);
                System.out.println("🔑 [JwtFilter] Authorities: " + userDetails.getAuthorities());
                
                UsernamePasswordAuthenticationToken authToken = 
                    new UsernamePasswordAuthenticationToken(
                        userDetails,
                        null,
                        userDetails.getAuthorities()  // ← Important !
                    );
                
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);
            } else {
                System.out.println("❌ [JwtFilter] Token invalide");
            }
        }
    } else {
        System.out.println("⚠️ [JwtFilter] Pas de token Bearer");
    }
    
    filterChain.doFilter(request, response);
}
```

---

## 🔍 Vérifier les Logs Backend

Après avoir ajouté les logs ci-dessus, redémarrez le backend et regardez la console Spring Boot.

Quand vous faites une requête vers `/api/users`, vous devriez voir:

```
🔵 [JwtFilter] Header Authorization: Présent
🔵 [JwtFilter] Email extrait: admin@gmail.com
✅ [JwtFilter] Token valide pour: admin@gmail.com
🔑 [JwtFilter] Authorities: [ROLE_ADMIN]
🔵 [UserController] GET /api/users appelé
✅ [UserController] 5 utilisateurs trouvés
```

Si vous voyez `❌ [JwtFilter] Token invalide`, le problème est dans la validation du token.

---

## 🔧 Solution Rapide: UserDetailsService

Assurez-vous que votre `UserDetailsService` retourne les bonnes authorities:

```java
@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        
        // Créer les authorities avec le préfixe ROLE_
        List<GrantedAuthority> authorities = new ArrayList<>();
        authorities.add(new SimpleGrantedAuthority("ROLE_" + user.getRole()));
        
        System.out.println("🔵 [UserDetailsService] User: " + email);
        System.out.println("🔵 [UserDetailsService] Role: " + user.getRole());
        System.out.println("🔵 [UserDetailsService] Authorities: " + authorities);
        
        return new org.springframework.security.core.userdetails.User(
            user.getEmail(),
            user.getPassword(),
            authorities
        );
    }
}
```

---

## ✅ Checklist de Vérification

- [ ] `UserController.java` existe avec `@GetMapping` pour `/api/users`
- [ ] `SecurityConfig` autorise `/api/users/**` avec `.authenticated()`
- [ ] `JwtAuthenticationFilter` extrait et valide le token
- [ ] `UserDetailsService` retourne les authorities avec préfixe `ROLE_`
- [ ] JWT contient le claim `role` avec la valeur `ADMIN`
- [ ] Backend redémarré après modifications
- [ ] Logs backend affichent les messages de debug

---

## 🎯 Test Final

Après avoir vérifié tous ces points:

1. Redémarrez le backend
2. Videz le cache du navigateur
3. Reconnectez-vous sur Angular
4. Allez sur la page admin
5. Regardez les logs backend ET frontend

**Vous devriez voir:**

**Frontend:**
```
🚀 [Interceptor] APPELÉ !
✅ [Interceptor] Header Authorization ajouté
✅ [GestUsers] Utilisateurs chargés: 5
```

**Backend:**
```
🔵 [JwtFilter] Token valide
🔵 [UserController] GET /api/users appelé
✅ [UserController] 5 utilisateurs trouvés
```

---

## 🚨 Si ça ne fonctionne toujours pas

Envoyez-moi:
1. Les logs du backend (console Spring Boot)
2. Le contenu de votre `UserController.java`
3. Le contenu de votre `SecurityConfig.java`
4. Le contenu de votre `JwtAuthenticationFilter.java`

Je pourrai alors identifier précisément le problème.
