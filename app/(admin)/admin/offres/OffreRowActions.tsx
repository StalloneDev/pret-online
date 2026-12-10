"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { togglePublicationOffre, supprimerOffre } from "@/actions/offres";
import { Offre } from "@/lib/types";
import { Eye, EyeOff, Trash2 } from "lucide-react";

export default function OffreRowActions({ offre }: { offre: Offre }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    startTransition(async () => {
      await togglePublicationOffre(offre.id);
      router.refresh();
    });
  };

  const handleDelete = () => {
    if (confirm(`Supprimer définitivement l'offre "${offre.nom}" ?`)) {
      startTransition(async () => {
        await supprimerOffre(offre.id);
        router.refresh();
      });
    }
  };

  return (
    <div className="inline-flex items-center gap-1">
      <button
        onClick={handleToggle}
        disabled={isPending}
        title={offre.is_published ? "Dépublier" : "Publier"}
        className="p-1.5 text-gray-500 hover:text-blue-700 rounded-lg hover:bg-gray-100 transition-colors"
      >
        {offre.is_published ? <EyeOff size={15} /> : <Eye size={15} />}
      </button>

      <button
        onClick={handleDelete}
        disabled={isPending}
        title="Supprimer"
        className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
