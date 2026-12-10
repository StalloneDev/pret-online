import { getAllDemandes } from "@/actions/demandes";
import { formatMontant, STATUT_LABELS } from "@/lib/utils";
import Link from "next/link";
import { FolderOpen, ChevronRight, Filter } from "lucide-react";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ statut?: string }>;
}

export default async function AdminDemandesPage({ searchParams }: Props) {
  const { statut } = await searchParams;
  const demandes = await getAllDemandes(statut);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Gestion des dossiers de prêt</h1>
          <p className="text-xs text-gray-500 mt-1">
            Visualisez, filtrez et traitez toutes les demandes de financement déposées.
          </p>
        </div>

        {/* Filtres par statut */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs bg-white p-1 rounded-xl border border-gray-200">
          {[
            { id: "", label: "Tous" },
            { id: "soumis", label: "Soumis" },
            { id: "en_etude", label: "En étude" },
            { id: "pieces_requises", label: "Pièces requises" },
            { id: "accepte", label: "Acceptés" },
            { id: "refuse", label: "Refusés" },
          ].map((f) => (
            <Link
              key={f.id}
              href={f.id ? `/admin/demandes?statut=${f.id}` : "/admin/demandes"}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                (statut || "") === f.id
                  ? "bg-blue-700 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {f.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/70 shadow-sm overflow-hidden">
        {demandes.length === 0 ? (
          <div className="p-12 text-center text-xs text-gray-400">
            Aucun dossier ne correspond à ce filtre.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-600">
              <thead className="bg-gray-50 uppercase text-gray-400 font-bold border-b border-gray-100">
                <tr>
                  <th className="px-5 py-3.5">Référence</th>
                  <th className="px-5 py-3.5">Demandeur</th>
                  <th className="px-5 py-3.5">Téléphone / Email</th>
                  <th className="px-5 py-3.5">Montant demandé</th>
                  <th className="px-5 py-3.5">Durée</th>
                  <th className="px-5 py-3.5">Statut</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {demandes.map((d) => {
                  const s = STATUT_LABELS[d.statut] || { label: d.statut, color: "gray" };
                  return (
                    <tr key={d.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="px-5 py-3.5 font-mono font-bold text-blue-700">
                        {d.reference}
                      </td>
                      <td className="px-5 py-3.5 text-gray-900 font-bold">
                        {d.prenoms} {d.nom}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-gray-800 block">{d.telephone || "N/A"}</span>
                        <span className="text-gray-400 text-[10px] block">{d.email}</span>
                      </td>
                      <td className="px-5 py-3.5 font-bold text-gray-900">
                        {formatMontant(d.montant_demande)}
                      </td>
                      <td className="px-5 py-3.5 text-gray-600">
                        {d.duree_mois} mois
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-block font-bold text-[10px] px-2 py-0.5 rounded-full ${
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
                      <td className="px-5 py-3.5 text-right">
                        <Link
                          href={`/admin/demandes/${d.id}`}
                          className="inline-flex items-center gap-1 font-bold text-blue-700 hover:text-blue-900 bg-blue-50 px-2.5 py-1 rounded-lg"
                        >
                          Examiner
                          <ChevronRight size={14} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
