import { z } from "zod";

// =============================================
// Validation: Inscription
// =============================================
export const inscriptionSchema = z.object({
  nom: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  prenoms: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  email: z.string().email("Adresse e-mail invalide"),
  telephone: z.string().optional(),
  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
    .regex(/[A-Z]/, "Le mot de passe doit contenir au moins une majuscule")
    .regex(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});

export type InscriptionData = z.infer<typeof inscriptionSchema>;

// =============================================
// Validation: Connexion
// =============================================
export const connexionSchema = z.object({
  email: z.string().email("Adresse e-mail invalide"),
  password: z.string().min(1, "Le mot de passe est requis"),
});

export type ConnexionData = z.infer<typeof connexionSchema>;

// =============================================
// Validation: Offre de prêt
// =============================================
export const offreSchema = z.object({
  nom: z.string().min(3, "Le nom doit contenir au moins 3 caractères"),
  description: z.string().optional(),
  public_cible: z
    .enum(["particuliers", "salariés", "entrepreneurs", "entreprises"])
    .optional(),
  montant_min: z.coerce
    .number()
    .positive("Le montant minimum doit être positif"),
  montant_max: z.coerce
    .number()
    .positive("Le montant maximum doit être positif"),
  duree_min_mois: z.coerce
    .number()
    .int()
    .positive("La durée minimum doit être positive"),
  duree_max_mois: z.coerce
    .number()
    .int()
    .positive("La durée maximum doit être positive"),
  taux_interet: z.coerce.number().min(0).max(1).optional(),
  frais: z.string().optional(),
  conditions_eligibilite: z.string().optional(),
  pieces_requises: z.array(z.string()).optional(),
  is_published: z.boolean().default(false),
  ordre: z.coerce.number().int().default(0),
}).refine((data) => data.montant_max >= data.montant_min, {
  message: "Le montant maximum doit être supérieur au montant minimum",
  path: ["montant_max"],
}).refine((data) => data.duree_max_mois >= data.duree_min_mois, {
  message: "La durée maximum doit être supérieure à la durée minimum",
  path: ["duree_max_mois"],
});

export type OffreData = z.infer<typeof offreSchema>;

// =============================================
// Validation: Demande de prêt
// =============================================
export const demandeSchema = z.object({
  offre_id: z.string().uuid().optional(),
  nom: z.string().min(2, "Le nom est requis"),
  prenoms: z.string().min(2, "Le prénom est requis"),
  email: z.string().email("Email invalide"),
  telephone: z.string().optional(),
  date_naissance: z.string().optional(),
  adresse: z.string().optional(),
  situation_pro: z.string().optional(),
  type_activite: z.string().optional(),
  employeur: z.string().optional(),
  revenus_mensuels: z.coerce.number().min(0).optional(),
  charges_mensuelles: z.coerce.number().min(0).optional(),
  montant_demande: z.coerce
    .number()
    .positive("Le montant doit être positif"),
  duree_mois: z.coerce
    .number()
    .int()
    .positive("La durée doit être positive"),
  objet_pret: z.string().optional(),
  informations_complementaires: z.string().optional(),
  consentement_donnees: z.boolean().refine((v) => v === true, {
    message: "Vous devez accepter le traitement des données",
  }),
  exactitude_confirmee: z.boolean().refine((v) => v === true, {
    message: "Vous devez confirmer l'exactitude des informations",
  }),
});

export type DemandeData = z.infer<typeof demandeSchema>;

// =============================================
// Validation: Simulateur
// =============================================
export const simulateurSchema = z.object({
  montant: z.coerce.number().positive("Le montant doit être positif"),
  duree_mois: z.coerce
    .number()
    .int()
    .positive("La durée doit être positive"),
  taux_annuel: z.coerce
    .number()
    .min(0)
    .max(100, "Le taux doit être inférieur à 100%"),
});

export type SimulateurData = z.infer<typeof simulateurSchema>;

// =============================================
// Validation: Message de contact
// =============================================
export const contactSchema = z.object({
  nom: z.string().min(2, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  telephone: z.string().optional(),
  sujet: z.string().optional(),
  message: z
    .string()
    .min(10, "Le message doit contenir au moins 10 caractères"),
});

export type ContactData = z.infer<typeof contactSchema>;

// =============================================
// Validation: Témoignage
// =============================================
export const temoignageSchema = z.object({
  nom_auteur: z.string().min(2, "Le nom est requis"),
  contenu: z
    .string()
    .min(20, "Le témoignage doit contenir au moins 20 caractères"),
  note: z.coerce.number().int().min(1).max(5).optional(),
});

export type TemoignageData = z.infer<typeof temoignageSchema>;

// =============================================
// Validation: Profil utilisateur (mise à jour)
// =============================================
export const profilSchema = z.object({
  nom: z.string().min(2, "Le nom est requis"),
  prenoms: z.string().min(2, "Le prénom est requis"),
  telephone: z.string().optional(),
});

export type ProfilData = z.infer<typeof profilSchema>;

// =============================================
// Validation: Changement de mot de passe
// =============================================
export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Le mot de passe actuel est requis"),
  newPassword: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
    .regex(/[A-Z]/, "Doit contenir au moins une majuscule")
    .regex(/[0-9]/, "Doit contenir au moins un chiffre"),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});
