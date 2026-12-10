"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { uploaderDocuments } from "@/actions/demandes";
import { UploadCloud, CheckCircle2, AlertCircle } from "lucide-react";

export default function ClientDocUpload({ demandeId }: { demandeId: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [msg, setMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleUpload = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsg(null);
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const res = await uploaderDocuments(demandeId, formData);
      if (res.success) {
        setMsg({ type: "success", text: "Pièce(s) ajoutée(s) avec succès !" });
        form.reset();
        router.refresh();
      } else {
        setMsg({ type: "error", text: res.error || "Erreur lors du téléversement" });
      }
    });
  };

  return (
    <div className="pt-6 border-t border-gray-100">
      <h3 className="text-xs font-bold text-gray-700 uppercase mb-3">
        Ajouter un document complémentaire
      </h3>

      {msg && (
        <div
          className={`p-3 rounded-xl flex items-center gap-2 mb-3 text-xs ${
            msg.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {msg.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{msg.text}</span>
        </div>
      )}

      <form onSubmit={handleUpload} className="flex flex-col sm:flex-row gap-3">
        <input
          name="fichiers"
          type="file"
          multiple
          required
          className="flex-1 text-xs text-gray-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
        />
        <input type="hidden" name="type_document" value="piece_complementaire" />
        <button
          type="submit"
          disabled={isPending}
          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 shrink-0 disabled:opacity-50"
        >
          <UploadCloud size={14} />
          {isPending ? "Envoi..." : "Téléverser"}
        </button>
      </form>
    </div>
  );
}
