import { getOffreById } from "@/actions/offres";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatMontant } from "@/lib/utils";
import { ArrowLeft, CheckCircle, Calculator, FileCheck, ArrowRight, ShieldCheck } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function OffreDetailPage({ params }: Props) {
  const { id } = await params;
  const offre = await getOffreById(id);

  if (!offre || !offre.is_published) {
    notFound();
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/offres"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-700 mb-6 font-medium"
        >
          <ArrowLeft size={16} />
          Retour aux offres
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 p-8 text-white">
            <span className="inline-block bg-white/20 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
              {offre.public_cible || "Tout public"}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">{offre.nom}</h1>
            {offre.description && (
              <p className="text-blue-100 text-lg leading-relaxed">{offre.description}</p>
            )}
          </div>

          <div className="p-8 space-y-8">
            {/* Grille des caractéristiques */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
                <span className="text-xs font-semibold text-blue-600 uppercase">Montant accessible</span>
                <p className="text-xl font-bold text-blue-900 mt-1">
                  {formatMontant(offre.montant_min, "")} - {formatMontant(offre.montant_max, "FCFA")}
                </p>
              </div>
              <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
                <span className="text-xs font-semibold text-green-600 uppercase">Durée de remboursement</span>
                <p className="text-xl font-bold text-green-900 mt-1">
                  {offre.duree_min_mois} à {offre.duree_max_mois} mois
                </p>
              </div>
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-center">
                <span className="text-xs font-semibold text-amber-700 uppercase">Taux indicatif</span>
                <p className="text-xl font-bold text-amber-900 mt-1">
                  {offre.taux_interet ? `${(offre.taux_interet * 100).toFixed(2)}% / an` : "Sur étude"}
                </p>
              </div>
            </div>

            {/* Conditions et frais */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {offre.conditions_eligibilite && (
                <div className="border border-gray-100 rounded-xl p-5 bg-gray-50">
                  <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-3">
                    <ShieldCheck className="text-blue-600" size={20} />
                    Conditions d&apos;éligibilité
                  </h2>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                    {offre.conditions_eligibilite}
                  </p>
                </div>
              )}

              {offre.frais && (
                <div className="border border-gray-100 rounded-xl p-5 bg-gray-50">
                  <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-3">
                    <FileCheck className="text-blue-600" size={20} />
                    Frais applicables
                  </h2>
                  <p className="text-sm text-gray-700 leading-relaxed">{offre.frais}</p>
                </div>
              )}
            </div>

            {/* Pièces à fournir */}
            {offre.pieces_requises && offre.pieces_requises.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Pièces justificatives à fournir</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {offre.pieces_requises.map((piece, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 border border-gray-100 rounded-lg">
                      <CheckCircle className="text-green-600 shrink-0 mt-0.5" size={18} />
                      <span className="text-sm text-gray-800">{piece}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Boutons d'action */}
            <div className="pt-6 border-t flex flex-col sm:flex-row gap-4">
              <Link
                href={`/simulateur?offre=${offre.id}`}
                className="flex-1 flex items-center justify-center gap-2 border-2 border-blue-700 text-blue-700 py-3.5 rounded-xl font-bold hover:bg-blue-50 transition-colors"
              >
                <Calculator size={20} />
                Simuler cette offre
              </Link>
              <Link
                href={`/espace/demandes/nouvelle?offre=${offre.id}`}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-700 text-white py-3.5 rounded-xl font-bold hover:bg-blue-800 transition-colors shadow-md"
              >
                Commencer ma demande
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
