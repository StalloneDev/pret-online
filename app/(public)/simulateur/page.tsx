"use client";

import { useState, useEffect } from "react";
import { calculerMensualite } from "@/lib/utils";
import { getOffresPubliees } from "@/actions/offres";
import Link from "next/link";
import { Calculator, Info, ArrowRight } from "lucide-react";
import type { Offre } from "@/lib/types";

export default function SimulateurPage() {
  const [offres, setOffres] = useState<Offre[]>([]);
  const [offreId, setOffreId] = useState("");
  const [montant, setMontant] = useState(500000);
  const [duree, setDuree] = useState(12);
  const [taux, setTaux] = useState(10);
  const [resultat, setResultat] = useState<{
    mensualite: number;
    total_interet: number;
    cout_total: number;
  } | null>(null);

  useEffect(() => {
    getOffresPubliees().then((o) => {
      setOffres(o);
    });
  }, []);

  // Pré-remplir avec les données de l'offre sélectionnée
  useEffect(() => {
    if (!offreId) return;
    const offre = offres.find((o) => o.id === offreId);
    if (offre) {
      if (offre.taux_interet) setTaux(offre.taux_interet * 100);
      if (montant < offre.montant_min) setMontant(offre.montant_min);
      if (montant > offre.montant_max) setMontant(offre.montant_max);
      if (duree < offre.duree_min_mois) setDuree(offre.duree_min_mois);
    }
  }, [offreId, offres]);

  const selectedOffre = offres.find((o) => o.id === offreId);

  function simuler() {
    const result = calculerMensualite(montant, duree, taux);
    setResultat(result);
  }

  function fmt(n: number) {
    return new Intl.NumberFormat("fr-FR", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(n);
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* En-tête */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-3">
            <Calculator className="text-blue-700" size={32} />
            <h1 className="text-4xl font-bold text-gray-900">
              Simulateur de prêt
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Estimez votre mensualité et le coût total de votre prêt en quelques
            secondes.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulaire */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Paramètres du prêt
            </h2>

            {/* Choix de l'offre */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Offre de prêt (optionnel)
              </label>
              <select
                value={offreId}
                onChange={(e) => setOffreId(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">-- Saisie libre --</option>
                {offres.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.nom}
                  </option>
                ))}
              </select>
            </div>

            {/* Montant */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Montant souhaité (FCFA)
              </label>
              <input
                type="number"
                value={montant}
                onChange={(e) => setMontant(Number(e.target.value))}
                min={selectedOffre?.montant_min ?? 1000}
                max={selectedOffre?.montant_max ?? 50000000}
                step={50000}
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {selectedOffre && (
                <p className="text-xs text-gray-400 mt-1">
                  Plage : {fmt(selectedOffre.montant_min)} —{" "}
                  {fmt(selectedOffre.montant_max)} FCFA
                </p>
              )}
            </div>

            {/* Durée */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Durée de remboursement : <strong>{duree} mois</strong>
              </label>
              <input
                type="range"
                value={duree}
                onChange={(e) => setDuree(Number(e.target.value))}
                min={selectedOffre?.duree_min_mois ?? 1}
                max={selectedOffre?.duree_max_mois ?? 240}
                step={1}
                className="w-full accent-blue-700"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>{selectedOffre?.duree_min_mois ?? 1} mois</span>
                <span>{selectedOffre?.duree_max_mois ?? 240} mois</span>
              </div>
            </div>

            {/* Taux */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Taux d&apos;intérêt annuel (%)
              </label>
              <input
                type="number"
                value={taux}
                onChange={(e) => setTaux(Number(e.target.value))}
                min={0}
                max={100}
                step={0.1}
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                readOnly={!!selectedOffre?.taux_interet}
              />
            </div>

            <button
              onClick={simuler}
              className="w-full bg-blue-700 text-white py-3 rounded-xl font-bold text-lg hover:bg-blue-800 transition-colors flex items-center justify-center gap-2"
            >
              <Calculator size={20} />
              Calculer
            </button>
          </div>

          {/* Résultat */}
          <div className="flex flex-col gap-4">
            {resultat ? (
              <>
                <div className="bg-blue-700 text-white rounded-2xl p-6 text-center shadow-md">
                  <p className="text-blue-200 text-sm mb-2">
                    Mensualité estimée
                  </p>
                  <p className="text-5xl font-extrabold mb-1">
                    {fmt(resultat.mensualite)}
                  </p>
                  <p className="text-blue-200 text-sm">FCFA / mois</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
                    <p className="text-xs text-gray-500 mb-1">Total intérêts</p>
                    <p className="text-2xl font-bold text-orange-600">
                      {fmt(resultat.total_interet)}
                    </p>
                    <p className="text-xs text-gray-400">FCFA</p>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
                    <p className="text-xs text-gray-500 mb-1">Coût total</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {fmt(resultat.cout_total)}
                    </p>
                    <p className="text-xs text-gray-400">FCFA</p>
                  </div>
                </div>

                {/* Mention légale */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                  <Info
                    size={18}
                    className="text-amber-600 shrink-0 mt-0.5"
                  />
                  <p className="text-xs text-amber-800 leading-relaxed">
                    Cette simulation est fournie à titre indicatif. Elle ne
                    constitue pas une offre de prêt ni un accord de financement.
                    Les conditions définitives seront communiquées après étude
                    du dossier.
                  </p>
                </div>

                <Link
                  href="/inscription"
                  className="flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-colors"
                >
                  Faire une demande
                  <ArrowRight size={18} />
                </Link>
              </>
            ) : (
              <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-10 text-center text-gray-400 flex flex-col items-center gap-3 h-full justify-center">
                <Calculator size={48} className="text-gray-200" />
                <p className="font-medium">
                  Remplissez les paramètres et cliquez sur{" "}
                  <strong>Calculer</strong>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
