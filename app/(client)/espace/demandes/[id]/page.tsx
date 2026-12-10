import { getDemandeById } from "@/actions/demandes";
import { query } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatMontant, STATUT_LABELS } from "@/lib/utils";
import {
  ArrowLeft,
  FileText,
  Calendar,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Upload,
} from "lucide-react";
import ClientDocUpload from "./ClientDocUpload";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DemandeDetailPage({ params }: Props) {
  const { id } = await params;
  const demande = await getDemandeById(id);

  if (!demande) {
    notFound();
  }

  // Documents associés
  const docs = await query<any>(
    "SELECT * FROM documents WHERE demande_id=$1 ORDER BY created_at DESC",
    [demande.id]
  );

  const status = STATUT_LABELS[demande.statut] || { label: demande.statut, color: "gray" };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link
        href="/espace/demandes"
        className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-blue-700"
      >
        <ArrowLeft size={14} />
        Retour à la liste des dossiers
      </Link>

      {/* En-tête du dossier */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-extrabold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">
              {demande.reference}
            </span>
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full ${
                demande.statut === "accepte"
                  ? "bg-green-100 text-green-800"
                  : demande.statut === "refuse"
                  ? "bg-red-100 text-red-800"
                  : demande.statut === "pieces_requises"
                  ? "bg-amber-100 text-amber-800"
                  : "bg-blue-100 text-blue-800"
              }`}
            >
              {status.label}
            </span>
          </div>
          <h1 className="text-xl font-bold text-gray-900 mt-2">
            {demande.offre_nom || "Demande de financement standard"}
          </h1>
          <span className="text-xs text-gray-400">
            Déposé le{" "}
            {new Date(demande.created_at).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>

        <div className="text-right sm:border-l sm:pl-6 border-gray-100">
          <span className="text-xs text-gray-400 uppercase">Montant sollicité</span>
          <p className="text-2xl font-extrabold text-gray-900">{formatMontant(demande.montant_demande)}</p>
          <span className="text-xs text-gray-500 font-medium">sur {demande.duree_mois} mois</span>
        </div>
      </div>

      {/* Alerte si décision ou pièces requises */}
      {demande.statut === "pieces_requises" && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3">
          <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="text-sm font-bold text-amber-900">Complément d&apos;informations requis</h3>
            <p className="text-xs text-amber-800 mt-1 leading-relaxed">
              {demande.decision_commentaire ||
                "Notre équipe a besoin de justificatifs supplémentaires pour finaliser l'analyse de votre solvabilité. Veuillez téléverser les documents requis ci-dessous."}
            </p>
          </div>
        </div>
      )}

      {demande.statut === "accepte" && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-5 flex items-start gap-3">
          <CheckCircle className="text-green-600 shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="text-sm font-bold text-green-900">Demande de financement accordée !</h3>
            <p className="text-xs text-green-800 mt-1">
              Félicitations, votre dossier a été validé.{" "}
              {demande.montant_accorde && (
                <>Montant validé : <strong>{formatMontant(demande.montant_accorde)}</strong>. </>
              )}
              {demande.decision_commentaire && `Note : ${demande.decision_commentaire}`}
            </p>
          </div>
        </div>
      )}

      {demande.statut === "refuse" && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex items-start gap-3">
          <XCircle className="text-red-600 shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="text-sm font-bold text-red-900">Dossier non retenu</h3>
            <p className="text-xs text-red-800 mt-1">
              {demande.decision_commentaire ||
                "Après examen des éléments fournis, nous ne pouvons donner une suite favorable à cette demande."}
            </p>
          </div>
        </div>
      )}

      {/* Détails déclaratifs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b border-gray-100 pb-2">
            Identité & Profil
          </h2>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-gray-400">Demandeur</span>
              <span className="font-semibold text-gray-800">{demande.prenoms} {demande.nom}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-gray-400">Email</span>
              <span className="font-semibold text-gray-800">{demande.email}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-gray-400">Téléphone</span>
              <span className="font-semibold text-gray-800">{demande.telephone || "N/A"}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-gray-400">Adresse</span>
              <span className="font-semibold text-gray-800">{demande.adresse || "Non renseignée"}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b border-gray-100 pb-2">
            Situation Professionnelle & Financière
          </h2>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-gray-400">Statut pro</span>
              <span className="font-semibold text-gray-800">{demande.situation_pro || "N/A"}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-gray-400">Employeur / Activité</span>
              <span className="font-semibold text-gray-800">{demande.employeur || "N/A"}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-gray-400">Revenus mensuels déclarés</span>
              <span className="font-bold text-green-700">
                {demande.revenus_mensuels ? formatMontant(demande.revenus_mensuels) : "N/A"}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-50">
              <span className="text-gray-400">Charges mensuelles</span>
              <span className="font-semibold text-red-600">
                {demande.charges_mensuelles ? formatMontant(demande.charges_mensuelles) : "N/A"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Justificatifs & Upload */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6">
        <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
          <FileText className="text-blue-700" size={18} />
          Pièces justificatives transmises ({docs.length})
        </h2>

        {docs.length === 0 ? (
          <p className="text-xs text-gray-400">Aucun document joint pour le moment.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {docs.map((doc: any) => (
              <a
                key={doc.id}
                href={doc.chemin_fichier}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:bg-blue-50/50 hover:border-blue-200 transition-colors"
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <FileText className="text-blue-600 shrink-0" size={16} />
                  <span className="text-xs font-semibold text-gray-800 truncate">
                    {doc.nom_original}
                  </span>
                </div>
                <span className="text-[10px] text-gray-400 shrink-0">Ouvrir</span>
              </a>
            ))}
          </div>
        )}

        {/* Formulaire d'ajout de pièce si dossier en cours */}
        {["brouillon", "pieces_requises", "soumis"].includes(demande.statut) && (
          <ClientDocUpload demandeId={demande.id} />
        )}
      </div>
    </div>
  );
}
