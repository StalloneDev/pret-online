"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleUtilisateurActif, changerRoleUtilisateur } from "@/actions/utilisateurs";
import { User } from "@/lib/types";

export default function UserStatusToggle({ user }: { user: User }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    startTransition(async () => {
      await toggleUtilisateurActif(user.id);
      router.refresh();
    });
  };

  const handleChangeRole = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const role = e.target.value as "CLIENT" | "AGENT" | "ADMIN";
    startTransition(async () => {
      await changerRoleUtilisateur(user.id, role);
      router.refresh();
    });
  };

  return (
    <div className="inline-flex items-center gap-2">
      <select
        value={user.role}
        onChange={handleChangeRole}
        disabled={isPending}
        className="text-[10px] border border-gray-200 rounded px-1.5 py-1 bg-white font-semibold text-gray-700"
      >
        <option value="CLIENT">Client</option>
        <option value="AGENT">Agent</option>
        <option value="ADMIN">Admin</option>
      </select>

      <button
        onClick={handleToggle}
        disabled={isPending}
        className={`text-[10px] font-bold px-2 py-1 rounded transition-colors ${
          user.is_active
            ? "bg-red-50 text-red-700 hover:bg-red-100"
            : "bg-green-50 text-green-700 hover:bg-green-100"
        }`}
      >
        {user.is_active ? "Désactiver" : "Activer"}
      </button>
    </div>
  );
}
