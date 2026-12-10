import Link from "next/link";
import { getOffresPubliees } from "@/actions/offres";
import { formatMontant } from "@/lib/utils";
import {
  ArrowRight,
  Zap,
  Shield,
  CheckCircle,
  TrendingUp,
  Calculator,
  Clock,
  Sparkles,
  FileCheck2,
} from "lucide-react";

export default async function HomePage() {
  const offres = await getOffresPubliees();

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white py-20 lg:py-28">
        {/* Halos décoratifs */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-indigo-500/25 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Colonne gauche */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-blue-100 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                <Sparkles size={16} className="text-yellow-300" />
                Votre partenaire financier de confiance
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
                Obtenez votre prêt{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-400">
                  rapidement
                </span>{" "}
                et en toute sécurité
              </h1>
              <p className="text-lg sm:text-xl text-blue-100/90 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                PrêtExpress vous accompagne dans tous vos projets. Simulez votre
                mensualité, déposez votre dossier en ligne et recevez une
                réponse sous 48h ouvrées.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/simulateur"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:from-yellow-300 hover:to-amber-300 transition-all shadow-lg shadow-yellow-400/20"
                >
                  <Calculator size={20} />
                  Simuler mon prêt
                </Link>
                <Link
                  href="/inscription"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
                >
                  Créer un compte
                  <ArrowRight size={20} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start text-blue-100 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-emerald-400 shrink-0" />
                  <span>Réponse en 48h</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-emerald-400 shrink-0" />
                  <span>100% en ligne</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-emerald-400 shrink-0" />
                  <span>Sans frais cachés</span>
                </div>
              </div>
            </div>

            {/* Colonne droite : carte aperçu */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                      Simulation express
                    </p>
                    <h3 className="text-xl font-bold text-white mt-0.5">
                      Exemple de financement
                    </h3>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-yellow-400/20 border border-yellow-300/30 flex items-center justify-center text-yellow-300">
                    <TrendingUp size={22} />
                  </div>
                </div>

                <div className="space-y-4 bg-slate-950/40 rounded-2xl p-5 border border-white/10">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-blue-200">Montant souhaité</span>
                    <span className="text-lg font-bold text-white">
                      2 000 000 FCFA
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="w-2/3 h-full bg-gradient-to-r from-yellow-400 to-amber-300 rounded-full" />
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-blue-200">Durée</span>
                    <span className="font-semibold text-white">24 mois</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-blue-200">Taux indicatif</span>
                    <span className="font-semibold text-emerald-300">6,50% / an</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex justify-between items-center">
                    <span className="text-sm text-blue-100 font-medium">
                      Mensualité estimée
                    </span>
                    <span className="text-2xl font-extrabold text-yellow-300">
                      89 093 FCFA
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between text-xs text-blue-200">
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} className="text-yellow-300" />
                    Étude sous 48h ouvrées
                  </span>
                  <Link
                    href="/simulateur"
                    className="font-semibold text-white hover:text-yellow-300 inline-flex items-center gap-1 transition-colors"
                  >
                    Personnaliser <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== AVANTAGES ===== */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
              Nos engagements
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-4 mb-3">
              Pourquoi choisir PrêtExpress ?
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Une plateforme moderne pensée pour simplifier et accélérer votre
              accès au crédit
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                color: "text-amber-600 bg-amber-50 border-amber-100",
                title: "Réponse rapide",
                desc: "Dossier étudié en 48h ouvrées. Recevez une réponse de principe rapidement.",
              },
              {
                icon: Shield,
                color: "text-blue-700 bg-blue-50 border-blue-100",
                title: "100% sécurisé",
                desc: "Vos données personnelles et justificatifs sont protégés et chiffrés.",
              },
              {
                icon: CheckCircle,
                color: "text-emerald-600 bg-emerald-50 border-emerald-100",
                title: "Conditions claires",
                desc: "Pas de frais cachés. Toutes les conditions sont affichées dès la simulation.",
              },
              {
                icon: TrendingUp,
                color: "text-indigo-600 bg-indigo-50 border-indigo-100",
                title: "Taux compétitifs",
                desc: "Des offres adaptées à votre profil avec des mensualités maîtrisées.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-200 transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 ${item.color} border rounded-2xl flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}
                >
                  <item.icon size={26} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OFFRES ===== */}
      {offres.length > 0 && (
        <section className="bg-slate-50 py-20 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-100/70 px-3 py-1 rounded-full">
                Solutions sur mesure
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-4 mb-3">
                Nos offres de prêt
              </h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                Choisissez la formule la mieux adaptée à votre projet et à votre
                capacité de remboursement
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {offres.slice(0, 3).map((offre, index) => (
                <div
                  key={offre.id}
                  className={`bg-white rounded-2xl p-7 shadow-sm border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col relative overflow-hidden ${
                    index === 1
                      ? "border-blue-600 ring-2 ring-blue-600/10"
                      : "border-gray-200"
                  }`}
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-1.5 ${
                      index === 1
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600"
                        : "bg-blue-100"
                    }`}
                  />
                  <div className="flex items-center justify-between mb-4 pt-1">
                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                      {offre.public_cible || "Tous publics"}
                    </span>
                    {index === 1 && (
                      <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                        Populaire
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {offre.nom}
                  </h3>
                  {offre.description && (
                    <p className="text-gray-600 text-sm mb-5 flex-1 line-clamp-2 leading-relaxed">
                      {offre.description}
                    </p>
                  )}

                  <div className="space-y-3 text-sm mb-6 bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Montant</span>
                      <span className="font-semibold text-gray-900">
                        {formatMontant(offre.montant_min)} –{" "}
                        {formatMontant(offre.montant_max)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Durée</span>
                      <span className="font-semibold text-gray-900">
                        {offre.duree_min_mois} – {offre.duree_max_mois} mois
                      </span>
                    </div>
                    {offre.taux_interet && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Taux annuel</span>
                        <span className="font-bold text-emerald-700">
                          {(offre.taux_interet * 100).toFixed(2)}% / an
                        </span>
                      </div>
                    )}
                  </div>

                  <Link
                    href={`/offres/${offre.id}`}
                    className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold transition-colors text-sm ${
                      index === 1
                        ? "bg-gradient-to-r from-blue-700 to-indigo-700 text-white hover:from-blue-800 hover:to-indigo-800 shadow-md shadow-blue-700/20"
                        : "bg-blue-700 text-white hover:bg-blue-800"
                    }`}
                  >
                    Découvrir l&apos;offre
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ))}
            </div>

            {offres.length > 3 && (
              <div className="text-center mt-10">
                <Link
                  href="/offres"
                  className="inline-flex items-center gap-2 text-blue-700 font-bold hover:text-blue-800 bg-white px-6 py-3 rounded-xl border border-blue-200 shadow-sm hover:shadow transition-all"
                >
                  Voir toutes les offres ({offres.length})
                  <ArrowRight size={18} />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ===== COMMENT ÇA MARCHE ===== */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
              Processus simplifié
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-4 mb-3">
              Comment ça marche ?
            </h2>
            <p className="text-gray-500">
              4 étapes simples et rapides pour obtenir votre financement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Simulez",
                desc: "Renseignez le montant, la durée et obtenez une estimation immédiate.",
              },
              {
                step: "02",
                title: "Inscrivez-vous",
                desc: "Créez votre compte personnel sécurisé en quelques minutes.",
              },
              {
                step: "03",
                title: "Déposez votre dossier",
                desc: "Complétez votre demande et joignez vos pièces justificatives.",
              },
              {
                step: "04",
                title: "Recevez une réponse",
                desc: "Suivez l'avancement en temps réel et recevez la décision en ligne.",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-700 to-indigo-700 text-white rounded-2xl flex items-center justify-center mx-auto mb-5 text-lg font-extrabold shadow-lg shadow-blue-700/20 group-hover:scale-105 transition-transform">
                  {item.step}
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-blue-200 to-indigo-100" />
                )}
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="bg-slate-900 py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "5 000+", label: "Clients satisfaits" },
              { value: "48h", label: "Délai moyen de réponse" },
              { value: "98%", label: "Taux de satisfaction" },
              { value: "10 Mds", label: "FCFA financés" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-2xl bg-white/5 border border-white/10"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-yellow-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-blue-200 text-sm font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 py-20 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/15 mb-6">
            <FileCheck2 size={28} className="text-yellow-300" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Prêt à concrétiser votre projet ?
          </h2>
          <p className="text-blue-100 mb-9 text-lg max-w-xl mx-auto">
            Créez votre compte gratuitement et soumettez votre première demande
            de prêt en quelques minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/inscription"
              className="bg-white text-blue-800 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors shadow-xl"
            >
              Créer un compte
            </Link>
            <Link
              href="/simulateur"
              className="border-2 border-white/70 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Simuler d&apos;abord
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
