"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import {
  Menu,
  X,
  Home,
  FileText,
  Calculator,
  Phone,
  User,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

const navLinks = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/offres", label: "Nos offres", icon: FileText },
  { href: "/simulateur", label: "Simulateur", icon: Calculator },
  { href: "/contact", label: "Contact", icon: Phone },
];

export default function Header() {
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🏦</span>
            <span className="text-xl font-bold text-gray-900">
              Prêt<span className="text-blue-700">Express</span>
            </span>
          </Link>

          {/* Nav desktop */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-blue-700 font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            {session ? (
              <>
                {(session.user.role === "ADMIN" ||
                  session.user.role === "AGENT") && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-1.5 text-sm text-purple-700 hover:text-purple-800 font-medium"
                  >
                    <LayoutDashboard size={16} />
                    Admin
                  </Link>
                )}
                <Link
                  href="/espace"
                  className="flex items-center gap-1.5 text-sm text-gray-700 hover:text-blue-700 font-medium"
                >
                  <User size={16} />
                  {session.user.name?.split(" ")[0]}
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 font-medium"
                >
                  <LogOut size={16} />
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/connexion"
                  className="text-gray-700 hover:text-blue-700 font-medium text-sm"
                >
                  Connexion
                </Link>
                <Link
                  href="/inscription"
                  className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition-colors"
                >
                  Inscription
                </Link>
              </>
            )}
          </div>

          {/* Menu hamburger mobile */}
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menu mobile */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-lg"
              >
                <link.icon size={18} />
                {link.label}
              </Link>
            ))}
            <div className="border-t border-gray-100 pt-3 mt-3 space-y-2">
              {session ? (
                <>
                  <Link
                    href="/espace"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-lg"
                  >
                    <User size={18} />
                    Mon espace
                  </Link>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg w-full"
                  >
                    <LogOut size={18} />
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/connexion"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-lg"
                  >
                    Connexion
                  </Link>
                  <Link
                    href="/inscription"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3 py-2 bg-blue-700 text-white rounded-lg text-center font-medium"
                  >
                    Inscription
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
