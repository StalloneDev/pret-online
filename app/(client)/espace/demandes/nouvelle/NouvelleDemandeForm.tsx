"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { soumettreDemandePartielle, uploaderDocuments } from "@/actions/demandes";
import { Offre, User } from "@/lib/types";
import { formatMontant } from "@/lib/utils";
import {
  FileText,
  User as UserIcon,
  Briefcase,
  Wallet,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

interface Props {
  offres: Offre[];
  selectedOffre: Offre | null;
  user: User | null;
}

export default function NouvelleDemandeForm({ offres, selectedOffre, user }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [offreId, setOffreId] = useState<string>(selectedOffre?.id || "");
  const [montant, setMontant] = useState<number>(selectedOffre?.montant_min || 500000);
  const [duree, setDuree] = useState<number>(selectedOffre?.duree_min_mois || 12);
  const [objet, setObjet] = useState("");
  const [infosComp, setInfosComp] = useState("");

  // Profil & Situation
  const [nom, setNom] = useState(user?.nom || "");
  const [prenoms, setPrenoms] = useState(user?.prenoms || "");
  const [email, setEmail] = useState(user?.email || "");
  const [telephone, setTelephone] = useState(user?.telephone || "");
  const [dateNaissance, setDateNaissance] = useState("");
  const [adresse, setAdresse] = useState("");
  const [situationPro, setSituationPro] = useState("salarié");
  const [typeActivite, setTypeActivite] = useState("");
  const [employeur, setEmployeur] = useState("");
  const [revenus, setRevenus] = useState<number>(300000);
  const [charges, setCharges] = useState<number>(100000);

  // Consentements
  const [consentement, setConsentement] = useState(false);
  const [exactitude, setExactitude] = useState(false);

  // Fichiers
  const [files, setFiles] = useState<File[]>([]);

  const handleNext = () => {
    setError(null);
    if (step === 1 && !montant) {
      setError("Veuillez renseigner un montant valide.");
      return;
    }
    if (step === 2 && (!nom || !prenoms || !email || !telephone)) {
      setError("Veuillez compléter toutes vos coordonnées.");
      return;
    }
    if (step === 3 && (!situationPro || !revenus)) {
      setError("Veuillez compléter votre situation financière.");
      return;
    }
    setStep((s) => s + 1);
  };

  const handlePrev = () => {
    setError(null);
    setStep((s) => s - 1);
  };

  const handleSubmit = (finalSubmit = true) => {
    setError(null);
    if (finalSubmit && (!consentement || !exactitude)) {
      setError("Veuillez certifier l'exactitude des informations et accepter les consentements légaux.");
      return;
    }

    const formData = new FormData();
    if (offreId) formData.append("offre_id", offreId);
    formData.append("nom", nom);
    formData.append("prenoms", prenoms);
    formData.append("email", email);
    formData.append("telephone", telephone);
    if (dateNaissance) formData.append("date_naissance", dateNaissance);
    if (adresse) formData.append("adresse", adresse);
    formData.append("situation_pro", situationPro);
    if (typeActivite) formData.append("type_activite", typeActivite);
    if (employeur) formData.append("employeur", employeur);
    formData.append("revenus_mensuels", String(revenus));
    formData.append("charges_mensuelles", String(charges));
    formData.append("montant_demande", String(montant));
    formData.append("duree_mois", String(duree));
    if (objet) formData.append("objet_pret", objet);
    if (infosComp) formData.append("informations_complementaires", infosComp);
    formData.append("consentement_donnees", String(consentement));
    formData.append("exactitude_confirmee", String(exactitude));

    startTransition(async () => {
      const res = await soumettreDemandePartielle(formData, finalSubmit);
      if (res.success && res.data) {
        // Si des fichiers ont été ajoutés, on les upload
        if (files.length > 0) {
          const docData = new FormData();
          files.forEach((f) => docData.append("fichiers", f));
          docData.append("type_document", "justificatif_general");
          await uploaderDocuments(res.data.id, docData);
        }
        router.push(`/espace/demandes/${res.data.id}`);
        router.refresh();
      } else {
        setError(res.error || "Une erreur est survenue lors de l'enregistrement.");
      }
    });
  };

  const currentOffre = offres.find((o) => o.id === offreId);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Stepper Header */}
      <div className="bg-gray-50 border-b border-gray-100 p-4 sm:p-6">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          {[
            { num: 1, label: "Prêt" },
            { num: 2, label: "Identité" },
            { num: 3, label: "Situation" },
            { num: 4, label: "Pièces & Envoi" },
          ].map((s) => (
            <div key={s.num} className="flex items-center gap-2">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  step === s.num
                    ? "bg-blue-700 text-white"
                    : step > s.num
                    ? "bg-green-600 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {step > s.num ? "✓" : s.num}
              </span>
              <span
                className={`text-xs font-semibold hidden sm:inline ${
                  step === s.num ? "text-blue-900" : "text-gray-400"
                }`}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-800 text-sm">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* ÉTAPE 1: PARAMÈTRES DU PRÊT */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Wallet className="text-blue-700" size={20} />
              1. Caractéristiques de votre financement
            </h2>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Choisir une offre spécifique (facultatif)
              </label>
              <select
                value={offreId}
                onChange={(e) => {
                  setOffreId(e.target.value);
                  const off = offres.find((o) => o.id === e.target.value);
                  if (off) {
                    setMontant(off.montant_min);
                    setDuree(off.duree_min_mois);
                  }
                }}
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              >
                <option value="">-- Prêt sur-mesure libre --</option>
                {offres.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.nom} ({formatMontant(o.montant_min)} - {formatMontant(o.montant_max)})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Montant souhaité (FCFA) *
                </label>
                <input
                  type="number"
                  required
                  value={montant}
                  onChange={(e) => setMontant(Number(e.target.value))}
                  min={currentOffre?.montant_min || 10000}
                  max={currentOffre?.montant_max || 50000000}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Durée de remboursement (mois) *
                </label>
                <input
                  type="number"
                  required
                  value={duree}
                  onChange={(e) => setDuree(Number(e.target.value))}
                  min={currentOffre?.duree_min_mois || 1}
                  max={currentOffre?.duree_max_mois || 120}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Objet ou motif de votre demande
              </label>
              <input
                type="text"
                value={objet}
                onChange={(e) => setObjet(e.target.value)}
                placeholder="Ex: Achat d'équipements, fonds de roulement, travaux, santé..."
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>
          </div>
        )}

        {/* ÉTAPE 2: IDENTITÉ & CONTACT */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <UserIcon className="text-blue-700" size={20} />
              2. Informations du demandeur
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Nom *</label>
                <input
                  type="text"
                  required
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Prénoms *</label>
                <input
                  type="text"
                  required
                  value={prenoms}
                  onChange={(e) => setPrenoms(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Numéro de téléphone *</label>
                <input
                  type="tel"
                  required
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Date de naissance</label>
                <input
                  type="date"
                  value={dateNaissance}
                  onChange={(e) => setDateNaissance(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Adresse de résidence</label>
                <input
                  type="text"
                  placeholder="Ville, Commune, Quartier"
                  value={adresse}
                  onChange={(e) => setAdresse(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}

        {/* ÉTAPE 3: SITUATION PROFESSIONNELLE & FINANCIÈRE */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Briefcase className="text-blue-700" size={20} />
              3. Situation socio-professionnelle
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Statut professionnel *
                </label>
                <select
                  value={situationPro}
                  onChange={(e) => setSituationPro(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                >
                  <option value="salarié_cdi">Salarié CDI</option>
                  <option value="salarié_cdd">Salarié CDD</option>
                  <option value="fonctionnaire">Fonctionnaire / Agent public</option>
                  <option value="entrepreneur">Entrepreneur / Commerçant</option>
                  <option value="prof_libérale">Profession libérale</option>
                  <option value="retraité">Retraité</option>
                  <option value="autre">Autre situation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Entreprise / Employeur / Activité
                </label>
                <input
                  type="text"
                  placeholder="Ex: Ministère, SARL Express, Commerce..."
                  value={employeur}
                  onChange={(e) => setEmployeur(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Revenus mensuels nets (FCFA) *
                </label>
                <input
                  type="number"
                  required
                  value={revenus}
                  onChange={(e) => setRevenus(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Total charges & loyer mensuels (FCFA) *
                </label>
                <input
                  type="number"
                  required
                  value={charges}
                  onChange={(e) => setCharges(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Informations complémentaires utiles à l&apos;étude
              </label>
              <textarea
                rows={3}
                placeholder="Autres sources de revenus, garanties éventuelles, etc."
                value={infosComp}
                onChange={(e) => setInfosComp(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>
          </div>
        )}

        {/* ÉTAPE 4: JUSTIFICATIFS & CONSENTEMENT */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <UploadCloud className="text-blue-700" size={20} />
              4. Justificatifs & Déclaration finale
            </h2>

            {/* Pièces suggérées par l'offre */}
            {currentOffre?.pieces_requises && (
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl space-y-2">
                <span className="text-xs font-bold text-blue-900 uppercase">Documents recommandés :</span>
                <ul className="text-xs text-blue-800 list-disc list-inside space-y-1">
                  {currentOffre.pieces_requises.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Upload multi-fichiers */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Sélectionner vos justificatifs (PDF, JPG, PNG)
              </label>
              <input
                type="file"
                multiple
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={(e) => {
                  if (e.target.files) {
                    setFiles(Array.from(e.target.files));
                  }
                }}
                className="w-full text-xs text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {files.length > 0 && (
                <div className="mt-3 space-y-1">
                  <span className="text-xs font-bold text-gray-700">Fichiers prêts à être envoyés :</span>
                  {files.map((f, i) => (
                    <div key={i} className="text-xs text-gray-600 flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-green-600" />
                      {f.name} ({(f.size / 1024).toFixed(0)} Ko)
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cases à cocher obligatoires */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={exactitude}
                  onChange={(e) => setExactitude(e.target.checked)}
                  className="mt-1 rounded text-blue-700 focus:ring-blue-600 w-4 h-4"
                />
                <span className="text-xs text-gray-700 leading-relaxed">
                  Je certifie sur l&apos;honneur l&apos;exactitude des renseignements fournis ci-dessus et reconnais que toute fausse déclaration expose à l&apos;annulation du dossier. *
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentement}
                  onChange={(e) => setConsentement(e.target.checked)}
                  className="mt-1 rounded text-blue-700 focus:ring-blue-600 w-4 h-4"
                />
                <span className="text-xs text-gray-700 leading-relaxed">
                  J&apos;autorise l&apos;institution à traiter mes données à caractère personnel dans le cadre strict de l&apos;évaluation de ma demande de crédit. *
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Boutons de navigation */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between gap-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              disabled={isPending}
              className="px-5 py-2.5 border border-gray-300 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft size={16} />
              Précédent
            </button>
          ) : (
            <div />
          )}

          <div className="flex gap-3">
            {step === 4 && (
              <button
                type="button"
                onClick={() => handleSubmit(false)}
                disabled={isPending}
                className="px-4 py-2.5 border border-gray-300 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Enregistrer brouillon
              </button>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 bg-blue-700 text-white text-sm font-bold rounded-xl hover:bg-blue-800 transition-colors flex items-center gap-1.5 shadow"
              >
                Suivant
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleSubmit(true)}
                disabled={isPending}
                className="px-6 py-2.5 bg-green-600 text-white text-sm font-bold rounded-xl hover:bg-green-700 transition-colors flex items-center gap-1.5 shadow disabled:opacity-50"
              >
                {isPending ? "Transmission du dossier..." : "Soumettre définitivement"}
                <CheckCircle2 size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
