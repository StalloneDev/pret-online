import { requireAdmin } from "@/lib/auth-guards";
import Link from "next/link";

export const dynamic = "force-dynamic";
import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  ShieldAlert,
  LogOut,
  FolderOpen,
  MessageSquare,
  Home,
} from "lucide-react";
import { deconnecterUtilisateur } from "@/actions/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar Desktop */}
      <aside className="w-64 bg-gray-900 text-gray-300 flex flex-col shrink-0 hidden md:flex">
        {/* Brand */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="text-2xl">💰</span>
            <span className="font-extrabold text-white text-lg tracking-tight">
              Prêt<span className="text-blue-500">Admin</span>
            </span>
          </Link>
          <span className="text-[10px] bg-purple-900 text-purple-200 font-bold px-2 py-0.5 rounded">
            {session.user.role}
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 text-sm">
          <Link
            href="/admin"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <LayoutDashboard size={18} className="text-blue-400" />
            Tableau de bord
          </Link>

          <Link
            href="/admin/demandes"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <FolderOpen size={18} className="text-yellow-400" />
            Dossiers de prêt
          </Link>

          <Link
            href="/admin/offres"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <FileText size={18} className="text-green-400" />
            Gestion des offres
          </Link>

          <Link
            href="/admin/utilisateurs"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <Users size={18} className="text-indigo-400" />
            Comptes & Utilisateurs
          </Link>

          <div className="pt-4 mt-4 border-t border-gray-800">
            <span className="text-[10px] uppercase font-bold text-gray-500 px-3 tracking-wider">
              Accès rapide
            </span>
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 text-xs mt-1"
            >
              <Home size={16} />
              Voir le site public
            </Link>
          </div>
        </nav>

        {/* Footer Admin info */}
        <div className="p-4 border-t border-gray-800 flex items-center justify-between">
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-white truncate">{session.user.name}</p>
            <p className="text-[10px] text-gray-500 truncate">{session.user.email}</p>
          </div>
          <form action={deconnecterUtilisateur}>
            <button
              type="submit"
              title="Déconnexion"
              className="p-1.5 text-gray-400 hover:text-red-400 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <LogOut size={16} />
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="md:hidden bg-gray-900 text-white p-4 flex items-center justify-between">
          <span className="font-bold">PrêtAdmin</span>
          <div className="flex items-center gap-3 text-xs">
            <Link href="/admin/demandes" className="text-blue-400">Dossiers</Link>
            <Link href="/admin/offres" className="text-green-400">Offres</Link>
            <form action={deconnecterUtilisateur}>
              <button type="submit" className="text-red-400">Sortir</button>
            </form>
          </div>
        </header>

        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
