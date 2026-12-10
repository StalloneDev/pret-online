"use server";

import bcrypt from "bcryptjs";
import { signIn, signOut } from "@/lib/auth";
import { query } from "@/lib/db";
import { inscriptionSchema, connexionSchema } from "@/lib/validations";
import type { ActionResult } from "@/lib/types";
import { AuthError } from "next-auth";

// =============================================
// INSCRIPTION
// =============================================
export async function inscrireUtilisateur(
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    nom: formData.get("nom"),
    prenoms: formData.get("prenoms"),
    email: formData.get("email"),
    telephone: formData.get("telephone") || undefined,
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const parsed = inscriptionSchema.safeParse(raw);
  if (!parsed.success) {
    const errors = parsed.error.issues.map((e) => e.message).join(", ");
    return { success: false, error: errors };
  }

  const { nom, prenoms, email, telephone, password } = parsed.data;

  // Vérifier si l'email existe déjà
  const existing = await query(
    "SELECT id FROM users WHERE email = $1",
    [email]
  );
  if (existing.length > 0) {
    return { success: false, error: "Cette adresse e-mail est déjà utilisée" };
  }

  // Hasher le mot de passe
  const password_hash = await bcrypt.hash(password, 12);

  // Créer l'utilisateur
  await query(
    `INSERT INTO users (nom, prenoms, email, telephone, password_hash, role)
     VALUES ($1, $2, $3, $4, $5, 'CLIENT')`,
    [nom, prenoms, email, telephone || null, password_hash]
  );

  return { success: true, message: "Compte créé avec succès !" };
}

// =============================================
// CONNEXION
// =============================================
export async function connecterUtilisateur(
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const parsed = connexionSchema.safeParse(raw);
  if (!parsed.success) {
    const errors = parsed.error.issues.map((e) => e.message).join(", ");
    return { success: false, error: errors };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { success: false, error: "Email ou mot de passe incorrect" };
        default:
          return { success: false, error: "Une erreur s'est produite" };
      }
    }
    throw error;
  }
}

// =============================================
// DÉCONNEXION
// =============================================
export async function deconnecterUtilisateur(): Promise<void> {
  await signOut({ redirectTo: "/" });
}

// =============================================
// CRÉER UN ADMIN INITIAL (à usage unique)
// =============================================
export async function creerAdmin(
  nom: string,
  prenoms: string,
  email: string,
  password: string
): Promise<ActionResult> {
  const existing = await query(
    "SELECT id FROM users WHERE role = 'ADMIN' LIMIT 1"
  );
  if (existing.length > 0) {
    return { success: false, error: "Un administrateur existe déjà" };
  }

  const password_hash = await bcrypt.hash(password, 12);

  await query(
    `INSERT INTO users (nom, prenoms, email, password_hash, role, email_verified, is_active)
     VALUES ($1, $2, $3, $4, 'ADMIN', true, true)`,
    [nom, prenoms, email, password_hash]
  );

  return { success: true, message: "Administrateur créé avec succès" };
}
