import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Prêt Express",
    default: "Prêt Express – Solutions de Financement",
  },
  description:
    "Obtenez un prêt rapide et adapté à vos besoins. Simulez, demandez et suivez votre dossier en ligne.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
