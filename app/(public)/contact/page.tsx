"use client";

import { useTransition, useState } from "react";
import { soumettreContact } from "@/actions/temoignages";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const res = await soumettreContact(formData);
      if (res.success) {
        setFeedback({ type: "success", text: res.message || "Message envoyé avec succès !" });
        form.reset();
      } else {
        setFeedback({ type: "error", text: res.error || "Une erreur est survenue." });
      }
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">À propos & Contact</h1>
          <p className="text-lg text-gray-600">
            Notre équipe de conseillers financiers est à votre disposition pour vous orienter et répondre à toutes vos interrogations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Informations structure */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Notre Institution</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                Institution de financement engagée pour l&apos;inclusion financière, nous facilitons l&apos;accès au crédit pour les particuliers, les salariés et les entrepreneurs avec des processus transparents et sécurisés.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-blue-700 shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="text-xs font-semibold text-gray-400 uppercase">Adresse</h3>
                    <p className="text-sm font-medium text-gray-800">Avenue des Banques, Quartier d&apos;Affaires, Paris / Abidjan</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="text-blue-700 shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="text-xs font-semibold text-gray-400 uppercase">Téléphone</h3>
                    <p className="text-sm font-medium text-gray-800">+33 1 23 45 67 89 / +225 07 00 00 00</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="text-blue-700 shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="text-xs font-semibold text-gray-400 uppercase">Courrier électronique</h3>
                    <p className="text-sm font-medium text-gray-800">contact@pretexpress.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="text-blue-700 shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="text-xs font-semibold text-gray-400 uppercase">Heures d&apos;ouverture</h3>
                    <p className="text-sm font-medium text-gray-800">Lundi - Vendredi : 08h00 - 18h00<br />Samedi : 09h00 - 13h00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Envoyez-nous un message</h2>
              <p className="text-sm text-gray-500 mb-6">Remplissez ce formulaire et un conseiller vous recontactera sous 24h ouvrées.</p>

              {feedback && (
                <div
                  className={`p-4 rounded-xl flex items-center gap-3 mb-6 ${
                    feedback.type === "success"
                      ? "bg-green-50 border border-green-200 text-green-800"
                      : "bg-red-50 border border-red-200 text-red-800"
                  }`}
                >
                  {feedback.type === "success" ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                  <span className="text-sm font-medium">{feedback.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet *</label>
                    <input
                      name="nom"
                      type="text"
                      required
                      placeholder="Ex: Jean Kouassi"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Adresse email *</label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="jean.kouassi@example.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Numéro de téléphone</label>
                    <input
                      name="telephone"
                      type="tel"
                      placeholder="+225 05..."
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Objet du message</label>
                    <input
                      name="sujet"
                      type="text"
                      placeholder="Ex: Renseignement sur prêt entreprise"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Votre message *</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Détaillez votre demande ou votre projet..."
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full sm:w-auto px-8 py-3 bg-blue-700 text-white font-semibold rounded-xl hover:bg-blue-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send size={18} />
                  {isPending ? "Envoi en cours..." : "Transmettre mon message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
