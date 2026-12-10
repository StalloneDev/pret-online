import { getMesDemandes } from "@/actions/demandes";
import { STATUT_LABELS, formatMontant } from "@/lib/utils";
import Link from "next/link";
import { PlusCircle, FileText, ChevronRight, ArrowLeft } from "lucide-react";

export default async function ClientDemandesPage() {
  const demandes = await getMesDemandes();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mes dossiers de prêt</h1>
          <p className="text-sm text-gray-500">
            Retrouvez ici l&apos;ensemble de vos demandes passées et en cours.
          </p>
        </div>
        <Link
          href="/espace/demandes/nouvelle"
          className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow transition-colors"
        >
          <PlusCircle size={16} />
          Nouvelle demande
        </Link>
      </div>

      {demandes.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm space-y-3">
          <FileText className="mx-auto text-gray-300" size={48} />
          <h3 className="text-base font-bold text-gray-800">Aucun dossier enregistré</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Vous n&apos;avez pas encore créé de demande de financement. Cliquez sur le bouton ci-dessous pour démarrer.
          </p>
          <Link
            href="/espace/demandes/nouvelle"
            className="inline-block bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-lg"
          >
            Faire une demande maintenant
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 border-b border-gray-100 text-xs uppercase text-gray-400 font-semibold">
                <tr>
                  <th className="px-6 py-4">Référence</th>
                  <th className="px-6 py-4">Offre / Objet</th>
                  <th className="px-6 py-4">Montant & Durée</th>
                  <th className="px-6 py-4">Date de dépôt</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {demandes.map((d) => {
                  const s = STATUT_LABELS[d.statut] || { label: d.statut, color: "gray" };
                  return (
                    <tr key={d.id} className="hover:bg-gray-50/70 transition-colors">
                      <td className="px-6 py-4 font-mono font-bold text-blue-700">
                        {d.reference}
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        <div className="font-bold">{d.offre_nom || "Offre sur-mesure"}</div>
                        <div className="text-xs text-gray-400 font-normal">{d.objet_pret || "Non spécifié"}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-gray-900">{formatMontant(d.montant_demande)}</span>
                        <span className="text-xs text-gray-400 block">{d.duree_mois} mois</span>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-500">
                        {new Date(d.created_at).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
                            d.statut === "accepte"
                              ? "bg-green-100 text-green-800"
                              : d.statut === "refuse"
                              ? "bg-red-100 text-red-800"
                              : d.statut === "pieces_requises"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {s.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          href={`/espace/demandes/${d.id}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900 bg-blue-50 px-3 py-1.5 rounded-lg"
                        >
                          Consulter
                          <ChevronRight size={14} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
