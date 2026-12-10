import { getDemandeById } from "@/actions/demandes";
import { query } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatMontant, STATUT_LABELS } from "@/lib/utils";
import { ArrowLeft, FileText, Download, CheckCircle, XCircle } from "lucide-react";
import AdminDecisionForm from "./AdminDecisionForm";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function AdminDemandeDetailPage({ params }: Props) {
  const { id } = await params;
  const demande = await getDemandeById(id);

  if (!demande) {
    notFound();
  }

  // Documents justificatifs
  const docs = await query<any>(
    "SELECT * FROM documents WHERE demande_id=$1 ORDER BY created_at DESC",
    [demande.id]
  );

  const status = STATUT_LABELS[demande.statut] || { label: demande.statut, color: "gray" };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Link
        href="/admin/demandes"
        className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-blue-700"
      >
        <ArrowLeft size={14} />
        Retour à la liste des dossiers
      </Link>

      {/* En-tête de traitement */}
      <div className="bg-white rounded-2xl border border-gray-200/70 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono font-bold text-sm text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">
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
          <h1 className="text-xl font-black text-gray-900 mt-2">
            Instruction du dossier — {demande.prenoms} {demande.nom}
          </h1>
          <span className="text-xs text-gray-400">
            Reçu le {new Date(demande.created_at).toLocaleDateString("fr-FR")} à{" "}
            {new Date(demande.created_at).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>

        <div className="text-right sm:border-l sm:pl-6 border-gray-100">
          <span className="text-xs text-gray-400 uppercase font-semibold">Montant sollicité</span>
          <p className="text-2xl font-black text-gray-900">{formatMontant(demande.montant_demande)}</p>
          <span className="text-xs text-gray-500">Durée demandée : {demande.duree_mois} mois</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Détails du demandeur */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200/70 p-6 shadow-sm space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-100 pb-2">
              Détails du demandeur & Situation financière
            </h2>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-gray-400 block">Nom & Prénoms</span>
                <span className="font-bold text-gray-800 text-sm">{demande.prenoms} {demande.nom}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Téléphone</span>
                <span className="font-bold text-gray-800 text-sm">{demande.telephone || "N/A"}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Email</span>
                <span className="font-medium text-gray-800">{demande.email}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Résidence</span>
                <span className="font-medium text-gray-800">{demande.adresse || "N/A"}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Statut professionnel</span>
                <span className="font-bold text-gray-800">{demande.situation_pro || "N/A"}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Employeur / Entité</span>
                <span className="font-medium text-gray-800">{demande.employeur || "N/A"}</span>
              </div>
              <div className="bg-green-50 p-2.5 rounded-xl border border-green-100">
                <span className="text-green-700 font-semibold block">Revenus mensuels déclarés</span>
                <span className="font-black text-green-900 text-sm">
                  {demande.revenus_mensuels ? formatMontant(demande.revenus_mensuels) : "N/A"}
                </span>
              </div>
              <div className="bg-red-50 p-2.5 rounded-xl border border-red-100">
                <span className="text-red-700 font-semibold block">Charges mensuelles</span>
                <span className="font-black text-red-900 text-sm">
                  {demande.charges_mensuelles ? formatMontant(demande.charges_mensuelles) : "N/A"}
                </span>
              </div>
            </div>

            {demande.objet_pret && (
              <div className="pt-2 border-t border-gray-100">
                <span className="text-gray-400 text-xs block mb-1">Motif / Projet</span>
                <p className="text-xs text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  {demande.objet_pret}
                </p>
              </div>
            )}
          </div>

          {/* Documents du dossier */}
          <div className="bg-white rounded-2xl border border-gray-200/70 p-6 shadow-sm space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-100 pb-2">
              Pièces justificatives fournies ({docs.length})
            </h2>

            {docs.length === 0 ? (
              <p className="text-xs text-gray-400">Aucun fichier n&apos;a encore été téléversé pour ce dossier.</p>
            ) : (
              <div className="space-y-2">
                {docs.map((doc: any) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <FileText size={18} className="text-blue-700 shrink-0" />
                      <div className="truncate">
                        <span className="text-xs font-bold text-gray-800 block truncate">
                          {doc.nom_original}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {(doc.taille_octets / 1024).toFixed(0)} Ko • Ajouté le{" "}
                          {new Date(doc.created_at).toLocaleDateString("fr-FR")}
                        </span>
                      </div>
                    </div>

                    <a
                      href={doc.chemin_fichier}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold text-xs rounded-lg flex items-center gap-1 shrink-0"
                    >
                      <Download size={14} />
                      Consulter
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Panneau de décision & Traitement (Server Action) */}
        <div className="space-y-6">
          <AdminDecisionForm demande={demande} />
        </div>
      </div>
    </div>
  );
}
