export interface User {
  id: number;
  nom: string;
  email: string;
  password?: string;
  role: 'USER' | 'ADMIN';
}

// Interfaces d'authentification
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  nom: string;
  email: string;
  password: string;
}

// Structure de réponse du backend (utilisateur directement dans response)
export interface AuthResponse {
  token: string;
  id: number;
  nom: string;
  email: string;
  prenom?: string;
  role: 'USER' | 'ADMIN';
  message?: string;
  // Pour compatibilité avec l'ancienne structure
  user?: User;
}

export interface Categorie {
  id_cat: number;
  nom_cat: string;
  produits?: Produit[];
}

export interface Produit {
  // Primary fields (snake_case from DB)
  id_produit?: number;
  libelle: string;
  prix_unitaires?: number;
  image: string;
  description_courte?: string;
  description_longue?: string;
  marque: string;
  type_peau?: string;
  pays_origine?: string;
  hypoallergenique: boolean;
  note: number;
  ingredients: string;
  id_cat?: number;
  
  // Alternative fields (camelCase - might be returned by backend)
  idProduit?: number;
  prix?: number;
  descriptionCourte?: string;
  descriptionLongue?: string;
  typePeau?: string;
  paysOrigine?: string;
  idCat?: number;
  
  categorie?: string | Categorie;  // Peut être une string ou un objet Categorie
}

export interface LignePanier {
  id: number;
  produit: Produit;
  quantite: number;
  sousTotal: number;
}

export interface CodePromo {
  code: string;
  pourcentage: number | null;
  montantFixe: number | null;
  actif: boolean;
}

export interface Panier {
  idPanier: number;
  total: number;
  remise: number;
  totalFinal: number;
  codePromo: CodePromo | null;
  lignes: LignePanier[];
}

export interface LigneCommande {
  id: number;
  produit: Produit;
  quantite: number;
  sousTotal: number;
}

export type StatutCommande = 'EN_ATTENTE' | 'ACCEPTEE' | 'REFUSEE' | 'LIVREE';
export type ModePaiement = 'EN_LIGNE' | 'SUR_PLACE';

export interface Commande {
  idCommande: number;
  total: number;
  remise: number;
  totalFinal: number;
  dateCmd: string;
  statut: StatutCommande;
  modePaiement: ModePaiement;
  adresseLivraison: string;
  telephone: string;
  commentaire?: string;
  motifRefus?: string;
  user?: User;
  lignes: LigneCommande[];
}

export interface CreateCommandeRequest {
  adresseLivraison: string;
  telephone: string;
  modePaiement: ModePaiement;
  commentaire?: string;
}

export interface FavoriResponse {
  id: number;
  produit: Produit;
  dateAjout: string;
}
