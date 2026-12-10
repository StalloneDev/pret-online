import { getAllUtilisateurs } from "@/actions/utilisateurs";
import UserStatusToggle from "./UserStatusToggle";
import { Users, Shield } from "lucide-react";

export default async function AdminUsersPage() {
  const users = await getAllUtilisateurs();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Utilisateurs & Permissions</h1>
        <p className="text-xs text-gray-500 mt-1">
          Gérez l&apos;accès des demandeurs, des gestionnaires et des administrateurs de la plateforme.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/70 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-600">
            <thead className="bg-gray-50 uppercase text-gray-400 font-bold border-b border-gray-100">
              <tr>
                <th className="px-5 py-3.5">Utilisateur</th>
                <th className="px-5 py-3.5">Email</th>
                <th className="px-5 py-3.5">Téléphone</th>
                <th className="px-5 py-3.5">Rôle</th>
                <th className="px-5 py-3.5">Statut compte</th>
                <th className="px-5 py-3.5">Inscrit le</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="px-5 py-3.5 text-gray-900 font-bold">
                    {u.prenoms} {u.nom}
                  </td>
                  <td className="px-5 py-3.5 text-gray-700 font-normal">{u.email}</td>
                  <td className="px-5 py-3.5 text-gray-600">{u.telephone || "N/A"}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1 font-bold text-[10px] px-2 py-0.5 rounded-full ${
                        u.role === "ADMIN"
                          ? "bg-purple-100 text-purple-800"
                          : u.role === "AGENT"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    {u.is_active ? (
                      <span className="text-[11px] font-bold text-green-700">Actif</span>
                    ) : (
                      <span className="text-[11px] font-bold text-red-600">Suspendu</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-gray-400 text-[10px]">
                    {new Date(u.created_at).toLocaleDateString("fr-FR")}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <UserStatusToggle user={u} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
