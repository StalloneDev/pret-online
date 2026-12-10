import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Marque */}
          <div className="md:col-span-1">
            <h3 className="text-white font-bold text-xl mb-3">
              🏦 PrêtExpress
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Solutions de financement rapides et adaptées à vos besoins.
              Particuliers, salariés, entrepreneurs – nous avons une offre pour vous.
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/", label: "Accueil" },
                { href: "/offres", label: "Nos offres" },
                { href: "/simulateur", label: "Simulateur" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Espace client */}
          <div>
            <h4 className="text-white font-semibold mb-4">Espace client</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/inscription", label: "Créer un compte" },
                { href: "/connexion", label: "Se connecter" },
                { href: "/espace", label: "Mon espace" },
                { href: "/espace/demandes", label: "Mes demandes" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 text-blue-400 shrink-0" />
                <span>Paris / Abidjan</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-blue-400 shrink-0" />
                <a href="tel:+33123456789" className="hover:text-white">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-blue-400 shrink-0" />
                <a href="mailto:contact@pretexpress.com" className="hover:text-white">
                  contact@pretexpress.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={16} className="mt-0.5 text-blue-400 shrink-0" />
                <span>Lun – Ven : 8h – 18h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Mention légale */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-xs text-gray-500 text-center space-y-2">
          <p>
            ⚠️ Les simulations présentées sont fournies à titre indicatif et ne
            constituent pas une offre de prêt ni un accord de financement.
          </p>
          <p>
            © {new Date().getFullYear()} PrêtExpress. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
