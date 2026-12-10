"use server";

import { query, withTransaction } from "@/lib/db";
import { demandeSchema } from "@/lib/validations";
import { requireAuth, requireAdmin } from "@/lib/auth-guards";
import { generateReference } from "@/lib/utils";
import type { ActionResult, Demande, DemandeStatut } from "@/lib/types";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import path from "path";
import fs from "fs/promises";

// =============================================
// SOUMETTRE UNE DEMANDE DE PRÊT
// =============================================
export async function soumettreDemandePartielle(
  formData: FormData,
  soumettre = false
): Promise<ActionResult<{ id: string; reference: string }>> {
  const session = await requireAuth();

  const raw = {
    offre_id: formData.get("offre_id") || undefined,
    nom: formData.get("nom"),
    prenoms: formData.get("prenoms"),
    email: formData.get("email"),
    telephone: formData.get("telephone") || undefined,
    date_naissance: formData.get("date_naissance") || undefined,
    adresse: formData.get("adresse") || undefined,
    situation_pro: formData.get("situation_pro") || undefined,
    type_activite: formData.get("type_activite") || undefined,
    employeur: formData.get("employeur") || undefined,
    revenus_mensuels: formData.get("revenus_mensuels") || undefined,
    charges_mensuelles: formData.get("charges_mensuelles") || undefined,
    montant_demande: formData.get("montant_demande"),
    duree_mois: formData.get("duree_mois"),
    objet_pret: formData.get("objet_pret") || undefined,
    informations_complementaires:
      formData.get("informations_complementaires") || undefined,
    consentement_donnees: formData.get("consentement_donnees") === "true",
    exactitude_confirmee: formData.get("exactitude_confirmee") === "true",
  };

  const parsed = demandeSchema.safeParse(raw);
  if (!parsed.success) {
    const errors = parsed.error.issues.map((e) => e.message).join(", ");
    return { success: false, error: errors };
  }

  const d = parsed.data;
  const statut: DemandeStatut = soumettre ? "soumis" : "brouillon";

  // Générer une référence unique
  const countRows = await query<{ count: string }>(
    "SELECT COUNT(*) as count FROM demandes"
  );
  const reference = generateReference("DEM", parseInt(countRows[0].count));

  const rows = await query<{ id: string; reference: string }>(
    `INSERT INTO demandes (
      reference, user_id, offre_id, nom, prenoms, email, telephone,
      date_naissance, adresse, situation_pro, type_activite, employeur,
      revenus_mensuels, charges_mensuelles, montant_demande, duree_mois,
      objet_pret, informations_complementaires, statut,
      consentement_donnees, exactitude_confirmee
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21)
    RETURNING id, reference`,
    [
      reference, session.user.id, d.offre_id || null,
      d.nom, d.prenoms, d.email, d.telephone || null,
      d.date_naissance || null, d.adresse || null,
      d.situation_pro || null, d.type_activite || null, d.employeur || null,
      d.revenus_mensuels ?? null, d.charges_mensuelles ?? null,
      d.montant_demande, d.duree_mois,
      d.objet_pret || null, d.informations_complementaires || null,
      statut, d.consentement_donnees, d.exactitude_confirmee,
    ]
  );

  // Notification si soumis
  if (soumettre) {
    await query(
      `INSERT INTO notifications (user_id, demande_id, titre, message, type)
       VALUES ($1, $2, $3, $4, 'success')`,
      [
        session.user.id,
        rows[0].id,
        "Demande soumise",
        `Votre demande ${reference} a bien été soumise. Nous l'étudierons dans les plus brefs délais.`,
      ]
    );
  }

  revalidatePath("/espace/demandes");
  revalidatePath("/admin/demandes");

  return {
    success: true,
    data: rows[0],
    message: soumettre
      ? "Votre demande a été soumise avec succès !"
      : "Brouillon sauvegardé",
  };
}

// =============================================
// UPLOADER DES DOCUMENTS POUR UNE DEMANDE
// =============================================
export async function uploaderDocuments(
  demandeId: string,
  formData: FormData
): Promise<ActionResult> {
  const session = await requireAuth();

  // Vérifier que la demande appartient à l'utilisateur
  const demandes = await query<Demande>(
    "SELECT id, user_id FROM demandes WHERE id=$1 AND user_id=$2",
    [demandeId, session.user.id]
  );
  if (demandes.length === 0) {
    return { success: false, error: "Demande introuvable" };
  }

  const uploadDir = path.join(process.cwd(), "public", "uploads", demandeId);
  await fs.mkdir(uploadDir, { recursive: true });

  const files = formData.getAll("fichiers") as File[];
  const typeDocument = formData.get("type_document") as string;

  for (const file of files) {
    if (!(file instanceof File) || file.size === 0) continue;

    const extension = path.extname(file.name);
    const nomFichier = `${Date.now()}-${Math.random().toString(36).slice(2)}${extension}`;
    const cheminFichier = path.join(uploadDir, nomFichier);

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(cheminFichier, buffer);

    await query(
      `INSERT INTO documents (demande_id, user_id, nom_fichier, nom_original, type_document, mime_type, taille_octets, chemin_fichier)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        demandeId, session.user.id, nomFichier, file.name,
        typeDocument || null, file.type, file.size,
        `/uploads/${demandeId}/${nomFichier}`,
      ]
    );
  }

  revalidatePath(`/espace/demandes/${demandeId}`);
  return { success: true, message: "Documents uploadés avec succès" };
}

// =============================================
// MES DEMANDES (client)
// =============================================
export async function getMesDemandes(): Promise<Demande[]> {
  const session = await requireAuth();
  const rows = await query<Demande>(
    `SELECT d.*, o.nom as offre_nom
     FROM demandes d
     LEFT JOIN offres o ON d.offre_id = o.id
     WHERE d.user_id = $1
     ORDER BY d.created_at DESC`,
    [session.user.id]
  );
  return rows;
}

// =============================================
// UNE DEMANDE PAR ID (client ou admin)
// =============================================
export async function getDemandeById(id: string): Promise<Demande | null> {
  const session = await auth();
  if (!session?.user) return null;

  const isAdmin = ["ADMIN", "AGENT"].includes(session.user.role);

  const rows = await query<Demande>(
    `SELECT d.*, o.nom as offre_nom, u.nom as user_nom, u.prenoms as user_prenoms
     FROM demandes d
     LEFT JOIN offres o ON d.offre_id = o.id
     LEFT JOIN users u ON d.user_id = u.id
     WHERE d.id = $1 ${isAdmin ? "" : "AND d.user_id = $2"}`,
    isAdmin ? [id] : [id, session.user.id]
  );
  return rows[0] ?? null;
}

// =============================================
// TOUTES LES DEMANDES (admin)
// =============================================
export async function getAllDemandes(statut?: string): Promise<Demande[]> {
  await requireAdmin();
  const rows = await query<Demande>(
    `SELECT d.*, o.nom as offre_nom, u.nom as user_nom, u.prenoms as user_prenoms
     FROM demandes d
     LEFT JOIN offres o ON d.offre_id = o.id
     LEFT JOIN users u ON d.user_id = u.id
     ${statut ? "WHERE d.statut = $1" : ""}
     ORDER BY d.created_at DESC`,
    statut ? [statut] : []
  );
  return rows;
}

// =============================================
// CHANGER LE STATUT D'UNE DEMANDE (admin)
// =============================================
export async function changerStatutDemande(
  id: string,
  statut: DemandeStatut,
  commentaire?: string,
  montantAccorde?: number,
  tauxApplique?: number
): Promise<ActionResult> {
  await requireAdmin();

  await query(
    `UPDATE demandes
     SET statut=$1, decision_date=NOW(), decision_commentaire=$2,
         montant_accorde=$3, taux_applique=$4, updated_at=NOW()
     WHERE id=$5`,
    [statut, commentaire || null, montantAccorde || null, tauxApplique || null, id]
  );

  // Récupérer la demande pour notifier l'utilisateur
  const demandes = await query<{ user_id: string; reference: string }>(
    "SELECT user_id, reference FROM demandes WHERE id=$1",
    [id]
  );

  if (demandes[0]) {
    const labels: Record<string, string> = {
      en_etude: "Votre dossier est en cours d'étude",
      pieces_requises: "Des pièces complémentaires sont requises",
      accepte: "Félicitations ! Votre demande a été acceptée",
      refuse: "Votre demande n'a pas pu être acceptée",
    };

    const types: Record<string, string> = {
      en_etude: "info",
      pieces_requises: "warning",
      accepte: "success",
      refuse: "error",
    };

    if (labels[statut]) {
      await query(
        `INSERT INTO notifications (user_id, demande_id, titre, message, type)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          demandes[0].user_id, id,
          `Dossier ${demandes[0].reference}`,
          labels[statut],
          types[statut] || "info",
        ]
      );
    }
  }

  revalidatePath("/admin/demandes");
  revalidatePath("/espace/demandes");
  return { success: true, message: "Statut mis à jour" };
}

// =============================================
// STATS DASHBOARD ADMIN
// =============================================
export async function getStatsDashboard() {
  await requireAdmin();

  const [clients, demandes, pretActifs] = await Promise.all([
    query<{ count: string }>("SELECT COUNT(*) as count FROM users WHERE role='CLIENT'"),
    query<{ statut: string; count: string }>(
      "SELECT statut, COUNT(*) as count FROM demandes GROUP BY statut"
    ),
    query<{ count: string }>("SELECT COUNT(*) as count FROM prets WHERE statut='actif'"),
  ]);

  const demandesParStatut = Object.fromEntries(
    demandes.map((d) => [d.statut, parseInt(d.count)])
  );

  return {
    totalClients: parseInt(clients[0]?.count ?? "0"),
    totalDemandes: demandes.reduce((sum, d) => sum + parseInt(d.count), 0),
    demandesParStatut,
    pretActifs: parseInt(pretActifs[0]?.count ?? "0"),
  };
}
