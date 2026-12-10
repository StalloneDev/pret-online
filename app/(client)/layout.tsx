import { requireAuth } from "@/lib/auth-guards";
import Link from "next/link";
import { User, FileText, Bell, LogOut, PlusCircle, ArrowLeft } from "lucide-react";
import { deconnecterUtilisateur } from "@/actions/auth";

export const dynamic = "force-dynamic";

export default async function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Bar Client */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">💰</span>
              <span className="font-extrabold text-gray-900 tracking-tight">
                Prêt<span className="text-blue-700">Express</span>
              </span>
            </Link>
            <span className="hidden sm:inline-block text-xs bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-full border border-blue-100">
              Espace Emprunteur
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/espace/demandes/nouvelle"
              className="hidden sm:inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors"
            >
              <PlusCircle size={15} />
              Nouvelle demande
            </Link>
            <span className="text-xs text-gray-600 font-medium">
              Bonjour, <strong className="text-gray-900">{session.user.name}</strong>
            </span>
            <form action={deconnecterUtilisateur}>
              <button
                type="submit"
                className="text-gray-500 hover:text-red-600 p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                title="Déconnexion"
              >
                <LogOut size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Navigation secondaire */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-6 overflow-x-auto text-sm border-t border-gray-100">
          <Link
            href="/espace"
            className="py-3 font-semibold text-gray-700 hover:text-blue-700 border-b-2 border-transparent hover:border-blue-700 whitespace-nowrap"
          >
            Vue d&apos;ensemble
          </Link>
          <Link
            href="/espace/demandes"
            className="py-3 font-semibold text-gray-700 hover:text-blue-700 border-b-2 border-transparent hover:border-blue-700 whitespace-nowrap"
          >
            Mes dossiers de prêt
          </Link>
          <Link
            href="/espace/profil"
            className="py-3 font-semibold text-gray-700 hover:text-blue-700 border-b-2 border-transparent hover:border-blue-700 whitespace-nowrap"
          >
            Mon profil
          </Link>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
