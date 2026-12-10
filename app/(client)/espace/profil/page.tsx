import { getMonProfil } from "@/actions/utilisateurs";
import { notFound } from "next/navigation";
import ProfilForms from "./ProfilForms";

export default async function ProfilPage() {
  const user = await getMonProfil();

  if (!user) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mon profil & Sécurité</h1>
        <p className="text-sm text-gray-500 mt-1">
          Gérez vos données personnelles et mettez à jour votre mot de passe d&apos;accès.
        </p>
      </div>

      <ProfilForms user={user} />
    </div>
  );
}
