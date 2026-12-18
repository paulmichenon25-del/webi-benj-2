import type { Metadata, Viewport } from "next";
import { Anton, Inter, Playfair_Display } from "next/font/google";
import { MetaPixel, MetaPixelNoscript } from "@/components/MetaPixel";
import "./globals.css";

// Titres : serif élégante (version validée par Paul). Anton : dates et chiffres,
// comme sur la page du live de juillet.
const titre = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-titre",
  display: "swap",
});

const impact = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-impact",
  display: "swap",
});

const texte = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-texte",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "En 2027, vis enfin de la photo boudoir · 2 lives gratuits avec Benjamin",
  description:
    "Samedi 9 et dimanche 10 janvier à 20h, je te montre en direct la méthode pour savoir à qui t'adresser, quoi proposer, à quel prix, et comment trouver tes clientes boudoir pour en vivre.",
  openGraph: {
    title: "En 2027, tu vis enfin de la photo boudoir",
    description: "2 soirées de live gratuites avec Benjamin Hanachowicz · 9 et 10 janvier · 20h",
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7e4418",
};

// Pas de Pixel sur les prévisualisations Vercel : les tests ne faussent pas les stats des pubs.
const PIXEL_ACTIF = process.env.VERCEL_ENV !== "preview";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${titre.variable} ${impact.variable} ${texte.variable}`}>
      <body>
        {PIXEL_ACTIF && <MetaPixelNoscript />}
        {children}
        {PIXEL_ACTIF && <MetaPixel />}
      </body>
    </html>
  );
}
