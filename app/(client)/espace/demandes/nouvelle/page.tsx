import { getOffresPubliees, getOffreById } from "@/actions/offres";
import { getMonProfil } from "@/actions/utilisateurs";
import NouvelleDemandeForm from "./NouvelleDemandeForm";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ offre?: string }>;
}

export default async function NouvelleDemandePage({ searchParams }: Props) {
  const { offre: offreId } = await searchParams;
  const [offres, user] = await Promise.all([
    getOffresPubliees(),
    getMonProfil(),
  ]);

  const selectedOffre = offreId ? await getOffreById(offreId) : null;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Nouvelle demande de prêt</h1>
        <p className="text-sm text-gray-500 mt-1">
          Complétez soigneusement les étapes suivantes afin de soumettre votre dossier à notre comité de crédit.
        </p>
      </div>

      <NouvelleDemandeForm
        offres={offres}
        selectedOffre={selectedOffre}
        user={user}
      />
    </div>
  );
}
