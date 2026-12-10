"use server";

import { query } from "@/lib/db";
import { offreSchema } from "@/lib/validations";
import { requireAdmin } from "@/lib/auth-guards";
import type { ActionResult, Offre } from "@/lib/types";
import { revalidatePath } from "next/cache";

// =============================================
// RÉCUPÉRER TOUTES LES OFFRES PUBLIÉES (public)
// =============================================
export async function getOffresPubliees(): Promise<Offre[]> {
  const rows = await query<Offre>(
    `SELECT * FROM offres WHERE is_published = true ORDER BY ordre ASC, nom ASC`
  );
  return rows;
}

// =============================================
// RÉCUPÉRER TOUTES LES OFFRES (admin)
// =============================================
export async function getAllOffres(): Promise<Offre[]> {
  await requireAdmin();
  const rows = await query<Offre>(
    `SELECT * FROM offres ORDER BY ordre ASC, nom ASC`
  );
  return rows;
}

// =============================================
// RÉCUPÉRER UNE OFFRE PAR ID
// =============================================
export async function getOffreById(id: string): Promise<Offre | null> {
  const rows = await query<Offre>(
    `SELECT * FROM offres WHERE id = $1`,
    [id]
  );
  return rows[0] ?? null;
}

// =============================================
// CRÉER UNE OFFRE
// =============================================
export async function creerOffre(
  formData: FormData
): Promise<ActionResult<Offre>> {
  await requireAdmin();

  const raw = {
    nom: formData.get("nom"),
    description: formData.get("description") || undefined,
    public_cible: formData.get("public_cible") || undefined,
    montant_min: formData.get("montant_min"),
    montant_max: formData.get("montant_max"),
    duree_min_mois: formData.get("duree_min_mois"),
    duree_max_mois: formData.get("duree_max_mois"),
    taux_interet: formData.get("taux_interet") || undefined,
    frais: formData.get("frais") || undefined,
    conditions_eligibilite: formData.get("conditions_eligibilite") || undefined,
    pieces_requises: formData.getAll("pieces_requises"),
    is_published: formData.get("is_published") === "true",
    ordre: formData.get("ordre") || 0,
  };

  const parsed = offreSchema.safeParse(raw);
  if (!parsed.success) {
    const errors = parsed.error.issues.map((e) => e.message).join(", ");
    return { success: false, error: errors };
  }

  const d = parsed.data;
  const rows = await query<Offre>(
    `INSERT INTO offres (nom, description, public_cible, montant_min, montant_max,
      duree_min_mois, duree_max_mois, taux_interet, frais, conditions_eligibilite,
      pieces_requises, is_published, ordre)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
     RETURNING *`,
    [
      d.nom, d.description || null, d.public_cible || null,
      d.montant_min, d.montant_max, d.duree_min_mois, d.duree_max_mois,
      d.taux_interet ?? null, d.frais || null, d.conditions_eligibilite || null,
      d.pieces_requises || [], d.is_published, d.ordre,
    ]
  );

  revalidatePath("/offres");
  revalidatePath("/admin/offres");

  return { success: true, data: rows[0], message: "Offre créée avec succès" };
}

// =============================================
// MODIFIER UNE OFFRE
// =============================================
export async function modifierOffre(
  id: string,
  formData: FormData
): Promise<ActionResult<Offre>> {
  await requireAdmin();

  const raw = {
    nom: formData.get("nom"),
    description: formData.get("description") || undefined,
    public_cible: formData.get("public_cible") || undefined,
    montant_min: formData.get("montant_min"),
    montant_max: formData.get("montant_max"),
    duree_min_mois: formData.get("duree_min_mois"),
    duree_max_mois: formData.get("duree_max_mois"),
    taux_interet: formData.get("taux_interet") || undefined,
    frais: formData.get("frais") || undefined,
    conditions_eligibilite: formData.get("conditions_eligibilite") || undefined,
    pieces_requises: formData.getAll("pieces_requises"),
    is_published: formData.get("is_published") === "true",
    ordre: formData.get("ordre") || 0,
  };

  const parsed = offreSchema.safeParse(raw);
  if (!parsed.success) {
    const errors = parsed.error.issues.map((e) => e.message).join(", ");
    return { success: false, error: errors };
  }

  const d = parsed.data;
  const rows = await query<Offre>(
    `UPDATE offres SET nom=$1, description=$2, public_cible=$3, montant_min=$4,
      montant_max=$5, duree_min_mois=$6, duree_max_mois=$7, taux_interet=$8,
      frais=$9, conditions_eligibilite=$10, pieces_requises=$11, is_published=$12,
      ordre=$13, updated_at=NOW()
     WHERE id=$14 RETURNING *`,
    [
      d.nom, d.description || null, d.public_cible || null,
      d.montant_min, d.montant_max, d.duree_min_mois, d.duree_max_mois,
      d.taux_interet ?? null, d.frais || null, d.conditions_eligibilite || null,
      d.pieces_requises || [], d.is_published, d.ordre, id,
    ]
  );

  revalidatePath("/offres");
  revalidatePath("/admin/offres");

  return { success: true, data: rows[0], message: "Offre modifiée avec succès" };
}

// =============================================
// BASCULER PUBLICATION D'UNE OFFRE
// =============================================
export async function togglePublicationOffre(
  id: string
): Promise<ActionResult> {
  await requireAdmin();
  await query(
    `UPDATE offres SET is_published = NOT is_published, updated_at=NOW() WHERE id=$1`,
    [id]
  );
  revalidatePath("/offres");
  revalidatePath("/admin/offres");
  return { success: true };
}

// =============================================
// SUPPRIMER UNE OFFRE
// =============================================
export async function supprimerOffre(id: string): Promise<ActionResult> {
  await requireAdmin();
  await query(`DELETE FROM offres WHERE id=$1`, [id]);
  revalidatePath("/offres");
  revalidatePath("/admin/offres");
  return { success: true, message: "Offre supprimée" };
}
