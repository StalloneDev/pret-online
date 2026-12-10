"use client";

import { useTransition, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { connecterUtilisateur } from "@/actions/auth";
import Link from "next/link";
import { Lock, Mail, AlertCircle, ArrowRight, ShieldCheck } from "lucide-react";

function ConnexionForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/espace";

  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        const res = await connecterUtilisateur(formData);
        if (res.success) {
          router.push(callbackUrl);
          router.refresh();
        } else {
          setError(res.error || "Email ou mot de passe incorrect.");
        }
      } catch {
        setError("Impossible de se connecter pour le moment. Veuillez réessayer.");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-800 text-sm">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-1.5">
          Adresse e-mail
        </label>
        <div className="relative">
          <input
            name="email"
            type="email"
            required
            placeholder="nom@exemple.com"
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 focus:bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-colors"
          />
          <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-1.5">
          Mot de passe
        </label>
        <div className="relative">
          <input
            name="password"
            type="password"
            required
            placeholder="••••••••"
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 focus:bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-colors"
          />
          <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <span className="flex items-center gap-1.5 text-gray-600 font-medium">
          <ShieldCheck size={15} className="text-emerald-600" /> Espace chiffré &amp; sécurisé
        </span>
        <Link href="/contact" className="text-blue-700 hover:underline font-medium">
          Besoin d&apos;aide ?
        </Link>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full py-3 px-4 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-bold rounded-xl shadow-lg shadow-blue-700/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
      >
        {isPending ? "Connexion en cours..." : "Se connecter"}
        <ArrowRight size={18} />
      </button>
    </form>
  );
}

export default function ConnexionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Halos décoratifs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />

      <div className="relative sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
          <span className="text-3xl">🏦</span>
          <span className="text-2xl font-black text-white tracking-tight">
            Prêt<span className="text-yellow-400">Express</span>
          </span>
        </Link>
        <h2 className="text-3xl font-extrabold text-white">Connexion à votre espace</h2>
        <p className="mt-2 text-sm text-blue-200">
          Ou{" "}
          <Link href="/inscription" className="font-semibold text-yellow-300 hover:text-yellow-200 underline-offset-4 hover:underline">
            créer un nouveau compte en 1 minute
          </Link>
        </p>
      </div>

      <div className="relative mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-2xl sm:rounded-2xl sm:px-10 border border-white/10">
          <Suspense fallback={<div className="text-center py-6 text-xs text-gray-400">Chargement...</div>}>
            <ConnexionForm />
          </Suspense>

          <div className="mt-6 pt-6 border-t border-gray-100 text-xs text-gray-500 text-center">
            Accès réservé aux clients et aux gestionnaires habilités.
          </div>
        </div>
      </div>
    </div>
  );
}
