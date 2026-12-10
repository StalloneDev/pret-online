import { getAllOffres } from "@/actions/offres";
import { formatMontant } from "@/lib/utils";
import Link from "next/link";
import { PlusCircle, Edit, CheckCircle, XCircle } from "lucide-react";
import OffreRowActions from "./OffreRowActions";

export default async function AdminOffresPage() {
  const offres = await getAllOffres();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Catalogue des offres de prêt</h1>
          <p className="text-xs text-gray-500 mt-1">
            Gérez les produits financiers affichés aux visiteurs et demandeurs.
          </p>
        </div>
        <Link
          href="/admin/offres/nouvelle"
          className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow transition-colors"
        >
          <PlusCircle size={16} />
          Créer une offre
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/70 shadow-sm overflow-hidden">
        {offres.length === 0 ? (
          <div className="p-12 text-center text-xs text-gray-400">
            Aucune offre dans le catalogue.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-600">
              <thead className="bg-gray-50 uppercase text-gray-400 font-bold border-b border-gray-100">
                <tr>
                  <th className="px-5 py-3.5">Produit</th>
                  <th className="px-5 py-3.5">Public cible</th>
                  <th className="px-5 py-3.5">Fourchette montant</th>
                  <th className="px-5 py-3.5">Durée</th>
                  <th className="px-5 py-3.5">Taux indicatif</th>
                  <th className="px-5 py-3.5">Statut</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {offres.map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-5 py-3.5 text-gray-900 font-bold">
                      {o.nom}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="capitalize bg-gray-100 px-2 py-0.5 rounded text-gray-700 font-semibold">
                        {o.public_cible || "Général"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-bold text-gray-900">
                      {formatMontant(o.montant_min, "")} - {formatMontant(o.montant_max, "FCFA")}
                    </td>
                    <td className="px-5 py-3.5 text-gray-700">
                      {o.duree_min_mois} - {o.duree_max_mois} mois
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-green-700">
                      {o.taux_interet ? `${(o.taux_interet * 100).toFixed(2)}%` : "N/A"}
                    </td>
                    <td className="px-5 py-3.5">
                      {o.is_published ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                          <CheckCircle size={12} /> Publié
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                          <XCircle size={12} /> Brouillon
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <OffreRowActions offre={o} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
