import { getStatsDashboard, getAllDemandes } from "@/actions/demandes";
import { getAllOffres } from "@/actions/offres";
import { formatMontant, STATUT_LABELS } from "@/lib/utils";
import Link from "next/link";
import {
  Users,
  FolderOpen,
  CheckCircle,
  Clock,
  TrendingUp,
  AlertTriangle,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

export default async function AdminDashboardPage() {
  const [stats, demandes, offres] = await Promise.all([
    getStatsDashboard(),
    getAllDemandes(),
    getAllOffres(),
  ]);

  const enAttente = (stats.demandesParStatut["soumis"] || 0) + (stats.demandesParStatut["en_etude"] || 0);
  const acceptes = stats.demandesParStatut["accepte"] || 0;
  const piecesRequises = stats.demandesParStatut["pieces_requises"] || 0;

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Vue d&apos;ensemble de l&apos;activité</h1>
          <p className="text-xs text-gray-500 mt-1">
            Indicateurs clés du portefeuille de financement et des dossiers clients.
          </p>
        </div>
        <Link
          href="/admin/offres/nouvelle"
          className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition-colors"
        >
          Créer un produit de prêt
        </Link>
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200/70 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase">Clients inscrits</span>
            <Users className="text-blue-600" size={18} />
          </div>
          <p className="text-3xl font-extrabold text-gray-900 mt-2">{stats.totalClients}</p>
          <span className="text-[11px] text-gray-400 mt-1 block">Comptes emprunteurs actifs</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200/70 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase">Dossiers à instruire</span>
            <Clock className="text-amber-600" size={18} />
          </div>
          <p className="text-3xl font-extrabold text-amber-600 mt-2">{enAttente}</p>
          <span className="text-[11px] text-amber-700 font-medium mt-1 block">En attente de validation</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200/70 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase">Demandes acceptées</span>
            <CheckCircle className="text-green-600" size={18} />
          </div>
          <p className="text-3xl font-extrabold text-green-600 mt-2">{acceptes}</p>
          <span className="text-[11px] text-green-700 font-medium mt-1 block">Décisions favorables</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200/70 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase">Produits en ligne</span>
            <TrendingUp className="text-purple-600" size={18} />
          </div>
          <p className="text-3xl font-extrabold text-purple-700 mt-2">{offres.length}</p>
          <span className="text-[11px] text-gray-400 mt-1 block">Offres de crédit configurées</span>
        </div>
      </div>

      {/* Tableau des demandes récentes */}
      <div className="bg-white rounded-2xl border border-gray-200/70 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
            <FolderOpen className="text-blue-700" size={18} />
            Dernières demandes reçues
          </h2>
          <Link
            href="/admin/demandes"
            className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1"
          >
            Toutes les demandes ({demandes.length})
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {demandes.length === 0 ? (
          <div className="p-8 text-center text-xs text-gray-400">
            Aucun dossier déposé pour l&apos;instant.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-600">
              <thead className="bg-gray-50 uppercase text-gray-400 font-bold border-b border-gray-100">
                <tr>
                  <th className="px-5 py-3.5">Réf & Demandeur</th>
                  <th className="px-5 py-3.5">Produit</th>
                  <th className="px-5 py-3.5">Montant & Durée</th>
                  <th className="px-5 py-3.5">Revenus nets</th>
                  <th className="px-5 py-3.5">Statut</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {demandes.slice(0, 8).map((d) => {
                  const s = STATUT_LABELS[d.statut] || { label: d.statut, color: "gray" };
                  return (
                    <tr key={d.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="px-5 py-3.5">
                        <span className="font-mono font-bold text-blue-700 block">{d.reference}</span>
                        <span className="font-bold text-gray-900">
                          {d.prenoms} {d.nom}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-800">
                        {d.offre_nom || "Sur-mesure"}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="font-bold text-gray-900">{formatMontant(d.montant_demande)}</span>
                        <span className="text-gray-400 block">{d.duree_mois} mois</span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-800 font-semibold">
                        {d.revenus_mensuels ? formatMontant(d.revenus_mensuels) : "N/A"}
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
                          Instruire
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
