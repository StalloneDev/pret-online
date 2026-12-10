"use client";

import { useTransition, useState } from "react";
import { mettreAJourProfil, changerMotDePasse } from "@/actions/utilisateurs";
import { User } from "@/lib/types";
import { User as UserIcon, Lock, CheckCircle2, AlertCircle } from "lucide-react";

export default function ProfilForms({ user }: { user: User }) {
  const [isPendingProfil, startTransitionProfil] = useTransition();
  const [isPendingPass, startTransitionPass] = useTransition();

  const [msgProfil, setMsgProfil] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [msgPass, setMsgPass] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleUpdateProfil = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsgProfil(null);
    const formData = new FormData(e.currentTarget);

    startTransitionProfil(async () => {
      const res = await mettreAJourProfil(formData);
      if (res.success) {
        setMsgProfil({ type: "success", text: "Informations mises à jour !" });
      } else {
        setMsgProfil({ type: "error", text: res.error || "Erreur" });
      }
    });
  };

  const handleUpdatePassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsgPass(null);
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransitionPass(async () => {
      const res = await changerMotDePasse(formData);
      if (res.success) {
        setMsgPass({ type: "success", text: "Mot de passe modifié avec succès !" });
        form.reset();
      } else {
        setMsgPass({ type: "error", text: res.error || "Erreur" });
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Informations de base */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 mb-4">
          <UserIcon className="text-blue-700" size={18} />
          Informations personnelles
        </h2>

        {msgProfil && (
          <div
            className={`p-3 rounded-xl flex items-center gap-2 mb-4 text-xs ${
              msgProfil.type === "success"
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {msgProfil.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            <span>{msgProfil.text}</span>
          </div>
        )}

        <form onSubmit={handleUpdateProfil} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Nom</label>
              <input
                name="nom"
                defaultValue={user.nom}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Prénoms</label>
              <input
                name="prenoms"
                defaultValue={user.prenoms}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Email (non modifiable)</label>
            <input
              type="email"
              disabled
              defaultValue={user.email}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-500 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Téléphone</label>
            <input
              name="telephone"
              defaultValue={user.telephone || ""}
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={isPendingProfil}
            className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl transition-colors disabled:opacity-50"
          >
            {isPendingProfil ? "Enregistrement..." : "Mettre à jour mes informations"}
          </button>
        </form>
      </div>

      {/* Sécurité du mot de passe */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h2 className="text-base font-bold text-gray-900 flex items-center gap-2 mb-4">
          <Lock className="text-blue-700" size={18} />
          Changer de mot de passe
        </h2>

        {msgPass && (
          <div
            className={`p-3 rounded-xl flex items-center gap-2 mb-4 text-xs ${
              msgPass.type === "success"
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {msgPass.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            <span>{msgPass.text}</span>
          </div>
        )}

        <form onSubmit={handleUpdatePassword} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Mot de passe actuel</label>
            <input
              name="currentPassword"
              type="password"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Nouveau mot de passe</label>
              <input
                name="newPassword"
                type="password"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Confirmer nouveau MDP</label>
              <input
                name="confirmPassword"
                type="password"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isPendingPass}
            className="px-5 py-2.5 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-colors disabled:opacity-50"
          >
            {isPendingPass ? "Modification..." : "Modifier le mot de passe"}
          </button>
        </form>
      </div>
    </div>
  );
}
