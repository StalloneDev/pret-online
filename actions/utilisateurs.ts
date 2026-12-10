"use server";

import { query } from "@/lib/db";
import { requireAuth, requireAdmin } from "@/lib/auth-guards";
import { profilSchema, changePasswordSchema } from "@/lib/validations";
import bcrypt from "bcryptjs";
import type { ActionResult, User } from "@/lib/types";
import { revalidatePath } from "next/cache";

// =============================================
// MON PROFIL
// =============================================
export async function getMonProfil(): Promise<User | null> {
  const session = await requireAuth();
  const rows = await query<User>(
    "SELECT id, nom, prenoms, email, telephone, role, is_active, email_verified, created_at FROM users WHERE id=$1",
    [session.user.id]
  );
  return rows[0] ?? null;
}

// =============================================
// METTRE À JOUR MON PROFIL
// =============================================
export async function mettreAJourProfil(
  formData: FormData
): Promise<ActionResult> {
  const session = await requireAuth();

  const raw = {
    nom: formData.get("nom"),
    prenoms: formData.get("prenoms"),
    telephone: formData.get("telephone") || undefined,
  };

  const parsed = profilSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message };
  }

  await query(
    "UPDATE users SET nom=$1, prenoms=$2, telephone=$3, updated_at=NOW() WHERE id=$4",
    [parsed.data.nom, parsed.data.prenoms, parsed.data.telephone || null, session.user.id]
  );

  revalidatePath("/espace/profil");
  return { success: true, message: "Profil mis à jour avec succès" };
}

// =============================================
// CHANGER MON MOT DE PASSE
// =============================================
export async function changerMotDePasse(
  formData: FormData
): Promise<ActionResult> {
  const session = await requireAuth();

  const raw = {
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const parsed = changePasswordSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message };
  }

  const users = await query<User>(
    "SELECT password_hash FROM users WHERE id=$1",
    [session.user.id]
  );
  if (!users[0]) return { success: false, error: "Utilisateur introuvable" };

  const match = await bcrypt.compare(parsed.data.currentPassword, users[0].password_hash);
  if (!match) {
    return { success: false, error: "Mot de passe actuel incorrect" };
  }

  const newHash = await bcrypt.hash(parsed.data.newPassword, 12);
  await query(
    "UPDATE users SET password_hash=$1, updated_at=NOW() WHERE id=$2",
    [newHash, session.user.id]
  );

  return { success: true, message: "Mot de passe modifié avec succès" };
}

// =============================================
// MES NOTIFICATIONS
// =============================================
export async function getMesNotifications() {
  const session = await requireAuth();
  const rows = await query(
    `SELECT * FROM notifications WHERE user_id=$1 ORDER BY created_at DESC LIMIT 20`,
    [session.user.id]
  );
  return rows;
}

// =============================================
// MARQUER UNE NOTIFICATION LUE
// =============================================
export async function marquerNotificationLue(id: string): Promise<ActionResult> {
  const session = await requireAuth();
  await query(
    "UPDATE notifications SET lu=true WHERE id=$1 AND user_id=$2",
    [id, session.user.id]
  );
  revalidatePath("/espace");
  return { success: true };
}

// =============================================
// ADMIN: TOUS LES UTILISATEURS
// =============================================
export async function getAllUtilisateurs(): Promise<User[]> {
  await requireAdmin();
  const rows = await query<User>(
    `SELECT id, nom, prenoms, email, telephone, role, is_active, email_verified, created_at
     FROM users ORDER BY created_at DESC`
  );
  return rows;
}

// =============================================
// ADMIN: ACTIVER/DÉSACTIVER UN UTILISATEUR
// =============================================
export async function toggleUtilisateurActif(id: string): Promise<ActionResult> {
  await requireAdmin();
  await query(
    "UPDATE users SET is_active = NOT is_active, updated_at=NOW() WHERE id=$1",
    [id]
  );
  revalidatePath("/admin/utilisateurs");
  return { success: true };
}

// =============================================
// ADMIN: CHANGER LE RÔLE D'UN UTILISATEUR
// =============================================
export async function changerRoleUtilisateur(
  id: string,
  role: "CLIENT" | "AGENT" | "ADMIN"
): Promise<ActionResult> {
  await requireAdmin();
  await query(
    "UPDATE users SET role=$1, updated_at=NOW() WHERE id=$2",
    [role, id]
  );
  revalidatePath("/admin/utilisateurs");
  return { success: true, message: "Rôle mis à jour" };
}
