# 🛒 Nouveau Système de Commandes avec Validation Admin

## 📋 Modifications Backend Nécessaires

### 1. Ajouter l'enum StatutCommande

```java
package com.project.api.model;

public enum StatutCommande {
    EN_ATTENTE,    // Commande créée, en attente de validation admin
    ACCEPTEE,      // Commande acceptée par l'admin
    REFUSEE,       // Commande refusée par l'admin
    LIVREE         // Commande livrée (optionnel)
}
```

### 2. Ajouter l'enum ModePaiement

```java
package com.project.api.model;

public enum ModePaiement {
    EN_LIGNE,      // Paiement en ligne
    SUR_PLACE      // Paiement sur place à la livraison
}
```

### 3. Modifier l'entité Commande

```java
@Entity
public class Commande {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idCommande;
    
    private Double total;
    private Double remise;
    private Double totalFinal;
    private LocalDateTime dateCmd;
    
    // NOUVEAUX CHAMPS
    @Enumerated(EnumType.STRING)
    private StatutCommande statut = StatutCommande.EN_ATTENTE;
    
    @Enumerated(EnumType.STRING)
    private ModePaiement modePaiement;
    
    private String adresseLivraison;
    private String telephone;
    private String commentaire;
    
    @ManyToOne
    private User user;
    
    @OneToMany(mappedBy = "commande", cascade = CascadeType.ALL)
    private List<LigneCommande> lignes;
    
    // Getters et Setters
}
```

### 4. Endpoints Backend

#### A. Créer une commande (User)
```
POST /api/commandes/create
Body: {
  "adresseLivraison": "123 Rue Example",
  "telephone": "0612345678",
  "modePaiement": "EN_LIGNE",
  "commentaire": "Livraison après 18h"
}
```

#### B. Voir mes commandes (User)
```
GET /api/commandes/mes-commandes
Response: Liste des commandes avec leur statut
```

#### C. Voir toutes les commandes (Admin)
```
GET /api/admin/commandes
Response: Toutes les commandes de tous les users
```

#### D. Accepter une commande (Admin)
```
PUT /api/admin/commandes/{id}/accepter
```

#### E. Refuser une commande (Admin)
```
PUT /api/admin/commandes/{id}/refuser
Body: {
  "motifRefus": "Stock insuffisant"
}
```
