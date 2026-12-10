"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { changerStatutDemande } from "@/actions/demandes";
import { Demande, DemandeStatut } from "@/lib/types";
import { ShieldCheck, CheckCircle2, AlertCircle, Send } from "lucide-react";

export default function AdminDecisionForm({ demande }: { demande: Demande }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [statut, setStatut] = useState<DemandeStatut>(demande.statut);
  const [commentaire, setCommentaire] = useState(demande.decision_commentaire || "");
  const [montantAccorde, setMontantAccorde] = useState<number>(
    demande.montant_accorde || demande.montant_demande
  );
  const [tauxApplique, setTauxApplique] = useState<number>(
    demande.taux_applique ? demande.taux_applique * 100 : 7.5
  );

  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSaveDecision = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    startTransition(async () => {
      const res = await changerStatutDemande(
        demande.id,
        statut,
        commentaire,
        statut === "accepte" ? montantAccorde : undefined,
        statut === "accepte" ? tauxApplique / 100 : undefined
      );

      if (res.success) {
        setFeedback({ type: "success", text: "Décision enregistrée et notifiée au client !" });
        router.refresh();
      } else {
        setFeedback({ type: "error", text: res.error || "Erreur de mise à jour" });
      }
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/70 p-6 shadow-sm">
      <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
        <ShieldCheck className="text-blue-700" size={18} />
        Décision & Changement de statut
      </h2>

      {feedback && (
        <div
          className={`p-3 rounded-xl flex items-center gap-2 mb-4 text-xs font-semibold ${
            feedback.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {feedback.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{feedback.text}</span>
        </div>
      )}

      <form onSubmit={handleSaveDecision} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Nouveau statut du dossier *
          </label>
          <select
            value={statut}
            onChange={(e) => setStatut(e.target.value as DemandeStatut)}
            className="w-full px-3 py-2 text-xs font-bold border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent"
          >
            <option value="soumis">Dossier soumis (nouveau)</option>
            <option value="en_etude">En cours d&apos;étude par le comité</option>
            <option value="pieces_requises">Pièces justificatives requises</option>
            <option value="accepte">Accordé / Validé</option>
            <option value="refuse">Refusé / Non éligible</option>
          </select>
        </div>

        {statut === "accepte" && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-xl space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-green-900 mb-1">
                Montant accordé final (FCFA)
              </label>
              <input
                type="number"
                value={montantAccorde}
                onChange={(e) => setMontantAccorde(Number(e.target.value))}
                className="w-full px-3 py-1.5 text-xs font-bold border border-green-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-green-900 mb-1">
                Taux annuel appliqué (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={tauxApplique}
                onChange={(e) => setTauxApplique(Number(e.target.value))}
                className="w-full px-3 py-1.5 text-xs font-bold border border-green-300 rounded-lg"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Commentaire / Motif / Consignes client
          </label>
          <textarea
            rows={4}
            value={commentaire}
            onChange={(e) => setCommentaire(e.target.value)}
            placeholder="Ce message sera visible par l'emprunteur sur son espace de suivi..."
            className="w-full px-3 py-2 text-xs border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
        >
          <Send size={14} />
          {isPending ? "Mise à jour..." : "Enregistrer la décision"}
        </button>
      </form>
    </div>
  );
}
