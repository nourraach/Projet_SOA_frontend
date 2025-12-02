# 🔍 Diagnostic Erreur 500 - Backend

## 🎯 Problème Identifié

L'erreur a évolué positivement :
- ✅ **403 Forbidden** → Résolu (restrictions supprimées)
- ✅ **0 Unknown Error** → Résolu (backend accessible)
- ❌ **500 Internal Server Error** → Erreur backend lors de l'exécution

## 📊 Analyse des Logs Frontend

D'après vos logs, tout fonctionne côté Angular :
```
🔑 [AdminProducts] Token: Présent
👤 [AdminProducts] User role: ADMIN
✅ [Interceptor] Header Authorization ajouté
DELETE http://localhost:9104/api/produits/5 500 (Internal Server Error)
```

## 🔧 Solutions Backend

### 1. Vérifier les Logs Backend

Regardez la console de votre backend Spring Boot pour voir l'erreur exacte :
```
java.lang.NullPointerException
    at com.project.controller.ProduitController.deleteProduct(...)
```

### 2. Problèmes Courants pour DELETE

#### A. Contraintes de Clé Étrangère
Si le produit est référencé dans d'autres tables :
```sql
-- Vérifier les références
SELECT * FROM ligne_commande WHERE id_produit = 5;
SELECT * FROM favoris WHERE id_produit = 5;
SELECT * FROM panier WHERE id_produit = 5;
```

#### B. Méthode DELETE Manquante
Vérifiez que votre `ProduitController` a bien :
```java
@DeleteMapping("/{id}")
public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
    try {
        produitService.deleteById(id);
        return ResponseEntity.ok().build();
    } catch (Exception e) {
        return ResponseEntity.status(500).body("Erreur: " + e.getMessage());
    }
}
```

#### C. Service DELETE Manquant
Dans `ProduitService` :
```java
@Transactional
public void deleteById(Long id) {
    // Supprimer les références d'abord
    favorisRepository.deleteByProduitId(id);
    panierRepository.deleteByProduitId(id);
    
    // Puis supprimer le produit
    produitRepository.deleteById(id);
}
```

### 3. Solution Rapide - Soft Delete

Si les contraintes posent problème, utilisez un soft delete :
```java
@PutMapping("/{id}/disable")
public ResponseEntity<?> disableProduct(@PathVariable Long id) {
    try {
        Produit produit = produitRepository.findById(id).orElseThrow();
        produit.setActif(false); // Ajouter ce champ à votre entity
        produitRepository.save(produit);
        return ResponseEntity.ok().build();
    } catch (Exception e) {
        return ResponseEntity.status(500).body("Erreur: " + e.getMessage());
    }
}
```

### 4. Test Backend Direct

Testez directement avec curl :
```bash
curl -X DELETE "http://localhost:9104/api/produits/5" \
  -H "Authorization: Bearer VOTRE_TOKEN_JWT"
```

## 🧪 Diagnostic Étape par Étape

### Étape 1: Vérifier l'Endpoint
```bash
# Tester si l'endpoint existe
curl -X OPTIONS "http://localhost:9104/api/produits/5"
```

### Étape 2: Vérifier les Logs
Regardez la console Spring Boot au moment de l'erreur.

### Étape 3: Vérifier la Base de Données
```sql
-- Le produit existe-t-il ?
SELECT * FROM produit WHERE id_produit = 5;

-- A-t-il des références ?
SELECT 
  (SELECT COUNT(*) FROM favoris WHERE id_produit = 5) as favoris_count,
  (SELECT COUNT(*) FROM ligne_commande WHERE id_produit = 5) as commandes_count;
```

## 🔄 Solutions Alternatives

### Option 1: Supprimer les Références d'Abord
```java
@Transactional
public void deleteProductWithReferences(Long id) {
    // 1. Supprimer des favoris
    favorisRepository.deleteByProduitId(id);
    
    // 2. Supprimer des paniers
    panierRepository.deleteByProduitId(id);
    
    // 3. Marquer les lignes de commande comme "produit supprimé"
    ligneCommandeRepository.updateProduitSupprime(id);
    
    // 4. Supprimer le produit
    produitRepository.deleteById(id);
}
```

### Option 2: Soft Delete (Recommandé)
```java
// Ajouter à l'entity Produit
@Column(name = "actif")
private Boolean actif = true;

// Modifier les requêtes pour ignorer les produits inactifs
@Query("SELECT p FROM Produit p WHERE p.actif = true")
List<Produit> findAllActive();
```

## ✅ Test de Validation

Une fois corrigé, vous devriez voir :
```
DELETE http://localhost:9104/api/produits/5 200 (OK)
✅ Produit supprimé avec succès
```

## 🎯 Prochaines Étapes

1. **Regardez les logs backend** pour l'erreur exacte
2. **Identifiez la cause** (contraintes, méthode manquante, etc.)
3. **Appliquez la solution** appropriée
4. **Testez à nouveau** depuis Angular

Le frontend fonctionne parfaitement maintenant ! 🚀