"use client";

import { useTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { inscrireUtilisateur } from "@/actions/auth";
import Link from "next/link";
import { Lock, Mail, User, Phone, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";

export default function InscriptionPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        const res = await inscrireUtilisateur(formData);
        if (res.success) {
          setSuccess(true);
          setTimeout(() => {
            router.push("/connexion");
          }, 1500);
        } else {
          setError(res.error || "Erreur lors de la création du compte.");
        }
      } catch {
        setError("Impossible de créer le compte pour le moment. Veuillez réessayer.");
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Halos décoratifs */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />

      <div className="relative sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
          <span className="text-3xl">🏦</span>
          <span className="text-2xl font-black text-white tracking-tight">
            Prêt<span className="text-yellow-400">Express</span>
          </span>
        </Link>
        <h2 className="text-3xl font-extrabold text-white">Créer un compte demandeur</h2>
        <p className="mt-2 text-sm text-blue-200">
          Vous avez déjà un compte ?{" "}
          <Link href="/connexion" className="font-semibold text-yellow-300 hover:text-yellow-200 underline-offset-4 hover:underline">
            Connectez-vous ici
          </Link>
        </p>
      </div>

      <div className="relative mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-2xl sm:rounded-2xl sm:px-10 border border-white/10">
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-800 text-sm">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 flex items-center gap-3 text-green-800 text-sm">
              <CheckCircle2 size={18} className="shrink-0" />
              <span>Compte créé avec succès ! Redirection vers la connexion...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1.5">Nom *</label>
                <div className="relative">
                  <input
                    name="nom"
                    type="text"
                    required
                    placeholder="KOUASSI"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 focus:bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-colors"
                  />
                  <User className="absolute left-3 top-3 text-gray-400" size={16} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1.5">Prénoms *</label>
                <input
                  name="prenoms"
                  type="text"
                  required
                  placeholder="Jean-Marc"
                  className="w-full px-3 py-2.5 bg-slate-50 focus:bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-800 mb-1.5">Adresse e-mail *</label>
              <div className="relative">
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="jean.kouassi@exemple.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 focus:bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-colors"
                />
                <Mail className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-800 mb-1.5">Téléphone mobile *</label>
              <div className="relative">
                <input
                  name="telephone"
                  type="tel"
                  required
                  placeholder="+225 07 12 34 56 78"
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 focus:bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-colors"
                />
                <Phone className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-800 mb-1.5">
                Mot de passe (8+ car., 1 majuscule, 1 chiffre) *
              </label>
              <div className="relative">
                <input
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 focus:bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-colors"
                />
                <Lock className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-800 mb-1.5">
                Confirmer le mot de passe *
              </label>
              <div className="relative">
                <input
                  name="confirmPassword"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 focus:bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-colors"
                />
                <Lock className="absolute left-3 top-3 text-gray-400" size={16} />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isPending || success}
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-bold rounded-xl shadow-lg shadow-blue-700/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {isPending ? "Création du compte..." : "Créer mon compte"}
                <ArrowRight size={18} />
              </button>
            </div>
          </form>

          <p className="mt-5 text-center text-xs text-gray-500">
            En créant votre compte, vous acceptez nos conditions générales et notre politique de confidentialité.
          </p>
        </div>
      </div>
    </div>
  );
}
