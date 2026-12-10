// =============================================
// Types globaux de l'application
// =============================================

export type UserRole = "CLIENT" | "AGENT" | "ADMIN";

export interface User {
  id: string;
  nom: string;
  prenoms: string;
  email: string;
  telephone?: string;
  password_hash: string;
  role: UserRole;
  is_active: boolean;
  email_verified: boolean;
  created_at: Date;
  updated_at: Date;
}

export type OffrePublicCible =
  | "particuliers"
  | "salariés"
  | "entrepreneurs"
  | "entreprises";

export interface Offre {
  id: string;
  nom: string;
  description?: string;
  public_cible?: OffrePublicCible;
  montant_min: number;
  montant_max: number;
  duree_min_mois: number;
  duree_max_mois: number;
  taux_interet?: number;
  frais?: string;
  conditions_eligibilite?: string;
  pieces_requises?: string[];
  is_published: boolean;
  ordre: number;
  created_at: Date;
  updated_at: Date;
}

export type DemandeStatut =
  | "brouillon"
  | "soumis"
  | "en_etude"
  | "pieces_requises"
  | "accepte"
  | "refuse";

export interface Demande {
  id: string;
  reference: string;
  user_id: string;
  offre_id?: string;
  nom: string;
  prenoms: string;
  email: string;
  telephone?: string;
  date_naissance?: Date;
  adresse?: string;
  situation_pro?: string;
  type_activite?: string;
  employeur?: string;
  revenus_mensuels?: number;
  charges_mensuelles?: number;
  montant_demande: number;
  duree_mois: number;
  objet_pret?: string;
  informations_complementaires?: string;
  statut: DemandeStatut;
  decision_date?: Date;
  decision_commentaire?: string;
  montant_accorde?: number;
  taux_applique?: number;
  consentement_donnees: boolean;
  exactitude_confirmee: boolean;
  created_at: Date;
  updated_at: Date;
  // Joins
  offre_nom?: string;
  user_nom?: string;
  user_prenoms?: string;
}

export interface Document {
  id: string;
  demande_id: string;
  user_id: string;
  nom_fichier: string;
  nom_original: string;
  type_document?: string;
  mime_type?: string;
  taille_octets?: number;
  chemin_fichier: string;
  created_at: Date;
}

export interface Notification {
  id: string;
  user_id: string;
  demande_id?: string;
  titre: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  lu: boolean;
  created_at: Date;
}

export interface Message {
  id: string;
  demande_id?: string;
  expediteur_id: string;
  destinataire_id: string;
  contenu: string;
  lu: boolean;
  created_at: Date;
}

export interface Temoignage {
  id: string;
  user_id?: string;
  nom_auteur: string;
  contenu: string;
  note?: number;
  statut: "en_attente" | "approuve" | "refuse";
  admin_commentaire?: string;
  created_at: Date;
}

export interface Pret {
  id: string;
  demande_id: string;
  user_id: string;
  reference: string;
  montant: number;
  taux_interet: number;
  duree_mois: number;
  mensualite: number;
  date_debut: Date;
  date_fin: Date;
  statut: "actif" | "solde" | "retard" | "contentieux";
  created_at: Date;
}

export interface Echeance {
  id: string;
  pret_id: string;
  numero: number;
  date_echeance: Date;
  montant_capital: number;
  montant_interet: number;
  montant_total: number;
  date_paiement?: Date;
  montant_paye?: number;
  statut: "en_attente" | "paye" | "retard";
  created_at: Date;
}

export interface MessageContact {
  id: string;
  nom: string;
  email: string;
  telephone?: string;
  sujet?: string;
  message: string;
  lu: boolean;
  repondu: boolean;
  created_at: Date;
}

export interface Parametre {
  id: string;
  cle: string;
  valeur?: string;
  description?: string;
  updated_at: Date;
}

// =============================================
// Types pour les Server Actions (réponses)
// =============================================

export interface ActionResult<T = unknown> {
  success: boolean;
  message?: string;
  error?: string;
  data?: T;
}

// =============================================
// Types pour les sessions NextAuth
// =============================================
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
    };
  }
}
