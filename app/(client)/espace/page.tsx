import { getMesDemandes } from "@/actions/demandes";
import { getMesNotifications } from "@/actions/utilisateurs";
import { STATUT_LABELS, formatMontant } from "@/lib/utils";
import Link from "next/link";
import { PlusCircle, FileText, Bell, Clock, ChevronRight, CheckCircle2, AlertCircle } from "lucide-react";

export default async function ClientDashboardPage() {
  const [demandes, notifications] = await Promise.all([
    getMesDemandes(),
    getMesNotifications(),
  ]);

  const activeDemandes = demandes.filter((d) => !["accepte", "refuse"].includes(d.statut));
  const acceptedDemandes = demandes.filter((d) => d.statut === "accepte");

  return (
    <div className="space-y-8">
      {/* En-tête avec bouton d'action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tableau de bord personnel</h1>
          <p className="text-sm text-gray-500 mt-1">
            Suivez en direct l&apos;avancement de vos demandes de financement et gérez vos justificatifs.
          </p>
        </div>
        <Link
          href="/espace/demandes/nouvelle"
          className="inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-5 py-2.5 rounded-xl shadow transition-colors text-sm"
        >
          <PlusCircle size={18} />
          Déposer un dossier
        </Link>
      </div>

      {/* Cartes métriques */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-xs font-semibold text-gray-400 uppercase">Dossiers en cours d&apos;étude</span>
          <p className="text-3xl font-extrabold text-blue-700 mt-2">{activeDemandes.length}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-xs font-semibold text-gray-400 uppercase">Dossiers approuvés</span>
          <p className="text-3xl font-extrabold text-green-600 mt-2">{acceptedDemandes.length}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-xs font-semibold text-gray-400 uppercase">Total demandes déposées</span>
          <p className="text-3xl font-extrabold text-gray-900 mt-2">{demandes.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Liste des dossiers récents */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <FileText className="text-blue-700" size={20} />
              Mes demandes récentes
            </h2>
            {demandes.length > 0 && (
              <Link href="/espace/demandes" className="text-xs font-semibold text-blue-700 hover:underline">
                Voir tout ({demandes.length})
              </Link>
            )}
          </div>

          {demandes.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-gray-100 text-center space-y-3">
              <p className="text-gray-500 text-sm">Vous n&apos;avez encore soumis aucune demande de prêt.</p>
              <Link
                href="/espace/demandes/nouvelle"
                className="inline-block text-sm font-semibold text-blue-700 hover:underline"
              >
                Créer ma première simulation ou demande &rarr;
              </Link>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100 overflow-hidden shadow-sm">
              {demandes.slice(0, 5).map((d) => {
                const s = STATUT_LABELS[d.statut] || { label: d.statut, color: "gray" };
                return (
                  <Link
                    key={d.id}
                    href={`/espace/demandes/${d.id}`}
                    className="p-4 sm:p-5 flex items-center justify-between hover:bg-gray-50 transition-colors block"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                          {d.reference}
                        </span>
                        <span className="text-sm font-bold text-gray-900">
                          {d.offre_nom || "Prêt standard"}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Montant : <strong className="text-gray-800">{formatMontant(d.montant_demande)}</strong> sur{" "}
                        <strong className="text-gray-800">{d.duree_mois} mois</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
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
                      <ChevronRight size={18} className="text-gray-400" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Notifications & Alertes */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Bell className="text-blue-700" size={20} />
            Notifications & Messages
          </h2>

          <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm divide-y divide-gray-100">
            {notifications.length === 0 ? (
              <p className="text-center text-xs text-gray-400 py-6">Aucune notification pour le moment.</p>
            ) : (
              notifications.slice(0, 5).map((notif: any) => (
                <div key={notif.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-gray-900">{notif.titre}</h4>
                      <p className="text-xs text-gray-600 mt-0.5">{notif.message}</p>
                      <span className="text-[10px] text-gray-400 mt-1 block">
                        {new Date(notif.created_at).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
