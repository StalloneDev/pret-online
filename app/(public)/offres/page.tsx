import { getOffresPubliees } from "@/actions/offres";
import { formatMontant } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight, Users, Clock, Percent, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos offres de prêt",
  description: "Découvrez toutes nos offres de financement adaptées à votre situation.",
};

export default async function OffresPage() {
  const offres = await getOffresPubliees();

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* En-tête */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Nos offres de prêt
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl">
            Découvrez l&apos;offre de financement qui correspond à votre
            situation. Montants, durées et conditions clairement affichés.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {offres.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <p className="text-xl">Aucune offre disponible pour le moment.</p>
            <p className="mt-2">Revenez bientôt.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offres.map((offre) => (
              <div
                key={offre.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
              >
                {/* En-tête carte */}
                <div className="bg-gradient-to-r from-blue-700 to-blue-600 p-5 text-white">
                  <span className="text-xs font-semibold uppercase bg-white/20 px-2.5 py-1 rounded-full">
                    {offre.public_cible || "Tous publics"}
                  </span>
                  <h2 className="text-xl font-bold mt-3">{offre.nom}</h2>
                </div>

                {/* Corps */}
                <div className="p-5 flex-1 flex flex-col">
                  {offre.description && (
                    <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                      {offre.description}
                    </p>
                  )}

                  {/* Chiffres clés */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-blue-50 rounded-xl p-3 text-center">
                      <p className="text-xs text-blue-600 font-medium mb-1">Montant</p>
                      <p className="text-sm font-bold text-blue-800">
                        {formatMontant(offre.montant_min, "")} —{" "}
                        {formatMontant(offre.montant_max, "FCFA")}
                      </p>
                    </div>
                    <div className="bg-green-50 rounded-xl p-3 text-center">
                      <p className="text-xs text-green-600 font-medium mb-1">Durée</p>
                      <p className="text-sm font-bold text-green-800">
                        {offre.duree_min_mois} — {offre.duree_max_mois} mois
                      </p>
                    </div>
                    {offre.taux_interet && (
                      <div className="bg-yellow-50 rounded-xl p-3 text-center col-span-2">
                        <p className="text-xs text-yellow-700 font-medium mb-1">
                          Taux d&apos;intérêt annuel
                        </p>
                        <p className="text-lg font-bold text-yellow-800">
                          {(offre.taux_interet * 100).toFixed(2)}%
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Pièces requises */}
                  {offre.pieces_requises && offre.pieces_requises.length > 0 && (
                    <div className="mb-5">
                      <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">
                        Pièces requises
                      </p>
                      <ul className="space-y-1">
                        {offre.pieces_requises.slice(0, 3).map((piece, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-gray-600">
                            <CheckCircle size={12} className="text-green-500 shrink-0" />
                            {piece}
                          </li>
                        ))}
                        {offre.pieces_requises.length > 3 && (
                          <li className="text-xs text-gray-400 italic">
                            + {offre.pieces_requises.length - 3} autres...
                          </li>
                        )}
                      </ul>
                    </div>
                  )}

                  <div className="mt-auto space-y-2">
                    <Link
                      href={`/simulateur?offre=${offre.id}`}
                      className="flex items-center justify-center gap-2 w-full border-2 border-blue-700 text-blue-700 py-2.5 rounded-xl font-semibold hover:bg-blue-50 transition-colors text-sm"
                    >
                      Simuler ce prêt
                    </Link>
                    <Link
                      href={`/inscription`}
                      className="flex items-center justify-center gap-2 w-full bg-blue-700 text-white py-2.5 rounded-xl font-semibold hover:bg-blue-800 transition-colors text-sm"
                    >
                      Faire une demande
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
