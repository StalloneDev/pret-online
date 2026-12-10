"use server";

import { query } from "@/lib/db";
import { contactSchema, temoignageSchema } from "@/lib/validations";
import { requireAuth } from "@/lib/auth-guards";
import type { ActionResult, Temoignage } from "@/lib/types";
import { revalidatePath } from "next/cache";

// =============================================
// SOUMETTRE UN MESSAGE DE CONTACT
// =============================================
export async function soumettreContact(
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    nom: formData.get("nom"),
    email: formData.get("email"),
    telephone: formData.get("telephone") || undefined,
    sujet: formData.get("sujet") || undefined,
    message: formData.get("message"),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message };
  }

  await query(
    `INSERT INTO messages_contact (nom, email, telephone, sujet, message)
     VALUES ($1, $2, $3, $4, $5)`,
    [
      parsed.data.nom,
      parsed.data.email,
      parsed.data.telephone || null,
      parsed.data.sujet || null,
      parsed.data.message,
    ]
  );

  return { success: true, message: "Votre message a bien été envoyé !" };
}

// =============================================
// SOUMETTRE UN TÉMOIGNAGE
// =============================================
export async function soumettreTemoingnage(
  formData: FormData
): Promise<ActionResult> {
  const session = await requireAuth();

  const raw = {
    nom_auteur: formData.get("nom_auteur"),
    contenu: formData.get("contenu"),
    note: formData.get("note") || undefined,
  };

  const parsed = temoignageSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message };
  }

  await query(
    `INSERT INTO temoignages (user_id, nom_auteur, contenu, note, statut)
     VALUES ($1, $2, $3, $4, 'en_attente')`,
    [
      session.user.id,
      parsed.data.nom_auteur,
      parsed.data.contenu,
      parsed.data.note || null,
    ]
  );

  revalidatePath("/temoignages");
  return {
    success: true,
    message: "Votre témoignage a été soumis et sera publié après modération.",
  };
}

// =============================================
// RÉCUPÉRER LES TÉMOIGNAGES APPROUVÉS
// =============================================
export async function getTemoignagesApprouves(): Promise<Temoignage[]> {
  const rows = await query<Temoignage>(
    `SELECT * FROM temoignages WHERE statut = 'approuve' ORDER BY created_at DESC`
  );
  return rows;
}

// =============================================
// ADMIN: TOUS LES TÉMOIGNAGES
// =============================================
export async function getAllTemoignages(): Promise<Temoignage[]> {
  const rows = await query<Temoignage>(
    `SELECT * FROM temoignages ORDER BY created_at DESC`
  );
  return rows;
}

// =============================================
// ADMIN: MODÉRER UN TÉMOIGNAGE
// =============================================
export async function modererTemoignage(
  id: string,
  statut: "approuve" | "refuse",
  commentaire?: string
): Promise<ActionResult> {
  await query(
    `UPDATE temoignages SET statut=$1, admin_commentaire=$2 WHERE id=$3`,
    [statut, commentaire || null, id]
  );
  revalidatePath("/temoignages");
  revalidatePath("/admin/temoignages");
  return { success: true };
}

// =============================================
// ADMIN: MESSAGES DE CONTACT
// =============================================
export async function getMessagesContact() {
  const rows = await query(
    `SELECT * FROM messages_contact ORDER BY created_at DESC`
  );
  return rows;
}

export async function marquerMessageLu(id: string): Promise<ActionResult> {
  await query("UPDATE messages_contact SET lu=true WHERE id=$1", [id]);
  revalidatePath("/admin/messages");
  return { success: true };
}
