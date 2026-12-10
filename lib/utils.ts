import type { UserRole } from "@/lib/types";

/**
 * Vérifie si l'utilisateur a le rôle requis
 */
export function hasRole(userRole: string, requiredRole: UserRole): boolean {
  if (requiredRole === "CLIENT") return true;
  if (requiredRole === "AGENT") return userRole === "AGENT" || userRole === "ADMIN";
  if (requiredRole === "ADMIN") return userRole === "ADMIN";
  return false;
}

/**
 * Génère une référence unique pour une demande
 * ex: DEM-2024-000123
 */
export function generateReference(prefix: string, count: number): string {
  const year = new Date().getFullYear();
  const num = String(count + 1).padStart(6, "0");
  return `${prefix}-${year}-${num}`;
}

/**
 * Calcule la mensualité d'un prêt (formule d'amortissement classique)
 */
export function calculerMensualite(
  montant: number,
  duree_mois: number,
  taux_annuel_pct: number
): {
  mensualite: number;
  total_interet: number;
  cout_total: number;
} {
  if (taux_annuel_pct === 0) {
    const mensualite = montant / duree_mois;
    return { mensualite, total_interet: 0, cout_total: montant };
  }

  const taux_mensuel = taux_annuel_pct / 100 / 12;
  const mensualite =
    (montant * taux_mensuel * Math.pow(1 + taux_mensuel, duree_mois)) /
    (Math.pow(1 + taux_mensuel, duree_mois) - 1);
  const cout_total = mensualite * duree_mois;
  const total_interet = cout_total - montant;

  return {
    mensualite: Math.round(mensualite * 100) / 100,
    total_interet: Math.round(total_interet * 100) / 100,
    cout_total: Math.round(cout_total * 100) / 100,
  };
}

/**
 * Formate un montant en monnaie locale
 */
export function formatMontant(montant: number, devise = "FCFA"): string {
  return (
    new Intl.NumberFormat("fr-FR", {
      style: "decimal",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(montant) + (devise ? ` ${devise}` : "")
  );
}

/**
 * Labels des statuts de demande
 */
export const STATUT_LABELS: Record<string, { label: string; color: string }> = {
  brouillon: { label: "Brouillon", color: "gray" },
  soumis: { label: "Soumis", color: "blue" },
  en_etude: { label: "En étude", color: "yellow" },
  pieces_requises: { label: "Pièces requises", color: "orange" },
  accepte: { label: "Accepté", color: "green" },
  refuse: { label: "Refusé", color: "red" },
};
