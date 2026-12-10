"use client";

import { useTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { creerOffre } from "@/actions/offres";
import Link from "next/link";
import { ArrowLeft, Save, Plus, Trash2, AlertCircle } from "lucide-react";

export default function NouvelleOffrePage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const [pieces, setPieces] = useState<string[]>([
    "Pièce d'identité en cours de validité (CNI / Passeport)",
    "Justificatif de revenus des 3 derniers mois",
    "Justificatif de domicile récent",
  ]);
  const [newPiece, setNewPiece] = useState("");

  const handleAddPiece = () => {
    if (!newPiece.trim()) return;
    setPieces([...pieces, newPiece.trim()]);
    setNewPiece("");
  };

  const handleRemovePiece = (idx: number) => {
    setPieces(pieces.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const formData = new FormData(form);

    pieces.forEach((p) => formData.append("pieces_requises", p));

    startTransition(async () => {
      const res = await creerOffre(formData);
      if (res.success) {
        router.push("/admin/offres");
        router.refresh();
      } else {
        setError(res.error || "Erreur de création de l'offre");
      }
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        href="/admin/offres"
        className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-blue-700"
      >
        <ArrowLeft size={14} />
        Retour au catalogue
      </Link>

      <div className="bg-white rounded-2xl border border-gray-200/70 p-6 sm:p-8 shadow-sm">
        <h1 className="text-xl font-black text-gray-900 mb-1">Créer un nouveau produit de crédit</h1>
        <p className="text-xs text-gray-500 mb-6">
          Définissez les caractéristiques financières et les justificatifs exigés.
        </p>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-800 text-xs font-semibold">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Nom du produit *</label>
            <input
              name="nom"
              required
              placeholder="Ex: Prêt Auto Salarié, Crédit Équipement..."
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl font-semibold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Public cible</label>
              <select
                name="public_cible"
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl font-medium"
              >
                <option value="particuliers">Particuliers</option>
                <option value="salariés">Salariés / Fonctionnaires</option>
                <option value="entrepreneurs">Entrepreneurs / Commerçants</option>
                <option value="entreprises">Entreprises / PME</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Taux d&apos;intérêt annuel (ex: 0.07 pour 7%)
              </label>
              <input
                name="taux_interet"
                type="number"
                step="0.001"
                placeholder="0.065"
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Description commerciale</label>
            <textarea
              name="description"
              rows={2}
              placeholder="Présentation des avantages majeurs du financement..."
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Montant Min *</label>
              <input
                name="montant_min"
                type="number"
                required
                defaultValue={100000}
                className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Montant Max *</label>
              <input
                name="montant_max"
                type="number"
                required
                defaultValue={5000000}
                className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Durée Min (mois) *</label>
              <input
                name="duree_min_mois"
                type="number"
                required
                defaultValue={3}
                className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Durée Max (mois) *</label>
              <input
                name="duree_max_mois"
                type="number"
                required
                defaultValue={36}
                className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Conditions d&apos;éligibilité</label>
              <textarea
                name="conditions_eligibilite"
                rows={2}
                placeholder="Ex: Être salarié en CDI, régularité des revenus..."
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl"
              ></textarea>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Frais applicables</label>
              <textarea
                name="frais"
                rows={2}
                placeholder="Ex: Frais de dossier 1%, assurance emprunteur..."
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl"
              ></textarea>
            </div>
          </div>

          {/* Liste dynamique des pièces justificatives requises */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2">
              Pièces justificatives requises
            </label>
            <div className="space-y-2 mb-3">
              {pieces.map((p, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 bg-gray-50 border border-gray-100 rounded-xl text-xs"
                >
                  <span className="text-gray-800 font-medium">{p}</span>
                  <button
                    type="button"
                    onClick={() => handleRemovePiece(idx)}
                    className="text-gray-400 hover:text-red-600 p-1"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newPiece}
                onChange={(e) => setNewPiece(e.target.value)}
                placeholder="Ajouter une autre pièce requise..."
                className="flex-1 px-3 py-2 text-xs border border-gray-300 rounded-xl"
              />
              <button
                type="button"
                onClick={handleAddPiece}
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1"
              >
                <Plus size={14} /> Ajouter
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                name="is_published"
                type="checkbox"
                value="true"
                defaultChecked
                className="w-4 h-4 text-blue-700 rounded"
              />
              <span className="text-xs font-bold text-gray-800">
                Publier immédiatement sur le site public
              </span>
            </label>

            <button
              type="submit"
              disabled={isPending}
              className="px-6 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              <Save size={14} />
              {isPending ? "Création..." : "Enregistrer le produit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
