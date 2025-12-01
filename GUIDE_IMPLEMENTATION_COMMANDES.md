# 🛒 Guide Complet - Nouveau Système de Commandes

## 📋 Vue d'ensemble

**Ancien système** : Panier → Commande créée automatiquement
**Nouveau système** : Panier → Formulaire de commande → Validation Admin → Statut visible

## 🎯 Flux Complet

### Côté Utilisateur
1. Ajoute des produits au panier
2. Clique sur "Passer commande"
3. Remplit le formulaire (adresse, téléphone, mode de paiement)
4. Soumet la commande (statut: EN_ATTENTE)
5. Voit ses commandes avec leur statut

### Côté Admin
1. Voit toutes les commandes en attente
2. Consulte les détails de chaque commande
3. Accepte ou refuse la commande
4. Peut marquer comme livrée

---

## 📦 Fichiers Créés

### Backend Java
- `StatutCommande.java` - Enum des statuts
- `ModePaiement.java` - Enum des modes de paiement
- `CommandeController_UPDATED.java` - Contrôleur user
- `AdminCommandeController.java` - Contrôleur admin

### Frontend Angular
- `interfaces.ts` - Mis à jour avec nouveaux types
- `checkout.component.ts` - Composant de passage de commande

---

## 🔧 Modifications Backend Nécessaires

### 1. Modifier l'entité Commande.java

Ajouter ces champs :
```java
@Enumerated(EnumType.STRING)
private StatutCommande statut = StatutCommande.EN_ATTENTE;

@Enumerated(EnumType.STRING)
private ModePaiement modePaiement;

private String adresseLivraison;
private String telephone;
private String commentaire;
private String motifRefus;
```

### 2. Mettre à jour CommandeService.java

Ajouter ces méthodes :
```java
public Commande createCommandeFromPanier(
    String email, 
    String adresse, 
    String tel, 
    String modePaiement,
    String commentaire
) {
    // Récupérer le panier
    // Créer la commande avec statut EN_ATTENTE
    // Vider le panier
    // Retourner la commande
}

public List<Commande> getCommandesEnAttente() {
    return commandeRepository.findByStatut(StatutCommande.EN_ATTENTE);
}

public Commande accepterCommande(Long id) {
    Commande cmd = commandeRepository.findById(id).orElseThrow();
    cmd.setStatut(StatutCommande.ACCEPTEE);
    return commandeRepository.save(cmd);
}

public Commande refuserCommande(Long id, String motif) {
    Commande cmd = commandeRepository.findById(id).orElseThrow();
    cmd.setStatut(StatutCommande.REFUSEE);
    cmd.setMotifRefus(motif);
    return commandeRepository.save(cmd);
}
```

---

## 🎨 Modifications Frontend Nécessaires

### 1. Créer le composant Checkout

Fichier déjà créé : `checkout.component.ts`

Template HTML à créer : `checkout.component.html`
CSS à créer : `checkout.component.css`

### 2. Mettre à jour le composant Commande

Afficher le statut avec des badges colorés :
- EN_ATTENTE → Badge orange
- ACCEPTEE → Badge vert
- REFUSEE → Badge rouge
- LIVREE → Badge bleu

### 3. Créer un composant Admin pour gérer les commandes

Liste des commandes en attente avec boutons Accepter/Refuser

---

## 🚀 Prochaines Étapes

1. **Backend** :
   - Copier les fichiers Java dans votre projet
   - Modifier l'entité Commande
   - Mettre à jour CommandeService
   - Redémarrer le serveur

2. **Frontend** :
   - Créer les templates HTML/CSS pour checkout
   - Mettre à jour le composant commande
   - Créer le composant admin de gestion
   - Ajouter les routes

3. **Test** :
   - Créer une commande en tant qu'user
   - Valider en tant qu'admin
   - Vérifier les statuts

---

Voulez-vous que je continue avec les templates HTML et CSS ?
