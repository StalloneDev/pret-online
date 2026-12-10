import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

/**
 * Récupère la session courante ou redirige vers /connexion
 */
export async function requireAuth() {
  const session = await auth();
  if (!session?.user) {
    redirect("/connexion");
  }
  return session;
}

/**
 * Exige un rôle ADMIN ou AGENT
 */
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) redirect("/connexion");
  if (session.user.role !== "ADMIN" && session.user.role !== "AGENT") {
    redirect("/espace");
  }
  return session;
}

/**
 * Exige exclusivement le rôle ADMIN
 */
export async function requireSuperAdmin() {
  const session = await auth();
  if (!session?.user) redirect("/connexion");
  if (session.user.role !== "ADMIN") {
    redirect("/espace");
  }
  return session;
}
